// Blog page: photo header
const fs = require('fs');
const path = require('path');
const f = path.join(__dirname, 'src.html');
let s = fs.readFileSync(f, 'utf8');
const i = s.indexOf('data-page="/blog"');
const tag = '<div class="banner"><div class="wrap">';
const j = s.indexOf(tag, i);
if (i < 0 || j < 0 || j - i > 400) throw new Error('blog banner not found');
s = s.slice(0, j) + '<div class="banner photo"><img src="assets/forward-props.jpg" alt="Ting Ting in a seated forward bend with a strap and block" style="object-position:50% 35%"><div class="wrap">' + s.slice(j + tag.length);
const css = `
.banner.photo .quote p{color:#fff}
.banner.photo .quote footer{color:rgba(255,255,255,.8)}
`;
s = s.replace('\n</style>\n</head>', css + '\n</style>\n</head>');
fs.writeFileSync(f, s);
fs.appendFileSync(path.join(__dirname, 'v3-theme.css'), css);
console.log('ok');
