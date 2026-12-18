// Keep heads in frame on wide screens
const fs=require('fs'),path=require('path');
const f=path.join(__dirname,'src.html');
let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{if(s.split(a).length!==2)throw new Error('not unique: '+a.slice(0,70));s=s.replace(a,()=>b);};
rep('alt="Ting Ting practising with the trestle and a block" style="object-position:50% 40%"','alt="Ting Ting practising with the trestle and a block" style="object-position:22% 12%"');
rep('alt="A class holding warrior pose by the windows" style="object-position:30% 40%"','alt="A class holding warrior pose by the windows" style="object-position:30% 12%"');
rep('strap and block" style="object-position:50% 35%"','strap and block" style="object-position:50% 8%"');
const css=`
.banner.photo{min-height:max(min(68vh,620px),36vw)}
@media (max-width:900px){.banner.photo{min-height:440px}}
.banner.duo h1,:root[lang="zh-Hant"] .banner.duo h1{font-size:clamp(38px,4.2vw,58px)}
`;
rep('\n</style>\n</head>',css+'\n</style>\n</head>');
fs.writeFileSync(f,s);fs.appendFileSync(path.join(__dirname,'v3-theme.css'),css);console.log('ok');
