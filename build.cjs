// Copy browser sources separately. The API entry point is rooms.mjs.
const fs=require('node:fs'),path=require('node:path');
function build(dev=false){
 const out=dev?'public-dev':'public';
 fs.rmSync(out,{recursive:true,force:true});
 const lab=new Set(['lab.html','app.js','style.css']);
 for(const file of fs.readdirSync('dist',{recursive:true})){
  if(!/\.(html|css|js|webp|png|svg|woff2|mp3|ogg)$/.test(file)||(!dev&&lab.has(file)))continue;
  if(file.includes(path.sep)&&!file.startsWith('cases'+path.sep))continue;
  const dest=path.join(out,file);
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  fs.copyFileSync(path.join('dist',file),dest);
 }
 if(!dev)fs.writeFileSync(out+'/index.html',fs.readFileSync(out+'/index.html','utf8').replace('<body data-lab>','<body>'));
 fs.copyFileSync('hosting/headers',out+'/_headers');
 return out
}
module.exports=build;
if(require.main===module)console.log('Static game built in '+build(process.argv.includes('--lab')));
