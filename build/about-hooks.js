// About: who she is before her credentials, her own line first, and one verbatim sentence under each chapter title
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const T={tc:['瑜伽對我而言，早已超越了身體層面的鍛鍊','真正的成長不僅在於最終的成就，更在於面對困難時，依然願意堅持前行的心。','對我而言，音樂與瑜伽都是生活藝術的展現。','我相信，韌性是生命中不可或缺的力量。','自我探索的旅程，不需要從任何偉大的事情開始'],
zh:['瑜伽对我而言，早已超越了身体层面的锻炼','真正的成长不仅在于最终的成就，更在于面对困难时，依然愿意坚持前行的心。','对我而言，音乐与瑜伽都是生活艺术的展现。','我相信，韧性是生命中不可或缺的力量。','自我探索的旅程，不需要从任何伟大的事情开始'],
en:['yoga became something far more meaningful','The journey itself taught me that growth is not always measured by achievement, but by our willingness to continue.','Both music and yoga are, to me, expressions of the art of living.','I believe that resilience is an essential quality in life.','The journey towards self-discovery does not need to begin with anything extraordinary.']};
const order=['tc','zh','en'];let n=0;
s=s.replace(/<details class="chap"( open)?><summary>(<h2>[\s\S]*?<\/h2>)<\/summary>(<div class="chap-b">[\s\S]*?<\/div>)<\/details>/g,(m,o,h,b)=>{
  const l=order[Math.floor(n/5)],q=T[l][n%5];n++;
  if(!b.replace(/<[^>]+>/g,'').includes(q))throw new Error('not her words: '+q);
  return `<details class="chap"${o||''}><summary><div>${h}<p class="tease" aria-hidden="true">${q}</p></div></summary>${b}</details>`});
if(n!==15)throw new Error('n '+n);
const a='<p class="lede"><span class="zh">认证艾扬格瑜伽老师 · 中英双语教学</span><span class="en">Certified Iyengar Yoga Teacher · Mandarin and English</span></p>';
if(s.split(a).length!==2)throw new Error('lede');
s=s.replace(a,'<p class="lede"><span class="zh">打击乐演奏者<br>音乐教育工作者<br>认证艾扬格瑜伽老师</span><span class="en">Percussionist<br>Music educator<br>Certified Iyengar Yoga Teacher</span></p>');
const q=s.match(/  <section class="sec say-sec">.*<\/section>\n/)[0],t=s.match(/  <section class="tall-sec">[\s\S]*?<\/section>\n/)[0];
if(s.indexOf(t)>s.indexOf(q))throw new Error('order');
s=s.replace(q,'').replace(t,()=>q+t).replace('<section class="sec" style="padding-top:0"><div class="wrap about-grid">','<section class="sec"><div class="wrap about-grid">');
const css=`
.about-top .lede{line-height:1.8}
.tease{margin:8px 0 0;font-size:16px;line-height:1.7;color:var(--ink-3);max-width:none}
.chap[open] .tease{display:none}
.say-sec+.tall-sec{padding-top:0}
`;
s=s.replace('\n</style>\n</head>',()=>css+'\n</style>\n</head>');fs.writeFileSync(f,s);fs.appendFileSync(path.join(__dirname,'v3-theme.css'),css);console.log('15 teasers verbatim');
