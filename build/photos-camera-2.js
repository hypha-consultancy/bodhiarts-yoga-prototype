// Hero copy sits in the gap between the figures; photo starts below the nav so heads are not covered
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{if(s.split(a).length!==2)throw new Error('not unique: '+a.slice(0,90));s=s.replace(a,()=>b);};
rep('alt="Ting Ting watching a student in class"','alt="Ting Ting smiling as she walks through class"');
const css=`
@media (min-width:901px){
  .hero>img{top:71px;height:calc(100% - 71px);transform-origin:50% 0}
  .hero::after{background:linear-gradient(90deg,rgba(42,37,33,0) 22%,rgba(42,37,33,.5) 42%,rgba(42,37,33,.5) 78%,rgba(42,37,33,.3) 100%)}
  .hero-copy{text-align:left;margin:0 0 auto 40%;padding:150px 32px 40px 0;max-width:none}
  .hero-copy h1,:root[lang="zh-Hant"] .hero-copy h1{font-size:clamp(30px,3.3vw,54px)}
  .hero-copy .by,.hero-copy .sub{margin-left:0;margin-right:0}
  .hero-acts{justify-content:flex-start}
}
`;
rep('\n</style>\n</head>',css+'\n</style>\n</head>');fs.writeFileSync(f,s);fs.appendFileSync(path.join(__dirname,'v3-theme.css'),css);console.log('ok');
