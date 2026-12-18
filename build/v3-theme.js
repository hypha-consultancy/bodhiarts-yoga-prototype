// v3: new look after the reference sites (HUM, Sweat, Pure Yoga). Run once on src.html.
const fs=require('fs');
let h=fs.readFileSync('src.html','utf8');
if(h.includes('/* ===== v3 theme'))throw 'already applied';
const rep=(a,b)=>{if(!h.includes(a))throw 'missing: '+a.slice(0,80);h=h.split(a).join(b)};

// fonts
rep('family=Nunito:wght@400;500;600;700;800&family=Huninn&family=Noto+Sans+SC:wght@400;500;700&display=swap',
    'family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@400;500;600&family=Noto+Serif+TC:wght@400;500&family=Noto+Serif+SC:wght@400;500&family=Noto+Sans+TC:wght@400;500&family=Noto+Sans+SC:wght@400;500&display=swap');
rep('<link rel="icon" type="image/png" href="assets/logo.png">','<link rel="icon" type="image/svg+xml" href="assets/mark.svg">');

// logo: leaf mark + wordmark (option A)
const mark=(cls,w,h2)=>`<svg class="${cls}" width="${w}" height="${h2}" viewBox="0 0 100 150" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M50 112 C40 116 30 115 22 108 C11 99 7 86 9 73 C12 56 26 45 38 34 C45 27 49 17 50 5 C51 17 55 27 62 34 C74 45 88 56 91 73 C93 86 89 99 78 108 C70 115 60 116 50 112 Z"/><path d="M50 18 L50 140 M38 140 L62 140"/><path d="M50 52 C42 56 34 62 28 70 M50 52 C58 56 66 62 72 70 M50 76 C42 80 33 86 26 94 M50 76 C58 80 67 86 74 94"/></svg>`;
rep('<img class="leaf" src="assets/logo.png" alt="BodhiArts Yoga" width="99" height="66">\n      <span class="brand-txt"><span class="brand-zh"><span class="zh">菩提艺术瑜珈</span></span></span>',
    mark('leaf',26,39)+'\n      <span class="brand-txt"><span class="brand-en">BodhiArts</span><span class="brand-zh"><span class="zh">菩提艺术瑜珈</span><span class="en">Iyengar Yoga</span></span></span>');
rep('<img class="foot-logo" src="assets/logo.png" alt="BodhiArts Yoga" width="240" height="160" loading="lazy">',
    '<span class="foot-brand">'+mark('foot-mark',40,60)+'<span><span class="fb-en">BodhiArts</span><span class="fb-sub">Iyengar Yoga</span><span class="fb-zh">菩提藝術瑜珈</span></span></span>');
rep('<img class="st-logo" src="assets/logo.png" alt="" width="360" height="240" loading="lazy">',mark('st-mark',34,51));

// fewer photos
rep('<figure class="media land rv" style="margin:0"><img src="assets/props.jpg" alt="" loading="lazy"></figure>\n      <div class="rv">\n        <h2 id="h-iy">',
    '<div class="rv">\n        <h2 id="h-iy">');
rep('<span class="en">Developed by B.K.S. Iyengar in India, it is one of the most widely practised methods in the world.</span></p>\n        <ul class="principles">',
    '<span class="en">Developed by B.K.S. Iyengar in India, it is one of the most widely practised methods in the world.</span></p>\n      </div>\n      <div class="rv">\n        <ul class="principles">');
rep('<div class="wrap split">\n      <div class="rv">\n        <h2 id="h-iy">','<div class="wrap split text-split">\n      <div class="rv">\n        <h2 id="h-iy">');
rep('\n      <figure class="media port rv" style="margin:0"><img src="assets/ropes-wall.jpg" alt="" loading="lazy"></figure>','');
rep('<div class="wrap split">\n      <div class="rv">\n        <h2 id="h-first">','<div class="wrap first-one">\n      <div class="rv">\n        <h2 id="h-first">');
for(const f of ['backbend.jpg" alt="" style="object-position:50% 55%"','box.jpg" alt="" style="object-position:50% 45%"','bench.jpg" alt="" style="object-position:50% 45%"','forward.jpg" alt="" style="object-position:50% 50%"'])
  rep('<div class="banner"><img src="assets/'+f+'><div class="wrap">','<div class="banner"><div class="wrap">');

// prototype labels
rep('<b>原型第二版</b> · 2026-11-18 · 已按启动会议修改；照片来自老师相册，网站尚未上线','<b>原型第三版</b> · 2026-12-19 · 新的视觉方向与 logo，修改中；网站尚未上线');
rep('<b>Prototype v2</b> · 2026-11-18 · Updated after the kickoff meeting. Photos from Ting Ting. Not live yet.','<b>Prototype v3</b> · 2026-12-19 · New look and logo, work in progress. Not live yet.');
rep('原型第二版 · 2026-11-18 · 网址','原型第三版 · 2026-12-19 · 网址');
rep('Prototype v2 · 2026-11-18 · Domain','Prototype v3 · 2026-12-19 · Domain');

// theme CSS, appended so the old rules stay as the base
const css=fs.readFileSync('v3-theme.css','utf8');
rep('\n</style>\n</head>','\n'+css+'\n</style>\n</head>');
fs.writeFileSync('src.html',h);
console.log('ok');
