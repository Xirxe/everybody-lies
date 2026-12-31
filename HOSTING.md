# Everybody Lies · 人人有鬼
## Hosting your first game night

This package is ready for local play. It has no Cloudflare credentials or live database IDs. No GitHub push or live deployment is needed for local play. The existing hosted game stays separate. Its rooms and browser saves will not migrate to your new address.

### 1. Check the game locally

Extract the entire folder, including hidden files. In VS Code, open the folder containing package.json and open a terminal. Use Node 24 and Git.

```sh
node --version
git status -sb
git remote -v
npm ci
npm test
npm run cloud:check
npm run cloud:local
```

Open http://127.0.0.1:8798/ in two separate browser profiles. Try a password-protected table. Verify that each player sees just their own dossier. For an automated check, run `node hosting/smoke.mjs` from another terminal. Stop the server with Ctrl+C. The local commands use emulated D1. They do not deploy anything.

| Command | Intended use |
|---|---|
| `npm run dev` | Local lab at http://127.0.0.1:4173/lab and temporary game rooms |
| `npm start` | Player build with local rooms.sqlite at http://127.0.0.1:4173/ |
| `npm run build` | Static player files under public/ |
| `npm run cloud:check` | Local D1 migrations and deployment dry run |
| `npm run cloud:local` | Local production-style Cloudflare runtime on port 8798 |

### 2. Create the two empty databases once

In Cloudflare, create an account, enable a workers.dev subdomain under Workers & Pages, and open D1. In the dashboard create two databases with the exact names below. Alternatively use the following interactive commands on your computer. Choose one method.

```sh
npx wrangler login
npx wrangler whoami
npx wrangler d1 create everybody-lies-staging-rooms
npx wrangler d1 create everybody-lies-rooms
```

If asked to edit a local config file, skip that step. Copy the two database UUIDs from the D1 dashboard. The configuration generator expects distinct IDs. Check their names carefully before pasting.

| Branch | GitHub environment | Worker | D1 name | Repository variable |
|---|---|---|---|---|
| develop | staging | everybody-lies-staging | everybody-lies-staging-rooms | STAGING_DB_ID |
| main | production | everybody-lies | everybody-lies-rooms | PRODUCTION_DB_ID |

Both Workers use the DB binding and serve the player build. Each published workers.dev address is public. The staging address is a test site, not a private server. Keep the lab local. Do not put personal information in test cases. If you need a private staging site, restrict access in Cloudflare before sharing its address.

### 3. Connect GitHub

