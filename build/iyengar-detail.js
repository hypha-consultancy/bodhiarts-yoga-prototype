// Iyengar page: named-pose row removed; one prop detail beside the introduction. Alt texts no longer name poses.
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{if(s.split(a).length!==2)throw new Error('not unique: '+a.slice(0,80));s=s.replace(a,()=>b);};
const m=s.match(/  <section class="asana-sec">[\s\S]*?<\/section>\n/);if(!m)throw new Error('row');s=s.replace(m[0],'');
rep('<section class="sec" aria-labelledby="h-iy">','<section class="sec" style="padding-top:0" aria-labelledby="h-iy">');
const i=s.indexOf('<div class="wrap"><div class="prose iy-what">'),j=s.indexOf('</div></div></section>',i);if(i<0||j<0)throw new Error('intro');
s=s.slice(0,i)+s.slice(i,j).replace('<div class="wrap">','<div class="wrap iy-intro">')+'</div>\n    <img src="assets/detail-blocks.jpg" alt="A hand resting on a cork yoga block, sunlight across the mat" width="960" height="1200" loading="lazy">\n  </div></section>'+s.slice(j+'</div></div></section>'.length);
const alts={'pose-halfmoon':'Ting Ting practising by the wall with one hand on a block','pose-sideangle':'Ting Ting looking up as she practises','pose-backbend':'Ting Ting practising on her mat with a bolster beside her','pose-wall':'Ting Ting practising with her back foot against the wall','pose-smile':'Ting Ting smiling as she practises'};
for(const k in alts){let n=0;s=s.replace(new RegExp('(assets/'+k+'\\.jpg[^"]*" alt=")[^"]*'),(x,a)=>{n++;return a+alts[k]});if(!n)throw new Error(k);}
s=s.replace(/^\.asana li\{.*\n|^\.asana b\{.*\n|^\.asana i\{.*\n|^\.asana\{.*\n|^  \.asana.*\n/gm,'').replace('.asana img,.side-photo','.side-photo');
const css=`
.iy-intro{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,4fr);gap:96px;align-items:center}
.iy-intro img{display:block;width:100%;height:auto;filter:saturate(.88) sepia(.05)}
@media (max-width:900px){.iy-intro{grid-template-columns:1fr;gap:36px}.iy-intro img{max-width:420px}}
@media (max-width:620px){.iy-intro img{max-width:none}}
`;
rep('\n</style>\n</head>',css+'\n</style>\n</head>');fs.writeFileSync(f,s);
const t=path.join(__dirname,'v3-theme.css');fs.writeFileSync(t,fs.readFileSync(t,'utf8').replace(/^\.asana li\{.*\n|^\.asana b\{.*\n|^\.asana i\{.*\n|^\.asana\{.*\n|^  \.asana.*\n/gm,'').replace('.asana img,.side-photo','.side-photo')+css);
