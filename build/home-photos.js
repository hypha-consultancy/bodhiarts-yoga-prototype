// Home: more photos, used small, with line graphics (arched frames, numbering, big leaf outline).
const fs = require('fs');
let h = fs.readFileSync('src.html', 'utf8');
const leafPaths = '<path d="M50 112 C40 116 30 115 22 108 C11 99 7 86 9 73 C12 56 26 45 38 34 C45 27 49 17 50 5 C51 17 55 27 62 34 C74 45 88 56 91 73 C93 86 89 99 78 108 C70 115 60 116 50 112 Z"/><path d="M50 18 L50 140 M38 140 L62 140"/><path d="M50 52 C42 56 34 62 28 70 M50 52 C58 56 66 62 72 70 M50 76 C42 80 33 86 26 94 M50 76 C58 80 67 86 74 94"/>';

const poses = [
  ['halfmoon.jpg', 'Ting Ting in half moon pose at the trestle', '50% 60%', '半月式', 'Half moon', '借助木马和瑜伽砖', 'with trestle and block'],
  ['trestle.jpg', 'Ting Ting stretching one leg on the trestle', '50% 50%', '抬腿伸展', 'Leg stretch', '借助木马', 'at the trestle'],
  ['bench.jpg', 'Ting Ting in a backbend over the bench', '55% 55%', '后弯', 'Backbend', '借助后弯凳', 'over the bench'],
  ['backbend.jpg', 'Ting Ting opening the chest over a block', '40% 60%', '打开胸腔', 'Chest opening', '借助瑜伽砖', 'over a block'],
];
const items = poses.map(([src, alt, pos, zh, en, pzh, pen], k) => `
        <li class="rv"><figure class="arch"><img src="assets/${src}" alt="${alt}" loading="lazy" style="object-position:${pos}"></figure><span class="pz-num">0${k + 1}</span><b><span class="zh">${zh}</span><span class="en">${en}</span></b><span class="pz-prop"><span class="zh">${pzh}</span><span class="en">${pen}</span></span></li>`).join('');

const section = `
  <section class="sec poses-sec" aria-labelledby="h-poses">
    <svg class="poses-leaf" viewBox="0 0 100 150" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${leafPaths}</svg>
    <div class="wrap">
      <div class="poses-head rv">
        <p class="kicker"><span class="zh">在练习室里</span><span class="en">In the studio</span></p>
        <h2 id="h-poses"><span class="zh">借助辅具，<br>每个体式都能做到位</span><span class="en">With props,<br>every pose is within reach</span></h2>
      </div>
      <ol class="poses">${items}
      </ol>
    </div>
  </section>
`;
const wide = '  <figure class="wide-photo">';
if (!h.includes(wide)) throw new Error('wide');
h = h.replace(wide, section + '\n' + wide);

// small round photo beside the group class heading
const clsHead = '<h2 id="h-cls">';
const ci = h.indexOf(clsHead); if (ci < 0) throw new Error('cls');
const mh = h.lastIndexOf('<div class="menu-head rv">', ci);
h = h.slice(0, mh) + '<div class="menu-head rv"><figure class="cls-thumb"><img src="assets/box.jpg" alt="Ting Ting smiling beside a wooden box in the studio" loading="lazy"></figure>' + h.slice(mh + '<div class="menu-head rv">'.length);

const css = `
/* Home: small photos with line graphics */
.poses-sec{position:relative;overflow:hidden}
.poses-leaf{position:absolute;right:-60px;top:20px;width:340px;height:510px;color:var(--accent);opacity:.12;pointer-events:none}
.poses-head{max-width:560px;margin-bottom:48px}
.kicker{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin:0 0 12px}
.poses-head h2{margin:0;font-weight:400}
.poses{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(4,1fr);gap:28px;position:relative}
.poses::before{content:"";position:absolute;left:0;right:0;top:42%;border-top:1px solid var(--line);z-index:0}
.poses li{position:relative;z-index:1;display:flex;flex-direction:column}
.poses li:nth-child(even){margin-top:72px}
.arch{margin:0 0 16px;aspect-ratio:3/4;border-radius:999px 999px 2px 2px;overflow:hidden;background:var(--bg-2);outline:1px solid var(--line);outline-offset:8px}
.arch img{width:100%;height:100%;object-fit:cover;display:block;filter:saturate(.82) sepia(.06) contrast(1.03)}
.pz-num{font-family:"Cormorant Garamond",serif;font-size:15px;color:var(--accent);letter-spacing:.08em;margin-top:6px}
.poses b{font-family:"Cormorant Garamond","Noto Serif TC","Noto Serif SC",serif;font-weight:500;font-size:22px;margin-top:2px}
.pz-prop{font-size:13.5px;color:var(--ink-3)}
.menu-head{position:relative;padding-right:180px}
.cls-thumb{position:absolute;right:0;top:-8px;margin:0;width:150px;aspect-ratio:1;border-radius:50%;overflow:hidden;outline:1px solid var(--accent);outline-offset:6px}
.cls-thumb img{width:100%;height:100%;object-fit:cover;object-position:45% 35%;filter:saturate(.82) sepia(.06)}
@media (max-width:900px){
  .poses{grid-template-columns:repeat(2,1fr);gap:22px 18px}
  .poses li:nth-child(even){margin-top:48px}
  .poses::before{display:none}
  .poses-leaf{width:220px;height:330px;right:-70px;top:0}
  .menu-head{padding-right:110px}
  .cls-thumb{width:92px;top:0}
}`;
h = h.replace('\n</style>\n</head>', css + '\n</style>\n</head>');
fs.appendFileSync('v3-theme.css', css);
fs.writeFileSync('src.html', h);
console.log('ok');
