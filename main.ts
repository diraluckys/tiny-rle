const f=require('fs'),d=f.readdirSync('/input')[0],l=f.readFileSync('/input/'+d,'utf8').split('\n');l.shift()
f.mkdirSync('/output',{recursive:true}),f.writeFileSync('/output/'+d.slice(0,-3)+'.out',l.map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n'))
