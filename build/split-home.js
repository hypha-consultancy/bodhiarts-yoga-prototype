// Home page was too long: move "Iyengar" content to its own page, "first class" to the classes page,
// drop the home FAQ copy (full FAQ stays on the classes page). Add 艾扬格瑜伽 to the nav and footer.
const fs = require('fs');
let h = fs.readFileSync('src.html', 'utf8');
const take = (start) => {
  const i = h.indexOf(start); if (i < 0) throw new Error('missing ' + start);
  const j = h.indexOf('\n  </section>', i) + '\n  </section>'.length;
  const out = h.slice(i, j); h = h.slice(0, i) + h.slice(j).replace(/^\n+/, '\n'); return out;
};
const iy = take('  <section class="sec" aria-labelledby="h-iy">');
const first = take('  <section class="sec" id="first"');
take('  <section class="sec" style="padding-top:0" aria-labelledby="h-faq1">');

// "What is Iyengar" heading + two paragraphs from the About page
const w0 = h.indexOf('      <h2><span class="zh">什么是艾扬格瑜伽');
if (w0 < 0) throw new Error('what-is');
let w1 = w0; for (let k = 0; k < 3; k++) w1 = h.indexOf('\n', w1 + 1);
const what = h.slice(w0, w1).trim(); h = h.slice(0, w0) + h.slice(w1 + 1);

const page = `<!-- ============ IYENGAR ============ -->
<section class="page" data-page="/iyengar" data-title-zh="艾扬格瑜伽 · 菩提艺术瑜珈 BodhiArts" data-title-en="Iyengar yoga · BodhiArts Yoga">
  <div class="banner"><div class="wrap">
    <h1><span class="zh">艾扬格瑜伽</span><span class="en">Iyengar yoga</span></h1>
    <p class="lede"><span class="zh">精准、辅具、编排、停留，适合每一种身体。</span><span class="en">Precision, props, sequence and timing, for every body.</span></p>
  </div></div>
  <section class="sec"><div class="wrap"><div class="prose iy-what">
      ${what}
  </div></div></section>
${iy.replace('<section class="sec"', '<section class="sec" style="padding-top:0"')}
</section>

`;
h = h.replace('<!-- ============ ABOUT ============ -->', page + '<!-- ============ ABOUT ============ -->');

// first class -> classes page, just before the FAQ
const fq = '  <section class="sec" id="faq"';
if (!h.includes(fq)) throw new Error('faq');
h = h.replace(fq, first + '\n\n' + fq);

// nav + footer
const nav = '<a href="#/"><span class="zh">首页</span><span class="en">Home</span></a>';
if (!h.includes(nav)) throw new Error('nav');
h = h.replace(nav, nav + '\n      <a href="#/iyengar"><span class="zh">艾扬格瑜伽</span><span class="en">Iyengar yoga</span></a>');
const foot = '<li><a href="#/about"><span class="zh">关于老师</span><span class="en">About</span></a></li>';
if (!h.includes(foot)) throw new Error('foot');
h = h.replace(foot, '<li><a href="#/iyengar"><span class="zh">艾扬格瑜伽</span><span class="en">Iyengar yoga</span></a></li>' + foot);

const css = `
/* Iyengar page */
.iy-what{max-width:760px}
.iy-what h2{margin-top:0}`;
h = h.replace('\n</style>\n</head>', css + '\n</style>\n</head>');
fs.appendFileSync('v3-theme.css', css);
fs.writeFileSync('src.html', h);
console.log('ok');
