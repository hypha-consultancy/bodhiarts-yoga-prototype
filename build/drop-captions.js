// Home photo grid: photos only, no pose names
const fs=require('fs'),path=require('path');
const f=path.join(__dirname,'src.html');
let s=fs.readFileSync(f,'utf8');
const a=s.indexOf('<ol class="poses">'),b=s.indexOf('</ol>',a);
if(a<0||b<0)throw new Error('poses not found');
let n=0;
let seg=s.slice(a,b).replace(/<\/figure><b>.*?<\/li>/g,()=>{n++;return '</figure></li>';});
if(n!==3)throw new Error('expected 3, got '+n);
seg=seg.replace('Ting Ting in half moon pose at the trestle','Ting Ting practising at the trestle with a block')
 .replace('Ting Ting in a backbend over the bench','Ting Ting practising over a wooden bench with a block')
 .replace('Ting Ting opening the chest over a block','Ting Ting lying back over a block');
s=s.slice(0,a)+seg+s.slice(b);
const css='\n.poses .sq{margin-bottom:0}\n@media (max-width:900px){.poses{gap:16px}}\n';
s=s.replace('\n</style>\n</head>',()=>css+'\n</style>\n</head>');
fs.writeFileSync(f,s);fs.appendFileSync(path.join(__dirname,'v3-theme.css'),css);
console.log('removed',n);
