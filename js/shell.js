/* Render loop, global event handlers and start-up. */
/* ===== shell ===== */
function render(){introRender();document.documentElement.lang=lang;$('#sub').textContent=t('sub');
 if(role==='parent'&&(view==='judge'||view==='dash'))view='reg';if(role==='judge'&&(view==='reg'||view==='my'||view==='ideas'))view='judge';
 const N=role==='judge'?NAVJ:NAVP,on=x=>x[0]==='judge'?(view==='judge'&&jd.view==='enter'):x[0]==='stand'?(view==='judge'&&jd.view==='stand'):view===x[0],lab=x=>t(x[2]||x[0]);
 const badge=role?`<span class="pill m" style="margin:0 2px">${role==='judge'?'⚖️ '+esc(jd.name):'👨‍👧 '+esc((lk||'').split('@')[0])}</span><button class="lang" data-act="logout">↩ ${t('a_out')}</button>`:'';
 $('#nav').innerHTML=(role?N.map(x=>`<button class="tab" data-act="goto" data-v="${x[0]}" aria-pressed="${on(x)}"><i>${x[1]}</i>${lab(x)}</button>`).join(''):'')+(role!=='judge'?`<button class="tab ask" data-act="chat"><i>💬</i>${t('ask')}</button><button class="lang" data-act="store">🔒 ${t('priv')}</button>`:'')+badge+'<button class="lang" data-act="theme" aria-label="Toggle theme">'+(isDark()?'☀️':'🌙')+'</button>'+(innerWidth>=760?'<button class="lang" data-act="app" aria-label="Toggle app view">'+(app?'🖥️':'📱')+'</button>':'')+flags();
 $('#app').innerHTML=!role?authView():view==='reg'?wizard():view==='my'?mine():view==='ideas'?ideasView():view==='map'?mapView():view==='judge'?judgeView():dash();document.body.classList.toggle('m',app);document.body.classList.toggle('fr',app&&innerWidth>=760);
 $('#bn').innerHTML=role?N.map(x=>`<button data-act="goto" data-v="${x[0]}" aria-pressed="${on(x)}"><i>${x[1]}</i>${lab(x)}</button>`).join('')+(role==='parent'?`<button class="mascot-tab" data-act="chat"><i>💬</i>${t('ask')}</button>`:'')+`<button data-act="logout"><i>↩</i>${t('a_out')}</button>`:''}
document.addEventListener('input',e=>{const el=e.target,d=el.dataset;if(el.id==='qs'){q=el.value;const p=el.selectionStart;render();const n=$('#qs');n.focus();n.setSelectionRange(p,p);return}
 if(d.idea){idr[d.idea]=el.value;return}if(d.c)draft.kids[+d.i].c[d.c]=el.checked;else if(d.f){(d.i!==undefined?draft.kids[+d.i]:draft)[d.f]=el.value;if(d.f==='gm'&&fe.gm&&!emailErr(el.value)){fe.gm='';$('#e_gm').textContent='';el.setAttribute('aria-invalid','false')}}});
document.addEventListener('focusout',e=>{const el=e.target;if(el.dataset&&el.dataset.f==='gm'&&el.value.trim()){fe.gm=emailErr(el.value);const m=$('#e_gm');if(m)m.textContent=fe.gm;el.setAttribute('aria-invalid',!!fe.gm)}});
document.addEventListener('change',e=>{const el=e.target,i=el.dataset&&el.dataset.up;if(i===undefined||!el.files[0])return;const f=el.files[0];if(f.size>8e6||!f.type.startsWith('image/')){alert('Please choose an image under 8 MB.');return}
 const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{const c=document.createElement('canvas'),s=160;c.width=c.height=s;const m=Math.min(im.width,im.height);c.getContext('2d').drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,s,s);draft.kids[+i].av=c.toDataURL('image/jpeg',.75);URL.revokeObjectURL(u);render()};im.onerror=()=>alert('Could not read that image.');im.src=u});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.act==='pin')e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#map')||e.target.closest('.zoom'))return;drag={x:e.clientX,y:e.clientY};dragMoved=false});
