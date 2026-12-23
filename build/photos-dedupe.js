// One photo per place: no frame or pose repeated across pages
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{if(s.split(a).length!==2)throw new Error('not unique: '+a.slice(0,80));s=s.replace(a,()=>b);};
rep('assets/pose-laugh.jpg" alt="Ting Ting laughing between poses" width="960" height="1200"','assets/pose-halfmoon.jpg" alt="Ting Ting in half moon pose with one hand on a block" width="1428" height="1200"');
rep('assets/cam-hands.jpg" alt="Arms and hands reaching forward in class" width="880" height="1100"','assets/pose-sideangle.jpg" alt="Ting Ting looking up in a revolved side angle" width="960" height="1200"');
rep('assets/cam-plank.jpg" alt="Ting Ting holding a side stretch on one arm" width="880" height="1100"','assets/pose-backbend.jpg" alt="Ting Ting in an upward bow backbend" width="960" height="1200"');
rep('assets/cam-classes.jpg?v=2" alt="A class in a lunge, folded blankets in front" style="object-position:30% 32%"','assets/cam-class-row.jpg" alt="A row of students in a revolved lunge" style="object-position:40% 60%"');
const m=s.match(/<li style="--r:0\.75"><img src="assets\/pose-tree[\s\S]*?<\/li>\n\s*/);if(!m)throw new Error('tree');s=s.replace(m[0],'');
const h=s.match(/(<li style="--r:0\.75"><img src="assets\/pose-headstand[\s\S]*?<\/li>)/);if(!h)throw new Error('head');
s=s.replace(h[0],()=>h[0]+`\n    <li style="--r:${1711/1200}"><img src="assets/pose-warrior3.jpg" alt="Ting Ting balancing in warrior three" width="1711" height="1200" loading="lazy"><b><span class="zh">战士三式</span><span class="en">Warrior III</span></b><i>Virabhadrasana III</i></li>`);
fs.writeFileSync(f,s);
