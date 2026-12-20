// Logo: bodhi leaf whose midrib is a standing figure with raised arms
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const L='M60 4 C59 21 53 32 42 42 C26 56 13 70 13 90 C13 107 25 118 40 118 C49 118 56 115 60 110',R='M60 4 C61 21 67 32 78 42 C94 56 107 70 107 90 C107 107 95 118 80 118 C71 118 64 115 60 110';
const mark=(arms,dot)=>`<path d="${L}"/><path d="${R}"/><path d="M60 79 L60 136"/><path d="${arms}"/>${dot}`;
const std=mark('M38 60 C43 70 51 77 60 79 C69 77 77 70 82 60','<circle cx="60" cy="58" r="8.2" fill="currentColor" stroke="none"/>');
const open=(c,w,h)=>`<svg class="${c}" width="${w}" height="${h}" viewBox="8 0 104 140" fill="none" stroke="currentColor" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`;
let n=0;
s=s.replace(/<svg class="(leaf|st-mark|foot-mark)"[^>]*viewBox="0 0 100 150"[^>]*>.*?<\/svg>/g,(m,c)=>{n++;return open(c,...({leaf:[29,39],'st-mark':[40,54],'foot-mark':[45,60]})[c])+std+'</svg>'});
if(n!==3)throw new Error('marks '+n);
const rep=(a,b)=>{if(s.split(a).length!==2)throw new Error('not unique: '+a);s=s.replace(a,()=>b);};
rep('href="assets/mark.svg"','href="assets/mark.svg?v=2"');rep('"logo":"assets/logo.png"','"logo":"assets/logo-mark.png"');
fs.writeFileSync(f,s);
// small icon: heavier lines, bigger head
const A=path.join(__dirname,'../assets/');
const bold=mark('M35 61 C41 72 50 79 60 81 C70 79 79 72 85 61','<circle cx="60" cy="58" r="10.5" fill="#f3eee5" stroke="none"/>');
fs.writeFileSync(A+'mark.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#a4562f"/><g transform="translate(6.6 2.600) scale(.423 .42)" fill="none" stroke="#f3eee5" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${bold}</g></svg>`);
const big=`<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="-40 -30 200 200"><rect x="-40" y="-30" width="200" height="200" fill="#f3eee5"/><g color="#a4562f" fill="none" stroke="#a4562f" stroke-width="4.800" stroke-linecap="round" stroke-linejoin="round">${std}</g></svg>`;
const sharp=require(process.argv[2]);
Promise.all([sharp(Buffer.from(big)).png().toFile(A+'logo-mark.png'),...[16,32,180].map(z=>sharp(A+'mark.svg',{density:400}).resize(z).png().toBuffer())]).then(async([,a,b,c])=>{const up=x=>sharp(x).resize(180,180,{kernel:'nearest'}).toBuffer();const d=await sharp(A+'logo-mark.png').resize(180).toBuffer();
await sharp({create:{width:760,height:180,channels:3,background:'#fff'}}).composite([{input:await up(a),left:0,top:0},{input:await up(b),left:190,top:0},{input:c,left:380,top:0},{input:d,left:570,top:0}]).png().toFile(process.argv[3]);console.log('ok')});
