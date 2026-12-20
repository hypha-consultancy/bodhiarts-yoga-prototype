// Prefer the 2020 camera set (6720x4480): hero, class band, teacher, Iyengar + classes headers, About trio
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{if(s.split(a).length!==2)throw new Error('not unique: '+a.slice(0,90));s=s.replace(a,()=>b);};
rep('<img src="assets/hero-room.jpg" alt="Ting Ting in a backbend over a yoga wheel in the studio" fetchpriority="high" style="object-position:50% 100%">','<img src="assets/cam-hero.jpg" alt="Ting Ting and her class standing by the studio windows" fetchpriority="high">');
rep('<figure class="wide-photo"><img src="assets/class-warrior.jpg"','<figure class="wide-photo"><img src="assets/cam-band.jpg"');
rep('<img src="assets/teacher-tall.jpg" alt="Ting Ting stretching her arms up by the window" loading="lazy">','<img src="assets/cam-teacher.jpg" alt="Ting Ting watching a student in class" loading="lazy">');
rep('<div class="banner photo"><img src="assets/head-iyengar.jpg" alt="Hands reaching past a cork block in a seated forward bend" style="object-position:50% 45%">','<div class="banner photo right"><img src="assets/cam-iyengar.jpg" alt="Ting Ting turning in a side stretch by the window">');
rep('<img src="assets/head-classes.jpg" alt="A wide-legged forward bend on a mat, hands spread" style="object-position:50% 14%">','<img src="assets/cam-classes.jpg" alt="A class in a lunge, folded blankets in front" style="object-position:30% 50%">');
rep('<img src="assets/tall-forward.jpg?v=2" alt="Ting Ting in a seated forward bend with a strap"','<img src="assets/cam-aware.jpg" alt="Ting Ting looking down in class"');
rep('<img src="assets/tall-hand.jpg" alt="A hand resting on a cork block"','<img src="assets/cam-hands.jpg" alt="Arms and hands reaching forward in class"');
rep('<img src="assets/tall-bridge.jpg?v=2" alt="Ting Ting in a bridge pose with one leg raised"','<img src="assets/cam-plank.jpg" alt="Ting Ting holding a side stretch on one arm"');
const css=`
/* Camera photo set */
.hero>img{object-position:50% 0%!important}
.banner.photo.right>img{object-position:50% 22%}
@media (min-width:901px){.banner.photo.right .wrap>*{margin-left:62%}}
@media (max-width:900px){
  .hero>img{aspect-ratio:3/2;object-position:40% 0%!important}
  .banner.photo.right>img{object-position:46% 30%}
}
`;
rep('\n</style>\n</head>',css+'\n</style>\n</head>');fs.writeFileSync(f,s);fs.appendFileSync(path.join(__dirname,'v3-theme.css'),css);console.log('ok');
