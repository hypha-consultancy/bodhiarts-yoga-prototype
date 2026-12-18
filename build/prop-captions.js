// Home photo grid: introduce the prop in each photo
const fs=require('fs'),path=require('path');
const f=path.join(__dirname,'src.html');
let s=fs.readFileSync(f,'utf8');
const a=s.indexOf('<ol class="poses">'),b=s.indexOf('</ol>',a);
if(a<0||b<0)throw new Error('poses not found');
const t=[
 ['木马','Trestle','托住抬起的腿，站得更稳。','Holds the lifted leg, so you stand steadier.'],
 ['长凳','Bench','托住身体，后弯时更省力。','Carries your weight, so backbends take less effort.'],
 ['瑜伽砖','Block','垫在背后，帮助舒展胸口。','Sits under the back to help open the chest.']];
let n=0;
const seg=s.slice(a,b).replace(/<\/figure><\/li>/g,()=>{const [z,e,zd,ed]=t[n++];
 return `</figure><b><span class="zh">${z}</span><span class="en">${e}</span></b><span class="pz-prop"><span class="zh">${zd}</span><span class="en">${ed}</span></span></li>`;});
if(n!==3)throw new Error('expected 3, got '+n);
s=s.slice(0,a)+seg+s.slice(b);
const css='\n.poses .sq{margin-bottom:20px}\n.poses b,.poses .pz-prop{padding:0}\n.poses .pz-prop{font-size:15px;line-height:1.6;color:var(--ink-2)}\n@media (max-width:900px){.poses{gap:36px}}\n';
s=s.replace('\n</style>\n</head>',()=>css+'\n</style>\n</head>');
fs.writeFileSync(f,s);fs.appendFileSync(path.join(__dirname,'v3-theme.css'),css);
console.log('added',n);
