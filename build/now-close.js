// About: one laughing photo melted into the page, beside her own words (verbatim from her text)
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const zh='当我们的内在拥有平静，这份平静也将自然地向外延伸，影响我们身边的人与世界。',en='When we cultivate peace within ourselves, that peace can naturally extend into the world around us.';
if(!s.includes('<p>'+zh)||!s.includes('<p>'+en))throw new Error('quote not verbatim');
const m=s.match(/  <div class="wrap now-pair rv">[\s\S]*?<\/div>\n/);if(!m)throw 1;
s=s.replace(m[0],()=>`  <section class="now-close"><img src="assets/now-laugh.jpg?v=2" alt="Ting Ting laughing, one arm stretched out" width="1300" height="1625" loading="lazy"><div class="wrap"><blockquote class="rv"><p><span class="zh">“${zh}”</span><span class="en">“${en}”</span></p><footer>Ting Ting</footer></blockquote></div></section>\n`);
const strip=t=>{const i=t.indexOf('\n.now-pair{'),j=t.indexOf('.wide-photo.now-band',i);if(i<0||j<0)throw 2;t=t.slice(0,i+1)+t.slice(j);return t.replace(/@media \(max-width:760px\)\{\.now-pair.*\n/,css);};
const css=`.now-close{position:relative;overflow:hidden;background:var(--bg);height:min(86vh,800px);min-height:560px;display:flex;align-items:center}
.now-close>img{position:absolute;right:0;bottom:0;height:100%;width:auto}
.now-close .wrap{position:relative;width:100%}
.now-close blockquote{margin:0;padding:0;border:0;max-width:min(46%,540px)}
.now-close blockquote p{font-family:var(--disp);font-size:clamp(23px,2.5vw,36px);line-height:1.75;color:var(--ink);margin:0 0 24px;max-width:none}
.now-close footer{font-size:13px;letter-spacing:.18em;color:var(--ink-3);background:none;padding:0;border:0}
@media (max-width:900px){.now-close{display:block;height:auto;min-height:0;padding-top:8px}.now-close>img{position:static;display:block;width:100%;height:auto;margin-top:-26px}.now-close{display:flex;flex-direction:column}.now-close .wrap{order:-1;z-index:1}.now-close blockquote{max-width:none}}
`;
s=strip(s);fs.writeFileSync(f,s);const t=path.join(__dirname,'v3-theme.css');fs.writeFileSync(t,strip(fs.readFileSync(t,'utf8')));
