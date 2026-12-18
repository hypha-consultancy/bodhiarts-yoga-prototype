const fs=require('fs');let h=fs.readFileSync('src.html','utf8');
// drop the dim phone photos of the venue; address + map stay
const a=h.indexOf('<div class="venue">');const b=h.indexOf('</div>',a)+6;
if(a<0)throw 'venue missing';h=h.slice(0,a)+h.slice(b);
const css=`
/* article figures sit on the page colour, no white box */
.doc-fig{background:none;padding:0;margin:40px auto}
.doc-fig img{mix-blend-mode:multiply;width:100%;max-width:520px}
.doc-fig img[src*="sanjiao"]{max-width:440px}`;
h=h.replace('\n</style>\n</head>',css+'\n</style>\n</head>');
fs.appendFileSync('v3-theme.css',css);fs.writeFileSync('src.html',h);console.log('ok');
