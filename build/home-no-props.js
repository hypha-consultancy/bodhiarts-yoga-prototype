// Home: props section removed; the introduction leads straight into the class photo
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const m=s.match(/\n  <section class="sec poses-sec"[\s\S]*?<\/section>\n/g);if(!m||m.length!==1)throw new Error('section');
s=s.replace(m[0],'').replace('alt="A class holding warrior pose by the windows"','alt="A class practising with arms stretched wide by the windows"');fs.writeFileSync(f,s);
