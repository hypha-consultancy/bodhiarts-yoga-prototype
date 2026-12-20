// About header: three bodhi leaves (same outline as the logo) turning from red to green
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{if(s.split(a).length!==2)throw new Error('not unique: '+a.slice(0,70));s=s.replace(a,()=>b);};
const O='M50 112 C40 116 30 115 22 108 C11 99 7 86 9 73 C12 56 26 45 38 34 C45 27 49 17 50 5 C51 17 55 27 62 34 C74 45 88 56 91 73 C93 86 89 99 78 108 C70 115 60 116 50 112 Z';
let V='';for(const [y,x,d] of [[40,36,9],[54,25,13],[68,16,15],[82,14,14],[95,20,11]])V+=`M50 ${y} Q${(50+x)/2+3} ${y+2} ${x} ${y+d}M50 ${y} Q${100-(50+x)/2-3} ${y+2} ${100-x} ${y+d}`;
const leaf=(id,t)=>`<g transform="${t}"><path d="${O}" fill="url(#${id})"/><path d="${V}" stroke-width=".7" opacity=".55"/><path d="M50 14 C50.6 60 49.6 100 50 112 C50.4 124 52 134 57 143" stroke-width="1.3" opacity=".85"/></g>`;
const g=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const svg=`<svg class="leaves" viewBox="0 0 640 420" aria-hidden="true" focusable="false"><defs>${g('lf1','#b5603a','#8a4022')}${g('lf2','#c08a4c','#8c6a38')}${g('lf3','#8a9a6a','#56694a')}</defs><g fill="none" stroke="#f3eee5" stroke-linecap="round">${leaf('lf1','translate(6 150) rotate(-24 50 70) scale(1.45)')}${leaf('lf2','translate(176 92) rotate(-5 50 70) scale(1.9)')}${leaf('lf3','translate(392 18) rotate(16 50 70) scale(2.35)')}</g></svg>`;
const i=s.indexOf('data-page="/about"'),a='<div class="banner"><div class="wrap">',p=s.indexOf(a,i);if(p<0||p-i>400)throw new Error('banner');
s=s.slice(0,p)+'<div class="banner leafy">'+svg+'<div class="wrap">'+s.slice(p+a.length);
const css=`
/* About header: bodhi leaves, red to green */
.banner.leafy{background:var(--ink);border-bottom:0;min-height:min(62vh,540px)}
.banner.leafy .leaves{position:absolute;right:max(24px,calc(50vw - 720px));top:calc(50% + 36px);transform:translateY(-50%);width:min(46vw,600px);height:auto}
.banner.leafy .wrap{position:relative}
.banner.leafy h1,:root[lang="zh-Hant"] .banner.leafy h1{color:#fff}
.banner.leafy .lede{color:rgba(255,255,255,.85)}
@media (min-width:901px){.banner.leafy h1{font-size:clamp(38px,4.4vw,64px)}}
@media (max-width:900px){
  .banner.leafy{min-height:0}
  .banner.leafy .leaves{top:84px;right:auto;left:50%;transform:translateX(-50%);width:min(88vw,440px)}
  .banner.leafy .wrap{padding-top:calc(min(88vw,440px)*.656 + 112px)}
}
`;
rep('\n</style>\n</head>',css+'\n</style>\n</head>');fs.writeFileSync(f,s);fs.appendFileSync(path.join(__dirname,'v3-theme.css'),css);console.log('ok');
