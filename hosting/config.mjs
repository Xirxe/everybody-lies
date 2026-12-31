// Generates an ordinary Wrangler config. No tokens or account credentials are written.
import {writeFileSync} from 'node:fs';
import build from '../build.cjs';
const target=process.argv[2]||'local';
const index=['local','staging','production'].indexOf(target);
if(index<0)throw Error('Choose local, staging or production');
const name='everybody-lies'+(target==='production'?'':'-'+target);
const uuid=/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
const {STAGING_DB_ID,PRODUCTION_DB_ID}=process.env;
if(index&&(!uuid.test(STAGING_DB_ID)||!uuid.test(PRODUCTION_DB_ID)||STAGING_DB_ID.toLowerCase()===PRODUCTION_DB_ID.toLowerCase()))
 throw Error('Set two distinct STAGING_DB_ID and PRODUCTION_DB_ID values. See HOSTING.md.');
const config={
 name,main:'rooms.mjs',compatibility_date:'2026-06-01',workers_dev:true,preview_urls:false,
 assets:{directory:'./'+build(false),html_handling:'auto-trailing-slash'},
 d1_databases:[{binding:'DB',database_name:name+'-rooms',database_id:['00000000-0000-0000-0000-000000000001',STAGING_DB_ID,PRODUCTION_DB_ID][index],migrations_dir:'drizzle'}],
 ratelimits:['REQUESTS','ADMISSIONS'].map((name,i)=>({name,namespace_id:String(23640+index*2+i),simple:{limit:i?30:600,period:60}})),
 triggers:{crons:['17 * * * *']}
};
writeFileSync('wrangler.generated.json',JSON.stringify(config,null,2)+'\n');
console.log('Prepared '+name+' with '+config.d1_databases[0].database_name);
