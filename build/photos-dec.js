// December 2026 phone set: home props trio, Iyengar pose row, About and first-class photos
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{if(s.split(a).length!==2)throw new Error('not unique: '+a.slice(0,80));s=s.replace(a,()=>b);};
const t=(z,e)=>`<span class="zh">${z}</span><span class="en">${e}</span>`;
const li=(img,alt,z,e,dz,de)=>`<li class="rv"><figure class="sq"><img src="assets/${img}.jpg" alt="${alt}" loading="lazy"></figure><b>${t(z,e)}</b><span class="pz-prop">${t(dz,de)}</span></li>`;
const m=s.match(/<ol class="poses">[\s\S]*?<\/ol>/g);if(!m||m.length!==1)throw new Error('poses');
s=s.replace(m[0],()=>`<ol class="poses">
        ${li('pose-block','Ting Ting balancing on one leg with a hand on a cork block','瑜伽砖','Block','把地面垫高，手不用勉强够到地。','Brings the floor up to your hand, so there is no straining.')}
        ${li('pose-bolster','Ting Ting lying back with her hips on a bolster and legs raised','抱枕','Bolster','托住骨盆，抬腿时更省力。','Supports the hips, so lifting the legs takes less effort.')}
        ${li('pose-wall','Ting Ting in triangle pose with her back foot braced at the wall','墙面','Wall','后脚有墙托住，站得更稳。','Braces the back foot, so you stand steadier.')}
      </ol>`);
const row=(img,w,alt,z,e,sk)=>`<li style="--r:${w/1200}"><img src="assets/${img}.jpg" alt="${alt}" width="${w}" height="1200" loading="lazy"><b>${t(z,e)}</b><i>${sk}</i></li>`;
rep('<section class="sec" style="padding-top:0" aria-labelledby="h-iy">',`<section class="asana-sec"><div class="wrap"><ul class="asana">
    ${row('pose-tree',900,'Ting Ting in tree pose with arms raised','树式','Tree pose','Vrksasana')}
    ${row('pose-warrior',1600,'Ting Ting in warrior two with arms wide','战士二式','Warrior II','Virabhadrasana II')}
    ${row('pose-headstand',900,'Ting Ting in headstand on a folded blanket','头倒立','Headstand','Sirsasana')}
  </ul></div></section>
  <section class="sec" aria-labelledby="h-iy">`);
rep(`        </ol>
      </div>
    </aside>`,`        </ol>
      </div>
      <img class="side-photo" src="assets/pose-laugh.jpg" alt="Ting Ting laughing between poses" width="960" height="1200" loading="lazy">
    </aside>`);
const i=s.indexOf('<ol class="steps">'),j=s.indexOf('</ol>\n      </div>',i);if(i<0||j<0)throw new Error('steps');
const k=j+'</ol>\n      </div>'.length;
s=s.slice(0,k)+`\n      <img class="first-photo" src="assets/pose-smile.jpg" alt="Ting Ting smiling in tree pose" width="900" height="1200" loading="lazy">`+s.slice(k);
const css=`
/* December photo set */
.asana{list-style:none;margin:0;padding:0;display:flex;gap:24px}
.asana li{flex:var(--r) 1 0;min-width:0}
.asana img,.side-photo,.first-photo{display:block;width:100%;height:auto;object-fit:cover;filter:saturate(.88) sepia(.05)}
.asana b{display:block;margin-top:18px;font-family:var(--disp);font-weight:400;font-size:24px;line-height:1.3}
.asana i{display:block;margin-top:2px;font-size:14px;color:var(--ink-3)}
.side-photo{margin-top:48px}
.first-one{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,4fr);gap:96px;align-items:end}
@media (max-width:900px){
  .first-one{grid-template-columns:1fr;gap:40px}
  .first-photo,.side-photo{max-width:420px}
}
@media (max-width:620px){
  .asana{gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -20px;padding:0 20px;scroll-padding:0 20px;scrollbar-width:none}
  .asana::-webkit-scrollbar{display:none}
  .asana li{flex:0 0 auto;scroll-snap-align:start}
  .asana img{height:340px;width:auto;max-width:none}
  .first-photo,.side-photo{max-width:none}
}
`;
rep('\n</style>\n</head>',css+'\n</style>\n</head>');fs.writeFileSync(f,s);fs.appendFileSync(path.join(__dirname,'v3-theme.css'),css);
