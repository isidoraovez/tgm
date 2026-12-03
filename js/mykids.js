/* Parent view: own children and consent withdrawal. */
/* ===== guardian: my kids ===== */
function mine(){const m=lk?db.kids.filter(k=>k.gEmail===lk):[];return `<div class="panel"><div class="card"><h2>${t('my')}</h2><p class="mu">${t('a_as')} <b>${esc(lk)}</b></p>
 ${lkerr?`<p class="err" role="alert">${lkerr}</p>`:lk&&!m.length?`<p class="mu">${t('a_nokids')}</p><button class="btn" data-act="goto" data-v="reg">${t('reg')}</button>`:''}${m.map(k=>`<div class="row">${pcard(k,76)}<div class="grow"><b>${esc(k.nick||k.name)}</b> <span class="mu">${gl(k.age)} · ${gift(k.gift)}</span><br><span class="pill ${k.status==='reg'?'':'r'}">${t('st_'+k.status)}</span>${k.erased?`<span class="pill r">${t('erased')}</span>`:''}</div>
 <div>${['part','photo','data'].map(c=>`<span class="pill ${k.c[c]?'m':'o'}">${t('c_'+c)} ${k.c[c]?'✓':'✗'}</span>${k.c[c]&&!k.erased?`<button class="btn d s" data-act="wd" data-id="${k.id}" data-c="${c}">${t('wd')}</button> `:''}`).join('')}</div></div>`).join('')}</div></div>`}
function wd(id,c){const k=db.kids.find(x=>x.id===id);if(!k||!confirm(c==='data'?t('confirmData'):t('confirm')))return;k.c[c]=false;
 if(c==='part')k.status='wd';if(c==='data'){k.c.part=false;k.status='wd';k.erased=true;k.name='[erased '+k.id+']';k.nick='';k.gName='';k.dob='';k.av=0;log('ERASE personal data',id)}
 log('WITHDRAW '+c,id);save();render()}
