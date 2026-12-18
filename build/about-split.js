// About header: text + uncropped portrait side by side. Home: new front-facing round photo.
const fs=require('fs'),path=require('path');
const f=path.join(__dirname,'src.html');
let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{if(s.split(a).length!==2)throw new Error('not unique: '+a.slice(0,70));s=s.replace(a,()=>b);};
rep('<div class="banner photo"><img src="assets/tingting-portrait.jpg" alt="Ting Ting in the studio" style="object-position:60% 12%"><div class="wrap">',
 '<div class="banner duo"><div class="wrap"><img src="assets/chair-twist.jpg" alt="Ting Ting smiling, leaning on a chair in the studio"><div class="duo-t">');
const i=s.indexOf('<div class="banner duo">'),j=s.indexOf('</div></div>',i);
s=s.slice(0,j)+'</div>'+s.slice(j);
rep('<figure class="cls-thumb"><img src="assets/tingting-class.jpg" alt="Ting Ting smiling in the studio" loading="lazy">',
 '<figure class="cls-thumb"><img src="assets/portrait.jpg" alt="Ting Ting facing the camera" loading="lazy">');
const css=`
/* round photo: front-facing portrait */
.cls-thumb img{object-position:50% 0;transform:scale(2.35);transform-origin:73% 17%}
/* About header: text left, whole photo right */
.banner.duo{background:var(--ink);border-bottom:0}
.banner.duo .wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,min(40vw,520px));gap:64px;align-items:end;padding-top:0;padding-bottom:0}
.banner.duo img{order:2;display:block;width:100%;aspect-ratio:1/1.08;object-fit:cover;object-position:50% 22%;filter:saturate(.82) sepia(.06)}
.duo-t{padding:64px 0}
.banner.duo h1,:root[lang="zh-Hant"] .banner.duo h1{color:#fff}
.banner.duo .lede{color:rgba(255,255,255,.85)}
@media (max-width:900px){
  .banner.duo .wrap{display:block;padding-left:0;padding-right:0}
  .duo-t{padding:32px 20px 40px}
}
`;
rep('\n</style>\n</head>',css+'\n</style>\n</head>');
fs.writeFileSync(f,s);fs.appendFileSync(path.join(__dirname,'v3-theme.css'),css);
console.log('ok');
