# Local Git handoff

This checkout starts at the original main branch of https://github.com/Xirxe/everybody-lies and retains its MIT license. The game changes are committed locally. The repository is public. Pushing publishes the source, artwork and generated mystery rules. No personal saves, credentials or hosted room databases belong in Git.

1. Extract the entire archive, including the hidden .git folder. Open the everybody-lies folder in VS Code.
2. In the terminal run `git status` and `git remote -v`. The origin should be https://github.com/Xirxe/everybody-lies.git.
3. Use Node 24 and run `npm ci` and `npm test`, then `npm start`. Stop the local server with Ctrl+C.
4. When you are ready to publish, run `git pull --ff-only origin main` and then `git push -u origin main`. Sign in via Git's normal prompt if needed. If main has diverged, stop and review the changes. Avoid force pushing.
5. Open the folder in Codex or the VS Code Codex extension. Start subsequent changes on a branch such as `git switch -c next-case`. The GitHub workflow runs tests on pushes and pull requests. Deployment is off by default. See HOSTING.md to opt in for staging and production separately.

The hosted game and this checkout have separate release histories. For hosting a multiplayer copy, follow HOSTING.md. Static hosting supports solo play and the lab only.
