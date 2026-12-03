/* Judge desk: table seating, score entry, confirm/edit/undo, standings, projector view. */
/* ===== judges: score entry + standings ===== */
let jd={g:0,r:1,t:'',name:'Referee 1',view:'enter',sg:0,pg:-1,proj:false,edit:'',err:''},sc={};
const ROUNDS=5,jkey=()=>jd.g+'|'+jd.r+'|'+jd.t,subOf=k=>(db.scores||[]).find(x=>x.k===k);
const medal=r=>r===1?'🥇':r===2?'🥈':r===3?'🥉':'<span class="mu">'+r+'</span>';
function tableList(){const A=db.kids.filter(k=>k.status==='reg'&&k.ci&&!k.erased),out=[];
 GROUPS.forEach((g,n)=>{const ks=A.filter(k=>gi(k.age)===n).sort((a,b)=>a.id<b.id?-1:1);if(!ks.length)return;const tb=Math.ceil(ks.length/MAXT),b=Math.floor(ks.length/tb),x=ks.length%tb;let o=0;for(let j=0;j<tb;j++){const c=b+(j<x?1:0);out.push({id:n+'-'+j,label:g.min+'–'+g.max+' · T'+(j+1),kids:ks.slice(o,o+c)});o+=c}});return out}
const curVal=id=>{const k=jkey(),s=subOf(k);const d=sc[k];return (d&&d[id]!==undefined)?d[id]:(s&&s.e[id]!==undefined?s.e[id]:0)};
const rankOf=(list,v)=>1+list.filter(x=>x>v).length;
function totals(g){const m={};(db.scores||[]).filter(x=>x.g===g).forEach(x=>{for(const id in x.e){const k=db.kids.find(y=>y.id===id);if(!k||k.erased||k.status!=='reg')continue;const e=m[id]||(m[id]={k,p:0,r:0});e.p+=x.e[id];e.r++}});
 const L=Object.values(m).sort((a,b)=>b.p-a.p||a.r-b.r||(a.k.nick||'').localeCompare(b.k.nick||''));let rk=0,prev=null;L.forEach((x,n)=>{if(x.p!==prev){rk=n+1;prev=x.p}x.rk=rk});return L}
function standings(){const L=totals(jd.sg).filter(x=>jd.pg<0||gi(x.k.age)===jd.pg);
 const ctl=`<div class="chips" style="margin-bottom:8px">${GAMES.map((g,i)=>`<button class="chip" data-act="jsg" data-n="${i}" aria-pressed="${jd.sg===i}">${esc(g)}</button>`).join('')}</div><div class="chips" style="margin-bottom:12px"><button class="chip" data-act="jpg" data-n="-1" aria-pressed="${jd.pg<0}">${t('all')}</button>${GROUPS.map((g,i)=>`<button class="chip" data-act="jpg" data-n="${i}" aria-pressed="${jd.pg===i}">${g.min}–${g.max}</button>`).join('')}<button class="btn s" data-act="jproj" style="margin-left:auto">📺 ${t('j_proj')}</button></div>`;
 if(jd.proj){const top=L.filter(x=>x.rk<=3);return `<div class="proj"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><h1 style="margin:0;flex:1">🏆 ${esc(GAMES[jd.sg])}</h1><button class="btn o s" data-act="jproj">✕ ${t('j_exit')}</button></div>${ctl}${L.length?`<div class="podium">${[1,0,2].map(i=>L[i]?`<div class="pod p${i}"><div class="medalbig">${medal(L[i].rk)}</div>${pcard(L[i].k,i===0?150:124)}<b class="pts">${L[i].p} ${t('j_pts')}</b></div>`:'').join('')}</div>${L.slice(3).map(x=>`<div class="row" style="font-size:22px"><span class="medal">${medal(x.rk)}</span>${av(x.k.av,54)}<b class="grow">${esc(x.k.nick||'Player')}</b><b>${x.p} ${t('j_pts')}</b></div>`).join('')}`:`<p class="mu">${t('j_nostand')}</p>`}</div>`}
 return `<div class="card"><h1>🏆 ${t('j_stand')}</h1>${ctl}${L.length?L.map(x=>`<div class="row"><span class="medal">${medal(x.rk)}</span>${av(x.k.av,44)}<div class="grow"><b>${esc(x.k.nick||'Player')}</b> <span class="pill o">${gl(x.k.age)}</span><br><span class="mu" style="font-size:13px">${x.r} ${t('j_rounds')}</span></div><b style="font:800 26px var(--display)">${x.p}</b><span class="mu">${t('j_pts')}</span></div>`).join(''):`<p class="mu">${t('j_nostand')}</p>`}</div>`}
