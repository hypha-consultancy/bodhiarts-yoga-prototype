// Collage tuned: three photos, bolster large under the text, arm small under the blocks, edges aligned
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const g=n=>{const m=s.match(new RegExp('<img class="ic-'+n+'"[^>]*>'));if(!m)throw new Error(n);return m[0]};
const arm=g('arm'),foot=g('foot'),bol=g('bolster');
s=s.replace('\n      '+foot,'').replace(bol,'@@A').replace(arm,()=>bol.replace('width="1200" height="800"','width="1400" height="933"')).replace('@@A',()=>arm.replace('width="1300" height="812"','width="1000" height="667"'));
const old=/\n\.iy-collage\{[\s\S]*?\.ic-blocks\{aspect-ratio:4\/5\}\n\}\n/;
const css=`
.iy-collage{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:32px}
.iy-collage img{display:block;width:100%;height:auto;object-fit:cover;filter:saturate(.88) sepia(.05)}
.ic-l,.ic-r{display:flex;flex-direction:column;gap:32px}
.iy-collage .iy-what{flex:1;display:flex;flex-direction:column;justify-content:center;padding:16px 56px 24px 0}
@media (max-width:900px){
  .iy-collage{grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:12px}
  .ic-l,.ic-r{display:contents}
  .iy-collage .iy-what{display:block;grid-column:1/-1;padding:0 0 24px}
  .iy-collage .ic-bolster{grid-column:1/-1}
  .iy-collage .ic-blocks{aspect-ratio:4/5}
  .iy-collage .ic-arm{height:100%;min-height:0;object-position:20% 50%}
}
`;
for(const p of [f,path.join(__dirname,'v3-theme.css')]){let t=p===f?s:fs.readFileSync(p,'utf8');if(!old.test(t))throw new Error('css '+p);fs.writeFileSync(p,t.replace(old,()=>css));}
