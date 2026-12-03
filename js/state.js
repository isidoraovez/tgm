/* App state, localStorage persistence, small helpers (age, groups, e-mail check). */
let app=innerWidth<760,lang='en',view='reg',step=1,err='',lk='',filt=-1,q='',mem=null,db={kids:[],log:[]};
const t=k=>(I18N[lang][k]??I18N.en[k]??k),$=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ORD=[8,0,9,1,10,2,11,3,12,4,13,5,14,6,15,7];
const newKid=()=>({name:'',dob:'',nick:'',av:8,tab:'all',gift:'stickers',games:[GAMES[0]],c:{part:false,photo:false,data:false}});
let draft={gn:'',gm:'',kids:[newKid()]};
const emailErr=v=>!v.trim()?t('e_req'):/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())?'':t('e_bad');let fe={},lkerr='';
const load=()=>{try{const r=localStorage.getItem('tgm2');if(r)db=JSON.parse(r)}catch(e){if(mem)db=mem}},save=()=>{mem=db;try{localStorage.setItem('tgm2',JSON.stringify(db))}catch(e){}},log=(a,id)=>db.log.unshift({ts:new Date().toLocaleString(),a,id});
const ageOn=d=>{const b=new Date(d),e=new Date(EVENT.date);let a=e.getFullYear()-b.getFullYear();if(e<new Date(e.getFullYear(),b.getMonth(),b.getDate()))a--;return a};
const gi=a=>GROUPS.findIndex(g=>a>=g.min&&a<=g.max),gl=a=>{const g=GROUPS[gi(a)];return g?g.min+'–'+g.max:'—'},gift=id=>{const g=GIFTS.find(x=>x.id===id);return g?g.e+' '+(g[lang]||g.en):'—'};
