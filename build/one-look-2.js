const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const old='.wide-photo.among img{object-position:50% 20%}',css='.wide-photo.among img{object-position:22% 15%}\n.tb-photo img{filter:saturate(.58) sepia(.1) contrast(.97)}\n.tb-vanessa img{filter:saturate(.72) sepia(.14)}';
if(!s.includes(old))throw 1;s=s.replace(old,()=>css).replace('cam-among.jpg" alt="Ting Ting practising in a row of students" width="2600" height="1387"','cam-among.jpg?v=2" alt="Ting Ting practising in a row of students" width="2400" height="1255"');
if(!s.includes('cam-among.jpg?v=2'))throw 2;fs.writeFileSync(f,s);
const t=path.join(__dirname,'v3-theme.css');fs.writeFileSync(t,fs.readFileSync(t,'utf8').replace(old,()=>css));
