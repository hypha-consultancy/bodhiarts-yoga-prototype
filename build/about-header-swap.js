// About header: class photo with a smile; drop the duplicate beside the text
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{if(s.split(a).length!==2)throw new Error('not unique: '+a.slice(0,70));s=s.replace(a,()=>b);};
rep('<img src="assets/about-portrait.jpg" alt="Ting Ting sitting by the studio wall">','<img src="assets/about-header.jpg" alt="Ting Ting teaching in the studio">');
rep('      <figure class="media port" style="margin:0"><img src="assets/about-class.jpg" alt="Ting Ting in the studio" loading="lazy"></figure>\n','');
rep('style="margin:32px 0 0 -14px"','style="margin:0 0 0 -14px"');
fs.writeFileSync(f,s);console.log('ok');
