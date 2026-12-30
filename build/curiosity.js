// Curiosity pass: a question to answer on your feet, the teacher's story first, and a question leading on from every page
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{if(s.split(a).length!==2)throw new Error('not unique: '+a.slice(0,90));s=s.replace(a,()=>b);};
const t=(z,e)=>`<span class="zh">${z}</span><span class="en">${e}</span>`;
const ar='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
// 1 standing question
let i=s.indexOf('  <section class="sec" aria-label="Introduction">'),j=s.indexOf('</section>',i);if(i<0)throw new Error('intro');
s=s.slice(0,i)+`  <section class="sec stand-sec" aria-labelledby="h-stand">
    <div class="wrap stand rv">
      <p class="kicker">${t('现在，站起来试试','Stand up for a moment')}</p>
      <h2 id="h-stand">${t('你的重量，<br>落在脚跟，还是脚掌？','Is your weight in your heels,<br>or the balls of your feet?')}</h2>
      <div class="stand-acts" role="group" aria-labelledby="h-stand">
        <button type="button" data-a="1">${t('脚跟','Heels')}</button>
        <button type="button" data-a="1">${t('脚掌','Balls of the feet')}</button>
        <button type="button" data-a="2">${t('说不清','Not sure')}</button>
      </div>
      <div class="stand-re" aria-live="polite">
        <div data-r="1" hidden><p>${t('你刚刚做的，就是觉察。','What you just did is awareness.')}</p></div>
        <div data-r="2" hidden><p>${t('说不清也没关系，平时很少有人这样问你。','That is fine. It is not something we are often asked.')}</p></div>
        <div data-r="0" hidden><p class="sm">${t('艾扬格瑜伽就从这里开始：先看清自己怎么站，再学怎么站稳。','Iyengar yoga starts here: notice how you stand, then learn to stand well.')}</p><a class="link-arrow" href="#/iyengar">${t('接下来会学什么','See what comes next')}${ar}</a></div>
      </div>
    </div>
  `+s.slice(j);
// 2 teacher: story first, moved ahead of the timetable
rep(`<p class="kicker"><span class="zh">你的老师</span><span class="en">Your teacher</span></p>
        <h2 id="h-teacher">Ting Ting</h2>`,`<p class="kicker">${t('你的老师 · Ting Ting','Your teacher · Ting Ting')}</p>
        <h2 id="h-teacher" class="ask">${t('一位打击乐演奏者，<br>为什么走进瑜伽教室？','What brings a percussionist to a yoga mat?')}</h2>`);
const m=s.match(/        <p class="lede" style="margin-top:24px"><span class="zh">来自台湾[\s\S]*?<\/p>\n/);if(!m)throw new Error('lede');
s=s.replace(m[0],()=>`        <blockquote class="own"><p>${t('“最初吸引我练习瑜伽的，是它让我更深入地感受身体与神经系统之间的连结，帮助我在舞台演出时保持内心的平静，同时也舒缓了长期困扰我的荐髂关节疼痛。”','“I was initially drawn to yoga for its ability to deepen my awareness of the relationship between my body and nervous system, calm my mind during stage performances, and alleviate sacroiliac joint pain.”')}</p></blockquote>\n`);
rep('<a class="btn-solid" href="#/about"><span class="zh">认识老师</span><span class="en">Meet Ting Ting</span></a>',`<a class="btn-solid" href="#/about">${t('读她的故事','Read her story')}</a>`);
i=s.indexOf('  <section class="sec teacher-sec"');j=s.indexOf('</section>',i)+11;const teach=s.slice(i,j);
const rows=[['#/iyengar','为什么一堂瑜伽课，要用到砖、带子和椅子？','Why does a yoga class need blocks, belts and chairs?'],['#/about','她说自己的教学“或许有些严谨”，为什么？','She says her approach “may be firm at times”. Why?'],['#/lineage','她的老师，又是跟谁学的？','Who taught her teachers?'],['#/blog/water','为什么说，我们像一个个会行走的水袋？','Why are we like walking bags of water?']];
const more=`
  <section class="sec more-sec" aria-labelledby="h-more"><div class="wrap">
    <p class="kicker" id="h-more">${t('还想知道','Still curious')}</p>
    <ul class="asks">
${rows.map(r=>`      <li class="rv"><a href="${r[0]}"><span>${t(r[1],r[2])}</span>${ar}</a></li>`).join('\n')}
    </ul>
  </div></section>
`;
s=s.slice(0,i)+more.slice(1)+s.slice(j);
rep('  <section class="sec" style="background:var(--card)" aria-labelledby="h-cls">',teach+'\n  <section class="sec" style="background:var(--card)" aria-labelledby="h-cls">');
// 3 About: her own words before the long text; next questions
rep('  <section class="sec"><div class="wrap about-grid">',`  <section class="sec say-sec"><div class="wrap"><blockquote class="say rv"><p>${t('“我的教学或许有些严谨，但这份严谨源自于关怀，以及对每一位练习者成长潜能的信任。”','“While my approach may be firm at times, it is guided by care and a genuine belief in each individual’s potential for growth.”')}</p><footer>Ting Ting</footer></blockquote></div></section>
  <section class="sec" style="padding-top:0"><div class="wrap about-grid">`);
