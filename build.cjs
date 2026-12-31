const fs=require('node:fs'),read=p=>fs.readFileSync(p,'utf8')
const files={}
for(const f of fs.readdirSync('dist'))if(/\.(html|css|js|webp|png)$/.test(f))files['/'+f]=fs.readFileSync('dist/'+f,'base64')
const src='const module=undefined;'+read('dist/chapel.js')+'\n'+read('dist/wedding.js')+'\n'+read('dist/packs.js')+'\n'+read('dist/ties.js')+'\n'+read('dist/aurelia.js')+'\n'+read('dist/victor.js')+'\n'+read('dist/season.js')+'\n'+read('dist/engine.js').replace('else root.Engine=api','else return api').replace('(function(root)','const Engine=(function(root)')+'\n'+read('dist/exam.js')+'\n'+read('dist/round.js')+'\n'+read('rooms.mjs')+'\nconst files='+JSON.stringify(files)+';'
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js',src)
