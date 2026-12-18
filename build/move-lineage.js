// Move the lineage chart + other teachers' bios from the About page to their own page (#/lineage).
// Text is moved as-is; only a heading and links are added.
const fs = require('fs');
let h = fs.readFileSync('src.html', 'utf8');
const start = '  <section class="sec lineage-sec">';
const i = h.indexOf(start); if (i < 0) throw new Error('lineage');
const endMark = '\n  </div></section>';
const j = h.indexOf(endMark, i) + endMark.length;
let lin = h.slice(i, j);
h = h.slice(0, i) + h.slice(j).replace(/^\n+/, '\n');

// label the bios
const head = '<div class="tb-head"><h2><span class="zh">其他老师</span><span class="en">Other teachers</span></h2><p class="tb-sub"><span class="zh">Ting&nbsp;Ting 跟随学习的老师</span><span class="en">The teachers Ting&nbsp;Ting learned from</span></p></div>\n    <div class="teacher-bios">';
lin = lin.replace('<div class="teacher-bios">', head).replace('<section class="sec lineage-sec">', '<section class="sec lineage-sec" style="padding-top:56px">');

// link from the About page, after the timeline aside's section
const aboutEnd = h.indexOf('\n</section>', h.indexOf('data-page="/about"'));
const link = `
  <section class="sec" style="padding-top:0"><div class="wrap"><a class="link-arrow" href="#/lineage"><span class="zh">Ting Ting 的老师与师承</span><span class="en">Ting Ting's teachers and lineage</span><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a></div></section>`;
h = h.slice(0, aboutEnd) + link + h.slice(aboutEnd);

const page = `<!-- ============ LINEAGE ============ -->
<section class="page" data-page="/lineage" data-title-zh="老师与师承 · 菩提艺术瑜珈 BodhiArts" data-title-en="Teachers and lineage · BodhiArts Yoga">
  <div class="banner"><div class="wrap">
    <p class="small"><a class="link-arrow" href="#/about"><span class="zh">回到关于老师</span><span class="en">Back to About</span></a></p>
    <h1><span class="zh">老师与师承</span><span class="en">Teachers and lineage</span></h1>
  </div></div>
${lin}
</section>

`;
h = h.replace('<!-- ============ CLASSES ============ -->', page + '<!-- ============ CLASSES ============ -->');

const css = `
.tb-head{margin:72px 0 28px;padding-top:40px;border-top:1px solid var(--line)}
.tb-head h2{margin:0;font-weight:400}
.tb-sub{margin:10px 0 0;color:var(--ink-3)}`;
h = h.replace('\n</style>\n</head>', css + '\n</style>\n</head>');
fs.appendFileSync('v3-theme.css', css);
fs.writeFileSync('src.html', h);
console.log('ok');
