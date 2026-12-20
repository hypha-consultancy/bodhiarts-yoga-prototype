const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{if(s.split(a).length!==2)throw new Error('not unique: '+a);s=s.replace(a,()=>b);};
rep('src="assets/cam-hero.jpg"','src="assets/cam-hero.jpg?v=2"');
rep('<div class="banner photo right"><img src="assets/cam-iyengar.jpg"','<div class="banner photo right light"><img src="assets/cam-iyengar.jpg?v=2"');
rep('<div class="banner photo"><img src="assets/cam-classes.jpg"','<div class="banner photo light"><img src="assets/cam-classes.jpg?v=2"');
const css=`
@media (min-width:901px){
  .hero::after{background:radial-gradient(ellipse 46% 62% at 60% 30%,rgba(52,40,31,.62) 0%,rgba(52,40,31,.5) 50%,rgba(52,40,31,0) 100%)}
  .banner.photo.right.light::after{background:radial-gradient(ellipse 58% 95% at 78% 100%,rgba(52,40,31,.7) 0%,rgba(52,40,31,.48) 45%,rgba(52,40,31,0) 100%)}
}
`;
rep('\n</style>\n</head>',css+'\n</style>\n</head>');fs.writeFileSync(f,s);fs.appendFileSync(path.join(__dirname,'v3-theme.css'),css);
