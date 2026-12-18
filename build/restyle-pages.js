// Inner pages: photo headers (HUM style) + cleaner lineage chart
const fs = require('fs');
const path = require('path');
const f = path.join(__dirname, 'src.html');
let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('missing: ' + a.slice(0, 80)); s = s.replace(a, b); };

const photo = (page, h1start, img, alt, pos) => {
  const a = `data-page="${page}"`;
  const i = s.indexOf(a);
  const j = s.indexOf('<div class="banner"><div class="wrap">', i);
  if (i < 0 || j < 0 || j - i > 400) throw new Error('banner not found for ' + page);
  s = s.slice(0, j) +
    `<div class="banner photo"><img src="assets/${img}" alt="${alt}" style="object-position:${pos}"><div class="wrap">` +
    s.slice(j + '<div class="banner"><div class="wrap">'.length);
};
photo('/iyengar', '', 'props.jpg', 'Ting Ting practising with the trestle and a block', '50% 40%');
photo('/about', '', 'tingting-portrait.jpg', 'Ting Ting in the studio', '60% 30%');
photo('/classes', '', 'class-warrior.jpg', 'A class holding warrior pose by the windows', '30% 40%');

const css = `
/* inner pages v2: photo headers */
.banner.photo{min-height:min(68vh,620px);color:#fff;background:var(--ink);border-bottom:0;display:flex;align-items:flex-end}
.banner.photo>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;filter:saturate(.8) sepia(.06)}
.banner.photo::after{display:block;background:linear-gradient(180deg,rgba(30,25,21,.35) 0%,rgba(30,25,21,.1) 35%,rgba(30,25,21,.72) 100%)}
.banner.photo .wrap{padding-top:200px;padding-bottom:64px}
.banner.photo h1,:root[lang="zh-Hant"] .banner.photo h1{color:#fff;font-size:clamp(42px,5.6vw,80px);font-weight:400;line-height:1.1}
.banner.photo .lede{color:rgba(255,255,255,.9)}
/* text-only headers: bigger, quieter */
.banner:not(.photo) h1{font-size:clamp(42px,5.6vw,80px);font-weight:400;line-height:1.1}
/* lineage: no boxes, a single thin line */
.lineage{position:relative}
.lineage::before{content:"";position:absolute;left:50%;top:28px;bottom:28px;border-left:1px solid var(--line)}
.lineage li,.lineage li:nth-child(n),.lineage li.us{background:var(--bg);border:0;border-radius:0;padding:14px 20px;margin:0 auto 34px;max-width:440px;position:relative}
.lineage li:not(:last-child)::after,.lineage li:not(:last-child)::before{display:none}
.lineage li.us b{color:var(--accent)}
.lineage li.us{margin-bottom:0}
@media (max-width:900px){
  .banner.photo{min-height:440px}
  .banner.photo .wrap{padding-top:160px;padding-bottom:40px}
}
`;
rep('\n</style>\n</head>', css + '\n</style>\n</head>');
fs.writeFileSync(f, s);
fs.appendFileSync(path.join(__dirname, 'v3-theme.css'), css);
console.log('ok');
