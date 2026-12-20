const fs=require('fs'),path=require('path');const f=path.join(__dirname,'src.html');let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{if(s.split(a).length!==2)throw new Error('not unique: '+a);s=s.replace(a,()=>b);};
rep('self-realization through<br>understanding','self-realization through <br>understanding');
const css=`
@media (min-width:901px){.close-in{grid-template-columns:minmax(0,1fr) auto}.close-acts{flex:none;max-width:none}}
.nav a,.top .btn{white-space:nowrap}
@media (min-width:901px) and (max-width:1120px){
  .top-in{padding:0 20px;gap:14px}
  .nav{gap:0}
  .nav a,.nav a[aria-current="page"],.top.solid .nav a[aria-current="page"]{padding:8px 8px;font-size:12px;letter-spacing:.06em}
  .top .btn{padding:0 14px;letter-spacing:.06em}
  .hero-acts .btn{padding:0 14px;letter-spacing:.08em}
}
`;
rep('\n</style>\n</head>',css+'\n</style>\n</head>');fs.writeFileSync(f,s);fs.appendFileSync(path.join(__dirname,'v3-theme.css'),css);
