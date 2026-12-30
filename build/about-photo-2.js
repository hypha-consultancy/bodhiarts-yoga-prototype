// About header: title clear of the face (two lines on desktop, under the photo on phones)
const fs=require('fs'),path=require('path');
const old=/\n\.about-top>img\{[\s\S]*?object-position:56% 50%\}\}\n/;
const css=`
.about-top>img{object-position:50% 30%}
.about-top h1 br{display:block}
@media (min-width:901px){.banner.photo.about-top h1,:root[lang="zh-Hant"] .banner.photo.about-top h1{font-size:clamp(34px,4vw,64px);line-height:1.25}.about-top .lede{max-width:27vw}}
@media (max-width:900px){
  .banner.photo.about-top{min-height:0}
  .banner.photo.about-top>img{height:min(78vw,520px);bottom:auto;object-position:50% 40%}
  .banner.photo.about-top::after{display:none}
  .banner.photo.about-top .wrap{padding-top:calc(min(78vw,520px) + 32px)}
}
`;
for(const n of ['src.html','v3-theme.css']){const p=path.join(__dirname,n);let t=fs.readFileSync(p,'utf8');if(!old.test(t))throw new Error(n);t=t.replace(old,()=>css);
 if(n==='src.html'){const a='<h1><span class="zh">关于 Ting&nbsp;Ting 老师</span><span class="en">About Ting Ting</span></h1>';if(t.split(a).length!==2)throw new Error('h1');t=t.replace(a,'<h1><span class="zh">关于<br>Ting&nbsp;Ting 老师</span><span class="en">About<br>Ting&nbsp;Ting</span></h1>');}
 fs.writeFileSync(p,t);}
