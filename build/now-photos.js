// December 2026 photos, graded to the camera look: About pair + Classes band; freckle retouch versions
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const at=(from,needle)=>{const i=s.indexOf(needle,s.indexOf(from));if(i<0)throw new Error(needle);return i;};
let i=at('data-page="/about"','  <section class="next">');
s=s.slice(0,i)+'  <div class="wrap now-pair rv"><figure style="--r:1.25"><img src="assets/now-look.jpg" alt="Ting Ting looking up, December 2026" width="1700" height="1360" loading="lazy"></figure><figure style="--r:.8"><img src="assets/now-laugh.jpg" alt="Ting Ting laughing in the studio, December 2026" width="1300" height="1625" loading="lazy"></figure></div>\n\n'+s.slice(i);
i=at('data-page="/classes"','  <section class="sec" id="first"');
s=s.slice(0,i)+'  <figure class="wide-photo now-band"><img src="assets/now-open.jpg" alt="Ting Ting with both arms open wide, December 2026" width="2600" height="1300" loading="lazy"></figure>\n\n'+s.slice(i).replace('id="first" style="padding-top:0"','id="first"');
const rep=(a,b)=>{if(!s.includes(a))throw new Error(a);s=s.replace(a,()=>b);};
rep('assets/cam-about.jpg"','assets/cam-about.jpg?v=2"');rep('cam-among.jpg?v=2','cam-among.jpg?v=3');rep('cam-iyengar.jpg?v=2','cam-iyengar.jpg?v=3');
const css='\n.now-pair{display:flex;gap:24px;padding-bottom:110px}\n.now-pair figure{flex:var(--r) 1 0;margin:0;min-width:0}\n.now-pair img{display:block;width:100%;height:auto}\n.wide-photo.now-band img{object-position:50% 20%;filter:none}\n@media (max-width:760px){.now-pair{flex-direction:column;gap:14px;padding-bottom:64px}.now-pair figure{flex:none}}\n';
s=s.replace('\n</style>\n</head>',()=>css+'\n</style>\n</head>');fs.writeFileSync(f,s);fs.appendFileSync(path.join(__dirname,'v3-theme.css'),css);
