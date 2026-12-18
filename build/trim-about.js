// Shorten the About page (user asked: too much text) and label the teacher bios as "other teachers".
// Only removes whole paragraphs / trailing sentences; no rewording of Ting Ting's text.
const fs = require('fs');
let h = fs.readFileSync('src.html', 'utf8');
const s = h.indexOf('data-page="/about"'), e = h.indexOf('data-page="/classes"');
let a = h.slice(s, e);

const drop = [
  // Traditional
  '<p>然而，隨著練習的深入', '<h2>我的老師與傳承</h2>', '<p>2017年9月，我開始跟隨', '<p>資深艾揚格瑜伽老師Peter',
  '<p>瑜伽亦是如此。', '<p>當技巧透過練習', '<p>透過瑜伽體式的練習，我們學習', '<p>我相信，韌性是', '<p>當我們的內在擁有平靜',
  '<p>BodhiArts Yoga的創立', '<p>覺醒與覺悟，是一門', '<p>我期盼瑜伽能成為',
  // Simplified
  '<p>然而，随着练习的深入', '<h2>我的老师与传承</h2>', '<p>2017年9月，我开始跟随', '<p>资深艾扬格瑜伽老师Peter',
  '<p>瑜伽亦是如此。', '<p>当技巧透过练习', '<p>透过瑜伽体式的练习，我们学习', '<p>我相信，韧性是', '<p>当我们的内在拥有平静',
  '<p>BodhiArts Yoga的创立', '<p>觉醒与觉悟，是一门', '<p>我期盼瑜伽能成为',
  // English
  '<h2>My Teachers and Lineage</h2>', '<p>In September 2017', '<p>My learning has also been',
  '<p>I believe that the practice of āsana', '<p>I believe that resilience', '<p>When we cultivate peace',
  '<p>BodhiArts Yoga was born', '<p>My vision is for yoga',
  // Teacher bios
  '<p><span class="zh">她于 1988', '<p><span class="zh">凭借对艾扬格传统',
  '<p><span class="zh">她于 1993', '<p><span class="zh">Vanessa 拥有三十多年', '<p><span class="zh">她注重精准',
];
for (const d of drop) {
  const lines = a.split('\n');
  const i = lines.findIndex(l => l.trim().startsWith(d));
  if (i < 0) throw new Error('not found: ' + d);
  lines.splice(i, 1);
  a = lines.join('\n');
}
// "瑜伽亦是如此。" appears in both tc and zh blocks with identical text: the loop above removed one each time it was listed.

// Peter: keep the opening sentences only
const cut = (from, to) => {
  const i = a.indexOf(from); if (i < 0) throw new Error('peter: ' + from);
  const j = a.indexOf(to, i); if (j < 0) throw new Error('peter end: ' + to);
  a = a.slice(0, i + from.length) + a.slice(j);
};
cut('在他的教学生涯中，Peter 对艾扬格瑜伽和师资教育在澳大利亚、新西兰以及国际上的发展做出了重要贡献。', '</span><span class="en">Peter Thomson');
cut('Peter has made significant contributions to the development of Iyengar Yoga and teacher education in Australia, New Zealand and internationally.', '</span></p>');

// Label the bios
const head = '<div class="tb-head"><p class="tb-kicker"><span class="zh">其他老师</span><span class="en">Other teachers</span></p><h2><span class="zh">Ting&nbsp;Ting 跟随学习的老师</span><span class="en">The teachers Ting&nbsp;Ting learned from</span></h2></div>\n    <div class="teacher-bios">';
if (!a.includes('<div class="teacher-bios">')) throw new Error('bios');
a = a.replace('<div class="teacher-bios">', head);

h = h.slice(0, s) + a + h.slice(e);
const css = `
/* About: label for the other teachers' bios */
.tb-head{margin:72px 0 28px;padding-top:40px;border-top:1px solid var(--line)}
.tb-kicker{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin:0 0 10px}
.tb-head h2{margin:0;font-weight:400}`;
h = h.replace('\n</style>\n</head>', css + '\n</style>\n</head>');
fs.appendFileSync('v3-theme.css', css);
fs.writeFileSync('src.html', h);
console.log('ok');
