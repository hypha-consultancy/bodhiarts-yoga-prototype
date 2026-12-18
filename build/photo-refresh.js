// Use retouched photos from the original files; bring back the About header photo
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');
let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{if(s.split(a).length!==2)throw new Error('not unique: '+a.slice(0,70));s=s.replace(a,()=>b);};
rep('src="assets/props.jpg"','src="assets/iyengar-header.jpg"');
rep('<img src="assets/tingting-class.jpg" alt="Ting Ting in the studio" loading="lazy" style="object-position:52% 40%">','<img src="assets/about-class.jpg" alt="Ting Ting in the studio" loading="lazy">');
const i=s.indexOf('data-page="/about"'),t='<div class="banner"><div class="wrap">',a=s.indexOf(t,i);
if(i<0||a<0||a-i>400)throw new Error('about banner');
const e=s.indexOf('</div></div>',a);
s=s.slice(0,a)+'<div class="banner duo"><div class="wrap"><img src="assets/about-portrait.jpg" alt="Ting Ting sitting by the studio wall"><div class="duo-t">'+s.slice(a+t.length,e)+'</div></div></div>'+s.slice(e+12);
for(const n of ['pose-halfmoon','pose-bench','pose-chest'])rep(`assets/${n}.jpg"`,`assets/${n}.jpg?v=2"`);
const css=`
/* About header: text left, whole photo right */
.banner.duo{background:var(--ink);border-bottom:0;padding-top:71px}
.banner.duo .wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,min(40vw,520px));gap:64px;align-items:end;padding-top:0;padding-bottom:0}
.banner.duo img{order:2;display:block;width:100%;height:auto;aspect-ratio:1960/2120;object-fit:cover;filter:saturate(.85) sepia(.04)}
.duo-t{padding:64px 0}
.banner.duo h1,:root[lang="zh-Hant"] .banner.duo h1{color:#fff;font-size:clamp(38px,4.2vw,58px)}
.banner.duo .lede{color:rgba(255,255,255,.85)}
@media (max-width:900px){
  .banner.duo{padding-top:58px}
  .banner.duo .wrap{display:block;padding-left:0;padding-right:0}
  .duo-t{padding:32px 20px 40px}
}
`;
rep('\n</style>\n</head>',css+'\n</style>\n</head>');
fs.writeFileSync(f,s);fs.appendFileSync(path.join(__dirname,'v3-theme.css'),css);console.log('ok');
