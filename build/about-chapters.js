// About: the five parts of her text become chapters that open on click. Wording untouched.
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const plain=h=>h.replace(/<[^>]+>/g,'').replace(/\s+/g,'');
const a=s.indexOf('<div class="wrap about-grid">'),b=s.indexOf('<aside',a);if(a<0||b<0)throw new Error('grid');
const old=s.slice(a,b);const parts=old.split(/(?=<h2>)/);let n=0;
let out=parts[0];
parts.slice(1).forEach((p,i)=>{
  const m=p.match(/^<h2>([\s\S]*?)<\/h2>([\s\S]*)$/);const k=m[2].lastIndexOf('</p>')+4;
  const body=m[2].slice(0,k),tail=m[2].slice(k);
  out+=`<details class="chap"${n%5===0?' open':''}><summary><h2>${m[1]}</h2></summary><div class="chap-b">${body}</div></details>${tail}`;n++;
});
if(n!==15)throw new Error('chapters '+n);if(plain(out)!==plain(old))throw new Error('text changed');
s=s.slice(0,a)+out+s.slice(b);
const css=`
.chap{border-top:1px solid var(--line)}
.chap:last-of-type{border-bottom:1px solid var(--line)}
.chap summary{display:flex;justify-content:space-between;align-items:center;gap:24px;cursor:pointer;list-style:none;padding:26px 0}
.chap summary::-webkit-details-marker{display:none}
.chap summary h2,.prose .chap summary h2{margin:0;padding:0;border:0;font-size:clamp(21px,2vw,28px);line-height:1.4;transition:color .3s}
.chap summary:hover h2{color:var(--accent)}
.chap summary::after{content:"";flex:none;width:17px;height:17px;background:linear-gradient(var(--accent),var(--accent)) center/100% 1.4px no-repeat,linear-gradient(var(--accent),var(--accent)) center/1.4px 100% no-repeat;transition:transform .35s}
.chap[open] summary::after{transform:rotate(45deg)}
.chap-b{padding:0 0 30px}
.chap-b>p:last-child{margin-bottom:0}
@media (max-width:620px){.chap summary{padding:21px 0}}
`;
s=s.replace('\n</style>\n</head>',()=>css+'\n</style>\n</head>');fs.writeFileSync(f,s);fs.appendFileSync(path.join(__dirname,'v3-theme.css'),css);console.log('text identical, chapters',n);
