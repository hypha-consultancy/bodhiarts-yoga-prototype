// Home teacher section: dark split layout like pureyoga.nz
const fs = require('fs');
const path = require('path');
const f = path.join(__dirname, 'src.html');
let s = fs.readFileSync(f, 'utf8');

const rep = (a, b) => { if (!s.includes(a)) throw new Error('missing: ' + a.slice(0, 60)); s = s.replace(a, b); };

rep('<section class="sec" aria-labelledby="h-teacher">\n    <div class="wrap split rev">',
    '<section class="sec teacher-sec" aria-labelledby="h-teacher">\n    <div class="wrap split">');
rep('<h2 id="h-teacher"><span class="zh">你的老师<br>Ting Ting</span><span class="en">Your teacher,<br>Ting Ting</span></h2>',
    '<p class="kicker"><span class="zh">你的老师</span><span class="en">Your teacher</span></p>\n        <h2 id="h-teacher">Ting Ting</h2>');
rep('<a class="link-arrow" href="#/about"><span class="zh">认识老师</span><span class="en">Meet Ting Ting</span><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a>',
    '<a class="btn-solid" href="#/about"><span class="zh">认识老师</span><span class="en">Meet Ting Ting</span></a>');

const css = `
/* teacher v2: dark split */
.teacher-sec{background:var(--ink);color:#EDE6DA}
.teacher-sec .split{grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:88px}
.teacher-sec .media{order:0}
.teacher-sec .media.port{aspect-ratio:4/5}
.teacher-sec .kicker{color:#C9A88F;border-top:1px solid rgba(237,230,218,.18);padding-top:22px;margin-bottom:22px}
.teacher-sec h2{color:#F3EEE5;font-family:"Cormorant Garamond",serif;font-weight:400;font-size:clamp(40px,4.6vw,60px);margin:0 0 20px}
.teacher-sec .lede{color:rgba(237,230,218,.86);margin-top:0!important}
.teacher-sec .facts{gap:0;margin:28px 0 30px}
.teacher-sec .facts li{color:rgba(237,230,218,.8);font-size:15.5px;padding:13px 0;border-bottom:1px solid rgba(237,230,218,.14)}
.teacher-sec .facts li:first-child{border-top:1px solid rgba(237,230,218,.14)}
.teacher-sec .facts svg{display:none}
.teacher-sec .cert{width:130px;margin:0 0 30px -10px;filter:invert(1);mix-blend-mode:screen;opacity:.75}
.btn-solid{display:inline-block;background:var(--accent);color:#F7F1E8;padding:14px 30px;font-size:14px;letter-spacing:.06em;text-decoration:none;transition:background .3s}
.btn-solid:hover{background:#8C4726}
@media (max-width:900px){
  .teacher-sec .split{grid-template-columns:1fr;gap:36px}
}
`;
rep('\n</style>\n</head>', css + '\n</style>\n</head>');
fs.writeFileSync(f, s);
fs.appendFileSync(path.join(__dirname, 'v3-theme.css'), css);
console.log('ok');
