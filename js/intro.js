/* Entry screen: the hero gallery walk-through. */
/* ===== entry: hero gallery walk-through ===== */
let intro=true;
const GAL=[[3,'Swift Fox',7],[12,'Star Girl',10],[5,'Rocket',13],[9,'Pixel',8],[1,'Panda Pro',9],[14,'Comet',12],[7,'Ace',6],[10,'Sunny',11],[4,'Dragon',9],[13,'Zippy',8],[0,'Wise Owl',14],[11,'Luna',7],[6,'Turbo',10],[15,'Mochi',12],[2,'Blaze',11],[8,'Echo',13]];
function introHTML(){const N=GAL.length,step=360/N;
 const ring=GAL.map((g,i)=>{const k={av:g[0],nick:g[1],age:g[2]};return `<div class="gi" style="--a:${(i*step).toFixed(2)}deg" aria-hidden="true"><div class="spot"></div>${pcard(k,168)}<div class="plac">${g[1]}<small>HERO · ${gl(g[2])}</small></div></div>`}).join('');
 return `<svg class="bg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="wl" x1="0" x2="1"><stop offset="0" stop-color="#F4F3EF"/><stop offset=".5" stop-color="#D9D8D3"/><stop offset="1" stop-color="#ECEBE6"/></linearGradient><radialGradient id="fp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="900" fill="#0A1B3A"/><path d="M0 20Q700 250 1600 -30L1600 560Q800 700 0 560Z" fill="url(#wl)"/><path d="M0 560Q800 700 1600 560L1600 900L0 900Z" fill="#10264A"/><ellipse cx="420" cy="720" rx="260" ry="26" fill="url(#fp)"/><ellipse cx="1000" cy="770" rx="300" ry="30" fill="url(#fp)"/><ellipse cx="1350" cy="700" rx="200" ry="22" fill="url(#fp)"/></svg>
 <div class="world"><div class="ringw"><div class="ring">${ring}</div></div></div><div class="vig"></div><div class="brand">TGM<i>♠♥</i></div><div class="ctl" id="i_ctl"></div>
 <div class="ttl"><div class="eb" id="i_e"></div><h1 class="big" id="i_t"></h1><button class="go" id="i_g" data-act="enter"></button></div>`}
function introRender(){const el=$('#intro');if(!el)return;const show=!role&&intro;el.style.display=show?'block':'none';document.body.style.overflow=show?'hidden':'';
 if(!show){el.innerHTML='';el.classList.remove('out');return}
 if(!el.firstChild)el.innerHTML=introHTML();
 $('#i_e').textContent=t('i_walk');$('#i_t').textContent=t('i_title');$('#i_g').textContent=t('i_enter')+' →';
 $('#i_ctl').innerHTML='<button class="lang" data-act="theme" aria-label="Toggle theme">'+(isDark()?'☀️':'🌙')+'</button>'+flags();
 if(!introFocus){introFocus=1;try{$('#i_g').focus()}catch(e){}}}
let introFocus=0;
function enterGame(){const el=$('#intro');const fin=()=>{intro=false;introFocus=0;render()};if(matchMedia('(prefers-reduced-motion:reduce)').matches||!el){fin();return}el.classList.add('out');setTimeout(fin,650)}
