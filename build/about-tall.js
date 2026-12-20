// About: three tall photos under the header; words come from her own teaching text
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{if(s.split(a).length!==2)throw new Error('not unique: '+a.slice(0,70));s=s.replace(a,()=>b);};
const li=(n,alt,zh,en)=>`    <li><img src="assets/${n}.jpg" alt="${alt}" width="880" height="1100"><b><span class="zh">${zh}</span><span class="en">${en}</span></b></li>\n`;
rep('  <section class="sec"><div class="wrap about-grid">','  <section class="tall-sec"><div class="wrap"><ul class="tall">\n'
+li('tall-forward','Ting Ting in a seated forward bend with a strap','觉察','Awareness')
+li('tall-hand','A hand resting on a cork block','精准','Precision')
+li('tall-bridge','Ting Ting in a bridge pose with one leg raised','韧性','Resilience')
+'  </ul></div></section>\n  <section class="sec"><div class="wrap about-grid">');
const css=`
/* About: tall photos */
.tall-sec{padding:88px 0 0}
.tall{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px}
.tall img{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;filter:saturate(.82) sepia(.06) contrast(1.03)}
.tall b{display:block;margin-top:18px;font-family:var(--disp);font-weight:400;font-size:26px;line-height:1.3}
@media (max-width:900px){.tall{gap:18px}.tall b{font-size:22px}}
@media (max-width:620px){
  .tall-sec{padding:40px 0 0}
  .tall{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -20px;padding:0 20px;scroll-padding:0 20px;scrollbar-width:none}
  .tall::-webkit-scrollbar{display:none}
  .tall li{flex:0 0 74%;scroll-snap-align:start}
}
`;
rep('\n</style>\n</head>',css+'\n</style>\n</head>');fs.writeFileSync(f,s);fs.appendFileSync(path.join(__dirname,'v3-theme.css'),css);console.log('ok');
