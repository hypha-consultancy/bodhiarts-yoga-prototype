// Add Chinese (Simplified; build makes Traditional) to the lineage section, which was English only.
const fs=require('fs');
let h=fs.readFileSync('src.html','utf8');
const s=h.indexOf('<section class="sec lineage-sec">'), e=h.indexOf('</section>',s);
if(s<0||e<0)throw 'lineage not found';
let sec=h.slice(s,e);
if(sec.includes('class="zh"'))throw 'already added';
const T=[
 ['Honouring Our Teachers and Lineage','致敬我们的老师与传承'],
 ['Founder of the Iyengar Yoga method','艾扬格瑜伽创始人'],
 ['Senior Iyengar Yoga teacher · Australia','资深艾扬格瑜伽老师 · 澳大利亚'],
 ['Continuing the tradition through practice and teaching','以练习与教学延续传承'],
 ['A simplified representation of selected teaching relationships.','此图仅简要呈现部分师承关系。'],
 // Peter
 ['Peter Thomson (PT) is a highly respected','Peter Thomson（PT）是来自澳大利亚、备受敬重的资深艾扬格瑜伽老师，在瑜伽练习、教学与师资培养方面拥有四十多年的经验。他于 1979 年开始练习瑜伽，1981 年起在印度浦那直接跟随 B.K.S. Iyengar 大师及艾扬格家族学习。在他的教学生涯中，Peter 对艾扬格瑜伽和师资教育在澳大利亚、新西兰以及国际上的发展做出了重要贡献。他的教学强调体式（āsana）中的次第、方法、结构完整性与感知智慧。凭借深思而善于探究的教学方式，Peter 鼓励练习者超越体式的外在完成，培养更深的自我觉知，并发展出对瑜伽的独立理解。他对艾扬格传统的投入，持续启发并引领着世界各地一代又一代的瑜伽练习者与老师。'],
 // Suzi
 ['Suzi Carson is a highly respected','Suzi Carson 是备受敬重的资深认证艾扬格瑜伽老师，也是新西兰奥克兰 Four Winds Yoga 的创办人与总监。'],
 ['She began practising Iyengar Yoga in 1988','她于 1988 年开始练习艾扬格瑜伽，1991 年开始教学，并于 1996 年创办了自己的瑜伽学校。她的瑜伽之路深受 B.K.S. Iyengar 大师教导的影响，也来自她多年来跟随澳大利亚资深艾扬格瑜伽老师 Peter Thomson 的持续学习。两人于 1995 年在印度浦那的拉玛玛尼艾扬格纪念瑜伽学院（RIMYI）初次相识。'],
 ['With over three decades of teaching experience, Suzi','Suzi 拥有三十多年的教学经验，作为师资培训师、导师、考官与评审，对艾扬格瑜伽在新西兰（Aotearoa）的发展做出了重要贡献。她的教学强调系统化的练习方法：打好扎实的基础，培养觉察力，并建立一种适合各年龄层、各种能力的人，可以持续一生的练习。'],
 ['Through her dedication to the Iyengar tradition, Suzi','凭借对艾扬格传统的投入，Suzi 持续培育并启发着一代又一代的瑜伽练习者与老师。'],
 // Vanessa
 ['Vanessa Greenwood is a highly experienced','Vanessa Greenwood 是经验丰富的 Level 3 认证艾扬格瑜伽老师，也是新西兰奥克兰 IYOGA 的负责人与总监。'],
 ['She began practising Iyengar Yoga in 1993','她于 1993 年开始练习艾扬格瑜伽，1999 年开始教学，并于 2005 年在 Suzi Carson 老师的指导下取得教师认证。自 2000 年起，Vanessa 持续跟随澳大利亚资深艾扬格瑜伽老师 Peter Thomson 进修，同时随 Stephanie Quirk 专修理疗瑜伽，并定期前往印度浦那的拉玛玛尼艾扬格纪念瑜伽学院（RIMYI）参加密集培训。'],
 ['With over three decades of personal practice, Vanessa','Vanessa 拥有三十多年的个人练习经验，专长于师资培养、理疗瑜伽、女性健康以及孕期与产后瑜伽。她在自然医学、营养学与按摩方面的背景，也让她的教学更具整体性。'],
 ['Through her emphasis on precision','她注重精准、正位、个人觉察以及瑜伽的修复面向，鼓励练习者在身体、心智与日常生活之间建立更深的连结。她持续通过课程、工作坊、师资培训以及国际瑜伽静修营分享所学。'],
 ['Vanessa holds a special place in my yoga journey','Vanessa 在我的瑜伽旅程中有着特别的意义：2014 年，正是她第一次带我认识艾扬格瑜伽。在她门下学习的五年里，她为我奠定了理解艾扬格方法的基础，也启发我去探索身体层面之外的瑜伽。我由衷感激她的指导、学识与影响，这些塑造了我个人的练习，也引领我一路走向成为认证艾扬格瑜伽老师。'],
];
for(const [en,zh] of T){
  // find the element whose text starts with `en`: >en...< ; wrap that text
  const i=sec.indexOf('>'+en); if(i<0)throw 'missing: '+en;
  const a=i+1, b=sec.indexOf('<',a);
  const txt=sec.slice(a,b);
  sec=sec.slice(0,a)+'<span class="zh">'+zh+'</span><span class="en">'+txt+'</span>'+sec.slice(b);
}
h=h.slice(0,s)+sec+h.slice(e);
fs.writeFileSync('src.html',h);
console.log('ok',T.length);