Use the existing [Xirxe/everybody-lies](https://github.com/Xirxe/everybody-lies) repository. This package includes local Git history. Review changes on a branch before merging to main. Follow [GITHUB.md](GITHUB.md) for the original handoff. A push to a public repository publishes the source and included art. Never force-push if the histories differ.

In GitHub Settings → Secrets and variables → Actions → Variables, add STAGING_DB_ID and PRODUCTION_DB_ID. Leave both deployment flags unset while setting up. Under Settings → Environments create staging and production. Restrict deployment branches to develop and main respectively and consider a required reviewer on production. Protect both branches against unreviewed changes.

Create a scoped Cloudflare API token for your account using the Edit Cloudflare Workers template. Include Workers Scripts Edit and D1 Edit on that account for publishing and migrations. No custom route is required for workers.dev. Keep the token private. In each GitHub environment add these **environment secrets**.

- CLOUDFLARE_ACCOUNT_ID — account ID from the Cloudflare dashboard
- CLOUDFLARE_API_TOKEN — the scoped token for that environment

Use distinct tokens where possible. Restrict access to the repository and environments. A token scoped to one Cloudflare account can still affect other resources in that account. Use GitHub Actions as the deployment mechanism. Leave Cloudflare Git auto-builds disconnected to avoid duplicate releases.

### 4. Publish staging first

Add the repository variable DEPLOY_STAGING with value `true`. From this checkout, if develop does not already exist on your remote, push the current revision there.

```sh
git fetch origin
git log --oneline --left-right origin/main...HEAD
git push origin HEAD:develop
```

If the remote has new commits, review and integrate those changes first. If develop already exists, push a feature branch and merge through a pull request into develop. Under GitHub Actions, open **Game tests and optional release**. After tests pass the deploy job applies pending staging migrations and publishes the Worker. Copy the actual address from the deployment output.

Before inviting players, start a two-device game and verify password refusal, lobby locking, reconnect, NPC filling, private dossiers, Chinese text, a typed reply and the final vote. Confirm /lab.html is unavailable. Never test with real private data.

### 5. Publish production

Once staging passes, set the repository variable DEPLOY_PRODUCTION to `true` and merge develop into main. Use the production address from the successful deploy job. The first release creates the rooms table and expiry index. A paid domain is optional. Add one later in the Worker’s Domains & Routes settings and use the same origin for the entire site, including /api/room.

Push and manual runs on opted-in branches release only after verification passes. Pull requests run tests only. You can also run the workflow manually from the intended branch after enabling its flag. Remove a flag to stop future automatic deployments. This does not unpublish an existing site.

### Manual deployment alternative

If you prefer local publishing, keep the GitHub flags off. Sign in with Wrangler and set both UUIDs in your terminal. For PowerShell use the following commands, substituting your actual IDs.

```powershell
$env:STAGING_DB_ID = "replace-with-staging-uuid"
$env:PRODUCTION_DB_ID = "replace-with-production-uuid"
```

On macOS or Linux use `export STAGING_DB_ID="..."` and `export PRODUCTION_DB_ID="..."`. Run the following from the project root. Inspect the target name and DB in wrangler.generated.json before the two remote commands.

```sh
npm test
npm run cloud:prepare -- staging
npx wrangler deploy --dry-run -c wrangler.generated.json
npx wrangler d1 migrations apply DB --remote -c wrangler.generated.json
npx wrangler deploy -c wrangler.generated.json
```

For production, repeat with `production` instead of `staging`. Each prepare step rebuilds public/. Local checks overwrite the generated config with the local target, so always prepare again immediately before a release.

### Operations and recovery

- Room state includes secrets, chat and seat keys. Limit dashboard access. Keep passwords unique to game night. The server stores a salted password verifier. A seat key is a bearer credential stored on one browser. Keep it private. Losing it requires the host to replace the seat.
- The host can lock the lobby, remove a guest and block that browser ID in the current room. Clearing browser storage or using another profile changes the ID. Keep the lobby locked once everyone is present.
- Each environment limits traffic by network address to 600 requests and 30 create/join attempts per minute per location. Shared Wi-Fi can hit those limits. Background tabs pause polling. An active seven-person table polls about 11,455 times per hour before actions. Check request counts, CPU time, throttling and D1 usage after the first session. The dry run cannot validate free-tier CPU allowances.
- Expiry is 24 hours after the last change. Polling does not prolong rooms. Cleanup runs hourly and on creation. Delayed deletion does not grant access to expired rooms. D1 backups can retain older data.
- Keep migrations in drizzle/ additive and numbered. Never edit applied SQL. Back up D1 before destructive changes. Restore code by reverting the release commit and deploying again. A Worker rollback does not undo D1 changes.
- Rooms store their generated case and a rules version. Keep compatible changes on the same RULES value in dist/version.js. For incompatible changes schedule a quiet window. Increasing the version rejects older rooms with an explicit restart message. There is no automatic conversion of incompatible games.
- A URL change also changes browser storage. Export creator packs before moving domains. No sign-in or cloud save service is included.

### References

[Static assets](https://developers.cloudflare.com/workers/static-assets/) · [D1 migrations](https://developers.cloudflare.com/d1/reference/migrations/) · [Rate limiting](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/) · [GitHub Actions](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/) · [Usage limits](https://developers.cloudflare.com/workers/platform/limits/)
