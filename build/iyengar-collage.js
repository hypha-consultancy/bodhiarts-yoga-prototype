// Iyengar intro: staggered collage of four quiet details around the text
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const i=s.indexOf('<div class="wrap iy-intro">'),j=s.indexOf('</section>',i);if(i<0||j<0)throw new Error('intro');
const blk=s.slice(i,j),a=blk.indexOf('<div class="prose iy-what">'),b=blk.indexOf('<img ');const prose=blk.slice(a,b).trimEnd();
const im=(n,c,alt,w,h)=>`<img class="${c}" src="assets/${n}.jpg" alt="${alt}" width="${w}" height="${h}" loading="lazy">`;
s=s.slice(0,i)+`<div class="wrap iy-collage">
    <div class="ic-l">
      ${prose}
      ${im('detail-arm','ic-arm','An outstretched arm against a pale wall in soft light',1300,812)}
      ${im('detail-foot','ic-foot','A foot resting on a cork block, sunlight across the mat',1000,800)}
    </div>
    <div class="ic-r">
      ${im('detail-blocks','ic-blocks','A hand resting on a cork yoga block, sunlight across the mat',960,1200)}
      ${im('detail-bolster','ic-bolster','A relaxed hand on the floor beside a yellow bolster',1200,800)}
    </div>
  </div>`+s.slice(j);
const old=/\n\.iy-intro\{[\s\S]*?\.iy-intro img\{max-width:none\}\}\n/;
const css=`
.iy-collage{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:40px;align-items:start}
.iy-collage img{display:block;width:100%;height:auto;filter:saturate(.88) sepia(.05)}
.iy-collage .iy-what{padding:24px 56px 72px 0}
.ic-foot{margin-top:40px;margin-left:auto;max-width:52%}
.ic-bolster{margin-top:40px}
@media (max-width:900px){
  .iy-collage{grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:12px}
  .ic-l,.ic-r{display:contents}
  .iy-collage .iy-what{grid-column:1/-1;padding:0 0 24px}
  .iy-collage img{margin:0;max-width:none;height:100%;object-fit:cover}
  .iy-collage .ic-arm{grid-column:1/-1;height:auto}
  .iy-collage .ic-foot{order:2;grid-column:1/-1;display:none}
  .iy-collage .ic-blocks{aspect-ratio:4/5}
}
`;
for(const p of [f,path.join(__dirname,'v3-theme.css')]){let t=p===f?s:fs.readFileSync(p,'utf8');if(!old.test(t))throw new Error('css '+p);fs.writeFileSync(p,t.replace(old,()=>css));}
