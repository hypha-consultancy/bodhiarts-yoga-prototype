// One photographic look: camera set leads every page; phone details graded to match
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const rep=(r,b)=>{const m=s.match(r);if(!m)throw new Error(String(r));s=s.replace(m[0],()=>b);};
rep(/<img src="assets\/teacher-open\.jpg\?v=2" alt="[^"]*"/,'<img src="assets/cam-speak.jpg" alt="Ting Ting speaking to her students by the studio window"');
rep(/  <section class="tall-sec">[\s\S]*?<\/section>\n/,'  <figure class="wide-photo among"><img src="assets/cam-among.jpg" alt="Ting Ting practising in a row of students" width="2600" height="1387" loading="lazy"></figure>\n');
for(const n of ['bolster','blocks','arm'])rep(new RegExp('assets/detail-'+n+'\\.jpg"'),'assets/detail-'+n+'.jpg?v=2"');
const css='\n.wide-photo.among img{object-position:50% 20%}\n';
const clean=t=>t.replace(/^ *\.tall(-sec)?[ {:].*\n/gm,'').replace(/^@media \(max-width:900px\)\{\.tall\{.*\n/gm,'').replace(/^\.say-sec\+\.tall-sec.*\n/gm,'');
s=clean(s).replace('\n</style>\n</head>',()=>css+'\n</style>\n</head>');fs.writeFileSync(f,s);
const t=path.join(__dirname,'v3-theme.css');fs.writeFileSync(t,clean(fs.readFileSync(t,'utf8'))+css);
const c=s.match(/<style[\s\S]*?<\/style>/g).join('');console.log((c.match(/{/g)||[]).length,(c.match(/}/g)||[]).length);
