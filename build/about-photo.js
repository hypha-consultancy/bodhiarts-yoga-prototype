// About header: leaves replaced by a photo of Ting Ting teaching; photo beside "Your first class" removed
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const m=s.match(/<div class="banner leafy"><svg class="leaves"[\s\S]*?<\/svg><div class="wrap">/);if(!m)throw new Error('leafy');
s=s.replace(m[0],'<div class="banner photo light about-top"><img src="assets/cam-about.jpg" alt="Ting Ting looking up at a student in class" width="2600" height="1179"><div class="wrap">');
const p=s.match(/\n *<img class="first-photo"[^>]*>/);if(!p)throw new Error('photo');s=s.replace(p[0],'').replace('<div class="wrap first-one">','<div class="wrap">');
const css=`
.about-top>img{object-position:50% 30%}
@media (max-width:900px){.banner.photo.about-top{min-height:520px}.banner.photo.about-top>img{object-position:56% 50%}}
`;
const clean=t=>t.replace(/^\s*\.banner\.leafy.*\n/gm,'').replace(/^@media[^\n]*\.banner\.leafy h1[^\n]*\n/gm,'').replace(/^\.first-one\{.*\n|^  \.first-one\{.*\n|^\.first-one>div\{.*\n/gm,'').replace(/\.side-photo,\.first-photo\{/,'.side-photo{').replace(/\.first-photo,\.side-photo\{/g,'.side-photo{');
s=clean(s).replace('\n</style>\n</head>',()=>css+'\n</style>\n</head>');fs.writeFileSync(f,s);
const t=path.join(__dirname,'v3-theme.css');fs.writeFileSync(t,clean(fs.readFileSync(t,'utf8'))+css);
