// Match phone/other photos to the camera look, retouched portrait, no repeated photo
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error(a);s=s.split(a).join(b);};
rep('assets/cam-blog.jpg?v=2" alt="Folded blankets, bolsters and blocks on the studio floor" style="object-position:38% 60%"','assets/cam-journal.jpg" alt="Students and Ting Ting listening in class" style="object-position:50% 38%"');
rep('assets/cam-speak.jpg"','assets/cam-speak.jpg?v=2"');
for(const n of ['bolster','blocks','arm'])rep(`assets/detail-${n}.jpg?v=2"`,`assets/detail-${n}.jpg?v=3"`);
rep('peter-teaching.jpg" alt="Peter Thomson adjusting Ting Ting in a class" width="1600" height="1200"','peter-teaching.jpg?v=3" alt="Peter Thomson adjusting Ting Ting in a class" width="1376" height="1032"');
rep('suzi.jpg" alt="Suzi Carson in a seated twist in the studio" width="1546" height="869"','suzi.jpg?v=3" alt="Suzi Carson in a seated twist in the studio" width="1052" height="791"');
rep('assets/vanessa.jpg"','assets/vanessa.jpg?v=3"');
const a='.tb-photo img{filter:saturate(.58) sepia(.1) contrast(.97)}\n.tb-vanessa img{filter:saturate(.72) sepia(.14)}',b='.tb-photo img,.tb-vanessa img,.iy-collage img{filter:none}';
rep(a,b);fs.writeFileSync(f,s);const t=path.join(__dirname,'v3-theme.css');fs.writeFileSync(t,fs.readFileSync(t,'utf8').replace(a,()=>b));
