// Put Ting Ting's new bio (tc as given, zh via OpenCC, en as given) and the lineage section into the About page.
const fs=require('fs'),O=require('opencc-js');
const toCN=O.Converter({from:'tw',to:'cn'});
const rd=f=>fs.readFileSync(f,'utf8').replace(/\s+$/,'');
const tc=rd('about-tc.html'),en=rd('about-en.html'),lineage=rd('lineage.html');
const zh=toCN(tc).replace(/「/g,'“').replace(/」/g,'”');
let h=fs.readFileSync('src.html','utf8');
if(h.includes('class="sec lineage-sec"'))throw 'already added';
const a=h.indexOf('      <p class="draft"><span class="zh">初稿：取自 Four Winds Yoga');
const b=h.indexOf('      <h2><span class="zh">什么是艾扬格瑜伽</span>');
if(a<0||b<a)throw 'bio markers';
h=h.slice(0,a)
  +'      <div class="tc lang-block">\n'+tc+'\n      </div>\n'
  +'      <div class="zh lang-block">\n'+zh+'\n      </div>\n'
  +'      <div class="en lang-block">\n'+en+'\n      </div>\n'
  +h.slice(b);
const t0=h.indexOf('<li><b>2006</b>'),t1=h.indexOf('<li class="now">',t0);
if(t0<0||t1<t0)throw 'timeline';
h=h.slice(0,t0)+[
 '<li><b>2004</b><span class="zh">开始练习阿斯坦加瑜伽（Ashtanga Yoga）</span><span class="en">Began Ashtanga Yoga</span></li>',
 '<li><b>2006</b><span class="zh">从台湾移居新西兰</span><span class="en">Moved from Taiwan to New Zealand</span></li>',
 '<li><b>2014</b><span class="zh">在 Vanessa Greenwood 老师的引领下开始练习艾扬格瑜伽</span><span class="en">Began Iyengar Yoga with Vanessa Greenwood</span></li>',
 '<li><b>2017</b><span class="zh">9 月起在 Four Winds Yoga 跟随 Suzi Carson 老师接受师资培训</span><span class="en">Teacher training with Suzi Carson at Four Winds Yoga, from September</span></li>',
 '<li><b>2023</b><span class="zh">在基督城取得艾扬格瑜伽 Level 1 师资认证</span><span class="en">Level 1 Iyengar Yoga teaching certification, Christchurch</span></li>',
].join('\n          ')+'\n          '+h.slice(t1);
const p=h.indexOf('<section class="page" data-page="/about"');
const c=h.indexOf('<!-- ============ CLASSES');
const end=h.lastIndexOf('</section>',c);          // closes the about page
h=h.slice(0,end)+lineage+'\n'+h.slice(end);
fs.writeFileSync('src.html',h);
console.log('ok',tc.length,zh.length,en.length);