const next=(h,k,z,e)=>`  <section class="next"><a href="#${h}"><div class="wrap"><span class="kicker">${k}</span><span class="nq">${t(z,e)}</span>${ar}</div></a></section>\n`;
const K=t('接着看','Next');
const lk=s.match(/  <section class="sec" style="padding-top:0"><div class="wrap"><a class="link-arrow" href="#\/lineage">.*\n/);if(!lk)throw new Error('lk');
s=s.replace(lk[0],()=>next('/lineage',K,'她的老师，又是跟谁学的？','Who taught her teachers?'));
const add=(page,html)=>{const a=s.indexOf(`<section class="page" data-page="${page}"`);if(a<0)throw new Error(page);let b=s.indexOf('<section class="page"',a+10);const c=s.lastIndexOf('</section>',b);s=s.slice(0,c)+html+s.slice(c);};
add('/iyengar',next('/about',K,'谁来教你？一位打击乐演奏者。','Who will teach you? A percussionist.'));
add('/lineage',next('/classes',K,'想亲自站上垫子试一次？','Ready to step onto the mat yourself?'));
add('/blog/water',next('/iyengar',K,'艾扬格瑜伽，到底有什么不一样？','So what makes Iyengar yoga different?'));
const css=`
.stand-sec{text-align:center}
.stand{max-width:900px}
.stand h2{font-size:clamp(30px,4.4vw,58px);line-height:1.4;margin:0 auto 40px;max-width:none}
.stand-acts{display:flex;justify-content:center;flex-wrap:wrap;gap:14px}
.stand-acts button{font:inherit;font-size:16px;letter-spacing:.06em;color:var(--ink);background:none;border:1px solid var(--ink-3);border-radius:0;min-height:50px;min-width:132px;padding:10px 24px;cursor:pointer;transition:background .3s,color .3s,border-color .3s}
.stand-acts button:hover{border-color:var(--ink)}
.stand-acts button[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--bg)}
.stand-re{min-height:172px;padding-top:36px}
.stand-re p{font-family:var(--disp);font-size:clamp(20px,2vw,26px);line-height:1.7;max-width:none;margin:0 auto 8px;color:var(--ink)}
.stand-re p.sm{font-family:inherit;font-size:16.5px;color:var(--ink-2);margin-bottom:20px}
@media (prefers-reduced-motion:no-preference){.stand-re>div:not([hidden]){animation:st-in .7s both}.stand-re>[data-r="0"]{animation-delay:.35s!important}@keyframes st-in{from{opacity:0;transform:translateY(10px)}}}
.teacher-sec h2.ask{font-family:var(--disp);font-size:clamp(28px,3.3vw,46px);line-height:1.4;margin-bottom:26px}
.own{margin:0;padding:0;border:0}
.own p{font-size:17px;line-height:1.95;color:rgba(237,230,218,.86);margin:0;max-width:none}
.asks{list-style:none;margin:28px 0 0;padding:0;border-top:1px solid var(--ink)}
.asks a{display:flex;justify-content:space-between;align-items:center;gap:32px;padding:30px 4px;border-bottom:1px solid var(--line);color:var(--ink);text-decoration:none;font-family:var(--disp);font-size:clamp(20px,2.3vw,32px);line-height:1.5;transition:padding .45s,color .3s}
.asks svg,.next svg{flex:none;width:26px;height:26px;color:var(--accent);transition:transform .45s}
.asks a:hover{padding-left:20px;color:var(--accent)}
.asks a:hover svg,.next a:hover svg{transform:translateX(8px)}
.say{margin:0 auto;padding:0;border:0;max-width:900px;text-align:center}
.say p{font-family:var(--disp);font-size:clamp(23px,2.7vw,38px);line-height:1.75;color:var(--ink);max-width:none;margin:0 0 24px}
.say footer{font-size:13px;letter-spacing:.18em;color:var(--ink-3);background:none;padding:0;border:0}
.next a{display:block;background:var(--card);color:var(--ink);text-decoration:none;padding:64px 0}
.next .wrap{display:grid;grid-template-columns:1fr auto;align-items:center;gap:6px 32px}
.next .kicker{grid-column:1/-1}
.next .nq{font-family:var(--disp);font-size:clamp(23px,3vw,42px);line-height:1.45}
@media (max-width:620px){.stand-acts{gap:10px}.stand-acts button{min-width:0;flex:1 1 28%;padding:10px 8px;font-size:15px}.asks a{padding:22px 0;gap:18px}.next a{padding:44px 0}.stand-re{min-height:210px}}
`;
rep('\n</style>\n</head>',css+'\n</style>\n</head>');
const a='  window.addEventListener("hashchange",route);';
rep(a,a+`
  document.querySelectorAll(".stand-acts button").forEach(function(b,_,all){b.setAttribute("aria-pressed","false");b.addEventListener("click",function(){
    all.forEach(function(x){x.setAttribute("aria-pressed",String(x===b))});
    document.querySelectorAll(".stand-re [data-r]").forEach(function(d){var r=d.getAttribute("data-r");d.hidden=r!=="0"&&r!==b.getAttribute("data-a")});
  })});`);
fs.writeFileSync(f,s);const c=path.join(__dirname,'v3-theme.css');fs.writeFileSync(c,fs.readFileSync(c,'utf8')+css);
