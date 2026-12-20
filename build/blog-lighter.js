const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{if(s.split(a).length!==2)throw new Error('not unique: '+a);s=s.replace(a,()=>b);};
rep('<div class="banner photo"><img src="assets/cam-blog.jpg"','<div class="banner photo light"><img src="assets/cam-blog.jpg?v=2"');
const css=`
/* Lighter photo header: shade only behind the title */
.banner.photo.light::after{background:radial-gradient(ellipse 62% 95% at 12% 100%,rgba(52,40,31,.74) 0%,rgba(52,40,31,.5) 45%,rgba(52,40,31,0) 100%)}
@media (max-width:900px){.banner.photo.light::after{background:linear-gradient(180deg,rgba(52,40,31,0) 25%,rgba(52,40,31,.62) 68%,rgba(52,40,31,.7) 100%)}}
`;
rep('\n</style>\n</head>',css+'\n</style>\n</head>');fs.writeFileSync(f,s);fs.appendFileSync(path.join(__dirname,'v3-theme.css'),css);
