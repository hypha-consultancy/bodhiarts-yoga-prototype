// Put Ting Ting's Traditional Chinese translation into the Water article.
// .tc = her text as given; .zh = OpenCC tw->cn of it; .en = the original English.
const fs=require('fs'),O=require('opencc-js');
const toCN=O.Converter({from:'tw',to:'cn'});
const tc=fs.readFileSync('article-water-tc.html','utf8').replace(/\s+$/,'');
const zh=toCN(tc).replace(/「/g,'“').replace(/」/g,'”');
let h=fs.readFileSync('src.html','utf8');
const a=h.indexOf('<!-- ============ BLOG POST: The Wonder of Water');
const b=h.indexOf('<!-- ============ BOOK');
let art=h.slice(a,b);
if(art.includes('class="tc lang-block"'))throw 'already added';
const s=art.indexOf('      <div class="doc-by">');
const e=art.indexOf('      <p class="small" style="margin-top:40px">');
if(s<0||e<s)throw 'markers';
const en=art.slice(s,e).replace(/\s+$/,'');
art=art.slice(0,s)
  +'      <div class="tc lang-block">\n'+tc+'\n      </div>\n'
  +'      <div class="zh lang-block">\n'+zh+'\n      </div>\n'
  +'      <div class="en lang-block">\n'+en+'\n      </div>\n'
  +art.slice(e);
art=art.replace('data-title-zh="The Wonder of Water · 菩提艺术瑜珈 BodhiArts"','data-title-zh="水的奥妙 · 菩提艺术瑜珈 BodhiArts"');
h=h.slice(0,a)+art+h.slice(b);
fs.writeFileSync('src.html',h);
fs.writeFileSync('article-water.html',art);
console.log('ok',tc.length,zh.length);