document.addEventListener('pointermove',e=>{if(!drag)return;const s=$('#msvg');if(!s)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y,k=(600/mp.z)/s.clientWidth;if(Math.abs(dx)+Math.abs(dy)>3)dragMoved=true;if(mp.z>1&&dragMoved){mp.cx-=dx*k;mp.cy-=dy*k;s.setAttribute('viewBox',vb())}drag.x=e.clientX;drag.y=e.clientY});
document.addEventListener('pointerup',()=>{drag=null;setTimeout(()=>{dragMoved=false},0)});
document.addEventListener('keydown',e=>{if(e.target.id==='ci'&&e.key==='Enter')ask(e.target.value)});
document.addEventListener('change',e=>{const el=e.target;if(el.dataset&&el.dataset.score!==undefined){let n=Math.round(Number(el.value));if(!isFinite(n))n=0;n=Math.max(0,Math.min(999,n));const k=jkey();sc[k]=sc[k]||{};sc[k][el.dataset.score]=n;jd.err='';render()}});
document.addEventListener('input',e=>{if(e.target.dataset&&e.target.dataset.jname!==undefined)jd.name=e.target.value.slice(0,24)});
document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const id=e.target.id;if(id==='ae')psend();if(id==='ac')pverify();if(id==='an'||id==='ap')jlogin()});
document.addEventListener('input',e=>{const el=e.target;if(el.id==='ae')auth.email=el.value;if(el.id==='an')auth.name=el.value});
document.addEventListener('mouseover',tip);document.addEventListener('click',e=>{tip(e);const b=e.target.closest('[data-act]');if(!b)return;const d=b.dataset,a=d.act;
 if(a==='goto'){view=d.v;if(d.v==='stand'){view='judge';jd.view='stand';jd.proj=false}else if(d.v==='judge'){jd.view='enter';jd.proj=false}if(view==='reg'&&step===4){step=1;draft={gn:'',gm:role==='parent'?lk:'',kids:[newKid()]}}err='';idone='';ierr='';render()}
 if(a==='lang'){lang=d.l;render();chatRender()}if(a==='theme')toggleTheme();if(a==='chat'){chatOpen=!chatOpen;if(chatOpen&&!sess.length)say('Hi, I’m Joker! 🃏 I know all about the TGM pilot. Ask me about the schedule, games, photos or your child’s data!');chatRender()}if(a==='send')ask($('#ci').value);if(a==='qr')ask(d.q);
if(a==='enter')enterGame();
if(a==='role'){auth={r:d.r,step:d.r==='parent'?'email':'judge',email:'',name:'',err:'',tries:auth.tries,until:auth.until};render()}if(a==='arole'){auth={r:'',step:'pick',email:'',name:'',err:'',tries:auth.tries,until:auth.until};render()}
if(a==='psend')psend();if(a==='pverify')pverify();if(a==='pemail'){auth.step='email';auth.err='';render()}if(a==='jlogin')jlogin();if(a==='logout')logout();
if(a==='jg'){jd.g=+d.n;jd.sg=+d.n;jd.err='';jd.edit='';render()}if(a==='jr'){jd.r=+d.n;jd.err='';jd.edit='';render()}if(a==='jt'){jd.t=d.t;jd.err='';jd.edit='';render()}
if(a==='jv'){jd.view=d.v;jd.proj=false;render()}if(a==='jsg'){jd.sg=+d.n;render()}if(a==='jpg'){jd.pg=+d.n;render()}if(a==='jproj'){jd.proj=!jd.proj;render()}
if(a==='sc'){const k=jkey();sc[k]=sc[k]||{};sc[k][d.id]=Math.max(0,Math.min(999,curVal(d.id)+(+d.d)));jd.err='';render()}
if(a==='jsubmit')jsubmit();if(a==='jconfirm')jconfirm();if(a==='jundo')jundo();if(a==='jedit'){jd.edit=jkey();render()}
if(a==='jstart'){if(!db.kids.length)demo();db.kids.forEach(k=>{if(k.status==='reg'&&!k.erased)k.ci=true});log('CHECK-IN ALL (demo)','\u2014');save();render()}
if(a==='pin'&&!dragMoved){const e=evs().find(x=>x.id===d.id);mp.sel=d.id;if(mp.z>1){mp.cx=e.x;mp.cy=e.y-20}render()}
if(a==='mt'){mp.t=d.k;render()}
if(a==='mz'){mp.z=d.d==='0'?1:Math.min(3,Math.max(1,mp.z+ +d.d*.5));if(d.d==='0'||mp.z===1){mp.cx=300;mp.cy=190}render()}
if(a==='iage'){const x=idr.a.indexOf(+d.n);x<0?idr.a.push(+d.n):idr.a.splice(x,1);render()}
if(a==='idea'){const n=idr.n.trim(),w=idr.w.trim();ierr='';idone='';if(n.length<2||w.length<5)ierr=t('id_e1');else if(/@|\d{6,}/.test(n+w))ierr=t('id_e2');else if(!idr.a.length)ierr=t('id_e3');else{(db.ideas=db.ideas||[]).push({id:'I'+Date.now().toString(36),n,w,p:idr.p,a:idr.a.slice().sort(),v:[meId()],st:'new',ts:Date.now()});log('IDEA '+n,'—');save();idr={n:'',w:'',p:'2–6',a:[0,1,2]};idone=t('id_ok');confetti()}render()}
if(a==='vote'){const x=(db.ideas||[]).find(i=>i.id===d.id);if(x){const m=meId(),j=x.v.indexOf(m);j<0?x.v.push(m):x.v.splice(j,1);save();render()}}
if(a==='ist'){const S=['new','considering','planned','declined'],x=(db.ideas||[]).find(i=>i.id===d.id);if(x){x.st=S[(S.indexOf(x.st)+1)%4];log('IDEA '+x.st,x.id);save();render()}}if(a==='app'){app=!app;render()}if(a==='next')next();if(a==='back'){step--;err='';render()}
 if(a==='atab'){const k=draft.kids[+d.i];k.tab=d.t;if(d.t==='all'){if(typeof k.av==='string')k.av=8}else if(d.t!=='up'&&(typeof k.av==='string'||AV[k.av][3]!==d.t))k.av=AV.findIndex(x=>x[3]===d.t);render()}if(a==='pick'){draft.kids[+d.i].av=+d.a;render()}if(a==='addk'){draft.kids.push(newKid());render()}if(a==='rmk'){draft.kids.splice(+d.i,1);render()}
 if(a==='game'){const g=draft.kids[+d.i].games,x=g.indexOf(d.g);x<0?g.push(d.g):g.splice(x,1);render()}
 if(a==='store')dataModal();if(a==='close')$('#dlg').close();
 if(a==='lookup'){const v=$('#lm').value;lkerr=emailErr(v);lk=v.trim().toLowerCase();render()}if(a==='wd')wd(d.id,d.c);
 if(a==='f'){filt=+d.n;render()}if(a==='ci'){const k=db.kids.find(x=>x.id===d.id);k.ci=!k.ci;log(k.ci?'CHECK-IN':'UNDO CHECK-IN',k.id);save();render()}
 if(a==='csv')csv();if(a==='demo')demo();if(a==='reset'&&confirm('Reset?')){db={kids:[],log:[]};save();render()}});
function tip(e){const p=e.target.closest&&e.target.closest('.pt'),T=$('#tip');if(!T)return;if(!p){if(e.type==='click')T.style.display='none';return}T.textContent=p.dataset.t;T.style.cssText=`display:block;left:${p.dataset.x}%;top:${p.dataset.y}%`}
load();render();chatRender();
