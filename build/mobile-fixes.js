// Equal hero buttons, menu closes on scroll, header sits below the notice bar at any text size, "Book" -> "Book a class"
const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{if(s.split(a).length!==2)throw new Error('not unique: '+a.slice(0,90));s=s.replace(a,()=>b);};
rep('<span class="zh">预约团体课</span><span class="en">Book</span>','<span class="zh">预约团体课</span><span class="en">Book group class</span>');
rep('<span class="zh">预约私教课</span><span class="en">Book</span>','<span class="zh">预约私教课</span><span class="en">Book private class</span>');
const n=s.split('<span class="en">Book</span>').length-1;s=s.split('<span class="en">Book</span>').join('<span class="en">Book a class</span>');console.log('Book labels',n+2);
rep('t.classList.add("solid");t.classList.toggle("scrolled",scrollY>40)}','t.classList.add("solid");t.classList.toggle("scrolled",scrollY>40);var pr=document.querySelector(".proto");t.style.top=Math.max(0,(pr?pr.offsetHeight:0)-Math.max(0,scrollY))+"px";if(t.classList.contains("open")&&Math.abs(scrollY-menuY)>24)closeMenu()}\n  var menuY=0;\n  function closeMenu(){document.querySelector(".top").classList.remove("open");document.querySelector(".menu-btn").setAttribute("aria-expanded","false")}\n  window.addEventListener("resize",solid);\n  document.addEventListener("click",function(e){if(!e.target.closest(".top"))closeMenu()});');
rep('var o=t.classList.toggle("open");','var o=t.classList.toggle("open");menuY=scrollY;');
const css=`
/* Equal-width hero buttons */
.hero-acts,.close-acts{display:grid;grid-template-columns:1fr 1fr;width:max-content;max-width:100%}
.hero-acts .btn,.close-acts .btn{white-space:nowrap;justify-content:center}
@media (max-width:900px){
  .hero-acts{margin:0 auto}
  .top.solid.open .nav a[aria-current="page"]{padding:14px 4px;font-size:15px}
}
@media (max-width:620px){
  .hero-acts,.close-acts{width:100%;gap:10px}
  .hero-acts .btn,.close-acts .btn{padding:0 6px;font-size:11.5px;letter-spacing:.06em}
  .hero-acts .btn svg{display:none}
}
@media (max-width:350px){.hero-acts,.close-acts{grid-template-columns:1fr}}
`;
rep('\n</style>\n</head>',css+'\n</style>\n</head>');fs.writeFileSync(f,s);fs.appendFileSync(path.join(__dirname,'v3-theme.css'),css);
