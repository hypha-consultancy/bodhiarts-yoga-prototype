// Restyle the home "poses" section: clean square 3-up grid like the reference sites
const fs = require('fs');
const path = require('path');
const f = path.join(__dirname, 'src.html');
let s = fs.readFileSync(f, 'utf8');

// 1. Replace the section markup
const start = s.indexOf('<section class="sec poses-sec"');
const end = s.indexOf('</section>', start) + '</section>'.length;
if (start < 0) throw new Error('poses-sec not found');
const item = (img, alt, zh, en, pzh, pen) =>
  `        <li class="rv"><figure class="sq"><img src="assets/${img}" alt="${alt}" loading="lazy"></figure>` +
  `<b><span class="zh">${zh}</span><span class="en">${en}</span></b>` +
  `<span class="pz-prop"><span class="zh">${pzh}</span><span class="en">${pen}</span></span></li>`;
const html = `<section class="sec poses-sec" aria-labelledby="h-poses">
    <div class="wrap">
      <div class="poses-head rv">
        <p class="kicker"><span class="zh">在练习室里</span><span class="en">In the studio</span></p>
        <h2 id="h-poses"><span class="zh">借助辅具，每个体式都能做到位</span><span class="en">With props, every pose is within reach</span></h2>
      </div>
      <ol class="poses">
${item('pose-halfmoon.jpg', 'Ting Ting in half moon pose at the trestle', '半月式', 'Half moon', '借助木马和瑜伽砖', 'with trestle and block')}
${item('pose-bench.jpg', 'Ting Ting in a backbend over the bench', '后弯', 'Backbend', '借助后弯凳', 'over the bench')}
${item('pose-chest.jpg', 'Ting Ting opening the chest over a block', '打开胸腔', 'Chest opening', '借助瑜伽砖', 'over a block')}
      </ol>
    </div>
  </section>`;
s = s.slice(0, start) + html + s.slice(end);

// 2. Append CSS overrides
const css = `
/* poses v2: square 3-up grid */
.poses-head{max-width:none;text-align:center;margin:0 auto 56px}
.poses-head h2{font-size:clamp(28px,3.4vw,44px);line-height:1.2}
.poses{grid-template-columns:repeat(3,1fr);gap:20px}
.poses::before{display:none}
.poses li,.poses li:nth-child(even){margin-top:0}
.sq{margin:0 0 22px;aspect-ratio:1;overflow:hidden;background:var(--bg-2)}
.sq img{width:100%;height:100%;object-fit:cover;display:block;filter:saturate(.82) sepia(.06) contrast(1.03);transition:transform .8s ease}
.poses li:hover .sq img{transform:scale(1.03)}
.poses b{font-size:24px;padding:0 4px}
.poses .pz-prop{padding:0 4px;margin-top:4px}
@media (max-width:900px){
  .poses{grid-template-columns:1fr;gap:36px}
  .poses li:nth-child(even){margin-top:0}
  .poses-head{text-align:left;margin-bottom:32px}
}
`;
const marker = '\n</style>\n</head>';
if (!s.includes(marker)) throw new Error('style marker not found');
s = s.replace(marker, css + marker);
fs.writeFileSync(f, s);
fs.appendFileSync(path.join(__dirname, 'v3-theme.css'), css);
console.log('ok');