function judgeView(){const T=tableList();
 const tabs=`<div class="chips" style="margin-bottom:12px"><button class="chip" data-act="jv" data-v="enter" aria-pressed="${jd.view==='enter'}">✏️ ${t('j_enter')}</button><button class="chip" data-act="jv" data-v="stand" aria-pressed="${jd.view==='stand'}">🏆 ${t('j_stand')}</button></div>`;
 if(jd.view==='stand')return `<div class="panel">${jd.proj?'':tabs}${standings()}</div>`;
 if(!T.length)return `<div class="panel"><div class="card">${tabs}<h1>⚖️ ${t('j_h')}</h1><p class="mu">${t('j_none')}</p><button class="btn" data-act="jstart">${t('j_start')}</button></div></div>`;
 if(!T.find(x=>x.id===jd.t))jd.t=T[0].id;
 const tb=T.find(x=>x.id===jd.t),key=jkey(),sub=subOf(key),locked=!!sub&&jd.edit!==key,vals=tb.kids.map(k=>curVal(k.id)),any=vals.some(v=>v>0);
 const done=(g,r,tid)=>(db.scores||[]).some(x=>x.k===g+'|'+r+'|'+tid);
 return `<div class="panel"><div class="card" style="margin-bottom:14px">${tabs}<h1>⚖️ ${t('j_h')}</h1><p class="mu" style="font-size:14px">🔒 ${t('j_note')}</p>
 <label class="f" for="jn">${t('j_ref')}</label><input type="text" id="jn" maxlength="24" data-jname value="${esc(jd.name)}">
 <label class="f">${t('j_game')}</label><div class="chips">${GAMES.map((g,i)=>`<button class="chip" data-act="jg" data-n="${i}" aria-pressed="${jd.g===i}">${esc(g)}</button>`).join('')}</div>
 <label class="f">${t('j_round')}</label><div class="chips">${[...Array(ROUNDS)].map((_,i)=>`<button class="chip" data-act="jr" data-n="${i+1}" aria-pressed="${jd.r===i+1}">${i+1}${done(jd.g,i+1,jd.t)?' ✓':''}</button>`).join('')}</div>
 <label class="f">${t('j_table')}</label><div class="chips">${T.map(x=>`<button class="chip" data-act="jt" data-t="${x.id}" aria-pressed="${jd.t===x.id}">${x.label}${done(jd.g,jd.r,x.id)?' ✓':''}</button>`).join('')}</div></div>
 <div class="card"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><h2 style="margin:0;flex:1">${esc(GAMES[jd.g])} · ${t('j_round')} ${jd.r} · ${tb.label}</h2>${sub?`<span class="pill">✓ ${t('j_done')} ${t('j_by')} ${esc(sub.by)}</span>`:''}</div><p class="mu" style="font-size:14px;margin:4px 0">${t('j_tip')}</p>
 ${tb.kids.map((k,i)=>{const v=vals[i],r=any?rankOf(vals,v):0;return `<div class="row">${av(k.av,46)}<div class="grow"><b>${esc(k.nick||'Player')}</b> ${r&&r<=3&&v>0?medal(r):''}<br><span class="mu" style="font-size:13px">${gl(k.age)}</span></div>${locked?`<b style="font:800 30px var(--display)">${v}</b>`:`<div class="stp"><button data-act="sc" data-id="${k.id}" data-d="-1" aria-label="minus 1">−</button><input type="number" inputmode="numeric" min="0" max="999" value="${v}" data-score="${k.id}" aria-label="score ${esc(k.nick||'player')}"><button class="plus" data-act="sc" data-id="${k.id}" data-d="1" aria-label="plus 1">+</button><button data-act="sc" data-id="${k.id}" data-d="5" aria-label="plus 5" style="font-size:18px">+5</button></div>`}</div>`}).join('')}
 ${jd.err?`<p class="err" role="alert">${jd.err}</p>`:''}
 <p style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap">${locked?`<button class="btn o" data-act="jedit">✏️ ${t('j_edit')}</button>`:`<button class="btn" data-act="jsubmit">${t('j_sub')}</button>`}${(db.sundo||[]).length?`<button class="btn o" data-act="jundo">↩ ${t('j_undo')}</button>`:''}</p></div></div>`}
function jsubmit(){const tb=tableList().find(x=>x.id===jd.t);if(!tb)return;const vals=tb.kids.map(k=>curVal(k.id));jd.err='';
 if(!vals.some(v=>v>0)){jd.err=t('j_e0');return render()}
 const ord=tb.kids.map((k,i)=>({k,v:vals[i]})).sort((a,b)=>b.v-a.v);
 $('#dlb').innerHTML=`<h2>⚖️ ${t('j_conf')}</h2><p class="mu">${esc(GAMES[jd.g])} · ${t('j_round')} ${jd.r} · ${tb.label}</p>${ord.map(o=>`<div class="row"><span class="medal">${medal(rankOf(vals,o.v))}</span>${av(o.k.av,36)}<b class="grow">${esc(o.k.nick||'Player')}</b><b>${o.v}</b></div>`).join('')}<p style="margin-top:14px;display:flex;gap:10px"><button class="btn o" data-act="close">${t('back')}</button><button class="btn" data-act="jconfirm">${t('j_ok')}</button></p>`;$('#dlg').showModal()}
function jconfirm(){const tb=tableList().find(x=>x.id===jd.t);if(!tb)return;const key=jkey(),e={};tb.kids.forEach(k=>e[k.id]=curVal(k.id));
 db.scores=db.scores||[];db.sundo=db.sundo||[];const prev=subOf(key)||null;db.scores=db.scores.filter(x=>x.k!==key);
 db.scores.push({k:key,g:jd.g,r:jd.r,tid:jd.t,label:tb.label,by:(jd.name||'Referee').trim()||'Referee',ts:Date.now(),e});
 db.sundo.push({key,prev});db.sundo=db.sundo.slice(-30);delete sc[key];jd.edit='';
 log((prev?'CORRECT ':'SCORES ')+GAMES[jd.g]+' R'+jd.r+' '+tb.label+' by '+jd.name,'—');save();$('#dlg').close();render();confetti()}
function jundo(){const u=(db.sundo||[]).pop();if(!u)return;db.scores=(db.scores||[]).filter(x=>x.k!==u.key);if(u.prev)db.scores.push(u.prev);log('UNDO SCORES '+u.key,'—');save();render()}

