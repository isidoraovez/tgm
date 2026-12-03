/* “How we protect your child’s data” window. */
/* ===== consent / data-storage window ===== */
function dataModal(){const L=[['g_a','Guardian name and email; child’s name, birth date (only to place them in an age group), nickname, avatar, chosen games and gift, and your three consent choices.'],
['g_b','Proposed production setup: a managed PostgreSQL database, encrypted in transit (TLS) and at rest, with automatic backups. In this prototype nothing leaves your browser.'],
['g_c','Organizers and referees see only what their role needs. Public screens and certificates show nickname and avatar, never full names. Photos are taken only with photo consent.'],
['g_d','Until the end of the season plus 12 months, then deleted or anonymized (period to be confirmed with legal advice). Data is never sold or used for advertising.'],
['g_e','Withdraw any consent at any time in “My kids”. Withdrawing data use erases your child’s personal details and also withdraws participation. Every change is logged.'],
['g_f','We never sell data, never use AI to score, rank or decide about your child, and never publish a child’s full name.']];
$('#dlb').innerHTML=`<h2>🔒 ${t('dt')}</h2>${L.map((x,i)=>`<details${i<2?' open':''}><summary>${t(x[0])}</summary><p>${x[1]}</p></details>`).join('')}<p style="margin-top:14px"><button class="btn" data-act="close">${t('ok')}</button></p>`;$('#dlg').showModal()}
const info=()=>`<div class="info"><div data-r="A" data-s="♠" style="--c:#2A3140"><b>📅 ${EVENT.date.slice(5)}</b><span>${t('i_when')}</span></div><div data-r="K" data-s="♥" style="--c:#B3261E"><b>👧👦 6–14</b><span>${t('i_ages')}</span></div><div data-r="Q" data-s="♦" style="--c:#C98A12"><b>🃏 ${GAMES.length}</b><span>${t('i_games')}</span></div><div data-r="J" data-s="♣" style="--c:#3F67B2"><b>📵 0</b><span>${t('i_screens')}</span></div></div><button class="trust" data-act="store">🔒 <span><b>${t('tr_t')}</b> ${t('tr_d')}</span> <u>${t('tr_b')}</u></button>`;
