// About page: plain text header, no photo
const fs=require('fs'),path=require('path');
const f=path.join(__dirname,'src.html');
let s=fs.readFileSync(f,'utf8');
const a=s.indexOf('<div class="banner duo">'),e=s.indexOf('</div></div></div>',a);
if(a<0||e<0||e-a>1200)throw new Error('duo not found');
let seg=s.slice(a,e).replace(/<div class="banner duo"><div class="wrap"><img [^>]*><div class="duo-t">/,'<div class="banner"><div class="wrap">');
s=s.slice(0,a)+seg+'</div></div>'+s.slice(e+18);
const clean=t=>t.replace(/\/\* About header: text left[\s\S]*?\.duo-t\{padding:32px 20px 40px\}\r?\n\}\r?\n/,'').replace(/^\.banner\.duo h1[^\n]*\r?\n/gm,'');
s=clean(s);if(/duo/.test(s))throw new Error('duo left');
fs.writeFileSync(f,s);const c=path.join(__dirname,'v3-theme.css');fs.writeFileSync(c,clean(fs.readFileSync(c,'utf8')));
