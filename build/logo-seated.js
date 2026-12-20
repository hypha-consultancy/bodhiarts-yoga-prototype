// Logo option 1: raised arms as veins, crossed legs as the leaf base
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const mark=(arms,legs,body,dot)=>`<path d="M60 4 C59 21 53 32 42 42 C26 56 13 70 13 90 C13 106 25 116 40 116 C56 116 72 109 ${legs[0]}"/><path d="M60 4 C61 21 67 32 78 42 C94 56 107 70 107 90 C107 106 95 116 80 116 C64 116 48 109 ${legs[1]}"/><path d="${body}"/><path d="${arms}"/><path d="M60 114 L60 136"/>${dot}`;
const std=mark('M37 61 C42 71 51 78 60 80 C69 78 78 71 83 61',['87 96','33 96'],'M60 80 L60 98','<circle cx="60" cy="59" r="8.2" fill="currentColor" stroke="none"/>');
let n=0;s=s.replace(/(<svg class="(?:leaf|st-mark|foot-mark)"[^>]*viewBox="8 0 104 140"[^>]*>).*?<\/svg>/g,(m,a)=>{n++;return a+std+'</svg>'});if(n!==3)throw new Error('marks '+n);
if(s.split('mark.svg?v=2').length!==2)throw new Error('icon');s=s.replace('mark.svg?v=2','mark.svg?v=3');fs.writeFileSync(f,s);
const A=path.join(__dirname,'../assets/');
const bold=mark('M35 60 C41 71 50 78 60 80 C70 78 79 71 85 60',['88 94','32 94'],'M60 80 L60 92','<circle cx="60" cy="56" r="10" fill="#f3eee5" stroke="none"/>');
fs.writeFileSync(A+'mark.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#a4562f"/><g transform="translate(6.6 2.600) scale(.423 .42)" fill="none" stroke="#f3eee5" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${bold}</g></svg>`);
const big=`<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="-40 -30 200 200"><rect x="-40" y="-30" width="200" height="200" fill="#f3eee5"/><g color="#a4562f" fill="none" stroke="#a4562f" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round">${std}</g></svg>`;
require(process.argv[2])(Buffer.from(big)).png().toFile(A+'logo-mark.png').then(()=>console.log('ok'));
