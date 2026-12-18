// v3 polish for classes / blog / book pages. Run once: node v3-pages.js
const fs = require('fs');
let h = fs.readFileSync('src.html', 'utf8');
const rep = (a, b) => { if (!h.includes(a)) throw new Error('missing: ' + a.slice(0, 80)); h = h.replace(a, b); };

// Blog list: type-led row instead of a white card with the pie chart
rep(
  '<a class="post" href="#/blog/water"><div class="ph" style="background:#fff"><img src="assets/water-pie.jpg" alt="" loading="lazy" style="object-fit:contain;padding:14px"></div><div class="body">',
  '<a class="post post-row" href="#/blog/water"><div class="body">'
);
rep(
  '<span class="lang-tag"><span class="zh">中文 · English</span><span class="en">English · 中文</span></span></div></a>',
  '<span class="lang-tag"><span class="zh">中文 · English</span><span class="en">English · 中文</span></span></div><span class="read"><span class="zh">阅读全文</span><span class="en">Read</span> <span aria-hidden="true">→</span></span></a>'
);

// Venue: keep the two clearest photos (entrance, room)
const v0 = h.indexOf('<figure><img src="assets/venue-street.jpg"');
const v1 = h.indexOf('</figure>', h.indexOf('<figure><img src="assets/room-2.jpg"')) + '</figure>'.length;
if (v0 < 0 || v1 < v0) throw new Error('venue figures not found');
h = h.slice(0, v0) + h.slice(v1);

const css = `
/* v3 pages: blog list, article header, booking choices */
.posts:has(.post-row){display:block;border-top:1px solid var(--line)}
a.post.post-row{display:grid;grid-template-columns:1fr auto;align-items:end;gap:24px;background:none;border:0;border-bottom:1px solid var(--line);padding:34px 0;transform:none;box-shadow:none}
a.post.post-row:hover{transform:none;box-shadow:none}
.post-row .body{padding:0;gap:10px}
.post-row .meta{text-transform:uppercase;letter-spacing:.12em;font-size:12px;font-weight:500}
.post-row h3{font-size:clamp(28px,3vw,40px);font-weight:400;line-height:1.2;transition:color .25s}
.post-row:hover h3{color:var(--accent)}
.post-row .lang-tag{margin-top:6px}
.post-row .read{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--ink);white-space:nowrap;padding-bottom:4px}
.doc-title{color:var(--ink);font-weight:400}
.post-body .doc-sub{color:var(--ink-3);font-size:20px}
.doc-by{font-size:13px;letter-spacing:.04em}
.choice label{background:transparent}
.choice label:has(input:checked){background:rgba(164,86,47,.06)}
@media (max-width:620px){a.post.post-row{grid-template-columns:1fr;gap:14px;padding:26px 0}}`;
h = h.replace('\n</style>\n</head>', css + '\n</style>\n</head>');
fs.appendFileSync('v3-theme.css', css);
fs.writeFileSync('src.html', h);
console.log('ok');
