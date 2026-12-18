// Remove the round photo from the home group-class heading
const fs=require('fs'),path=require('path');
const f=path.join(__dirname,'src.html');
let s=fs.readFileSync(f,'utf8');let n=0;
s=s.replace(/<figure class="cls-thumb">.*?<\/figure>/g,()=>{n++;return '';});
if(n!==1)throw new Error('thumb count '+n);
const clean=t=>t.replace(/^[ \t]*\.cls-thumb[^\n]*\r?\n/gm,'').replace(/^[ \t]*\.menu-head\{(position:relative;padding-right:180px|padding-right:110px)\}\r?\n/gm,'').replace(/^\/\* round photo: front-facing portrait \*\/\r?\n/gm,'');
fs.writeFileSync(f,clean(s));
const c=path.join(__dirname,'v3-theme.css');fs.writeFileSync(c,clean(fs.readFileSync(c,'utf8')));
