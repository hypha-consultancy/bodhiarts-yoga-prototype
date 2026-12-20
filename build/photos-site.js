// Site-wide photo change: new crops from the album originals, tall 4:5 set on home
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{if(s.split(a).length!==2)throw new Error('not unique: '+a.slice(0,90));s=s.replace(a,()=>b);};
rep('<img src="assets/hero.jpg"','<img src="assets/hero-room.jpg"');
rep('assets/pose-halfmoon.jpg?v=2" alt="Ting Ting practising at the trestle with a block"','assets/home-trestle.jpg" alt="Ting Ting with one leg on the trestle and arms raised"');
rep('assets/pose-bench.jpg?v=2"','assets/home-bench.jpg"');rep('assets/pose-chest.jpg?v=2"','assets/home-block.jpg"');
rep('<img src="assets/tingting-portrait.jpg" alt="Ting Ting in class" loading="lazy" style="object-position:52% 40%">','<img src="assets/teacher-tall.jpg" alt="Ting Ting stretching her arms up by the window" loading="lazy">');
rep('<img src="assets/iyengar-header.jpg" alt="Ting Ting practising with the trestle and a block" style="object-position:22% 12%">','<img src="assets/head-iyengar.jpg" alt="Hands reaching past a cork block in a seated forward bend" style="object-position:50% 45%">');
rep('<img src="assets/class-warrior.jpg" alt="A class holding warrior pose by the windows" style="object-position:30% 12%">','<img src="assets/head-classes.jpg" alt="A wide-legged forward bend on a mat, hands spread" style="object-position:50% 14%">');
rep('<img src="assets/forward-props.jpg" alt="Ting Ting in a seated forward bend with a strap and block" style="object-position:50% 8%">','<img src="assets/head-blog.jpg" alt="Resting on a folded blanket in the sun" style="object-position:40% 62%">');
for(const n of ['forward','bridge'])rep(`assets/tall-${n}.jpg"`,`assets/tall-${n}.jpg?v=2"`);
const css=`
/* Home: tall photos */
.poses{gap:40px}
.poses .sq{aspect-ratio:4/5}
@media (max-width:900px){.poses{grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}}
@media (max-width:620px){
  .poses{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -20px;padding:0 20px;scroll-padding:0 20px;scrollbar-width:none}
  .poses::-webkit-scrollbar{display:none}
  .poses li{flex:0 0 74%;scroll-snap-align:start}
}
`;
rep('\n</style>\n</head>',css+'\n</style>\n</head>');fs.writeFileSync(f,s);fs.appendFileSync(path.join(__dirname,'v3-theme.css'),css);console.log('ok');
