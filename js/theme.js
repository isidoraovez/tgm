/* Language flags and light/dark theme. */
/* ===== language flags ===== */
const LANGS=[{c:'en',n:'English',s:'EN'},{c:'mk',n:'Македонски',s:'МК'}];
const FL={en:'<svg viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" fill="#1F3A93"/><path d="M0 0L60 60M60 0L0 60" stroke="#fff" stroke-width="12"/><path d="M0 0L60 60M60 0L0 60" stroke="#C8102E" stroke-width="4"/><path d="M30 0V60M0 30H60" stroke="#fff" stroke-width="18"/><path d="M30 0V60M0 30H60" stroke="#C8102E" stroke-width="10"/></svg>',
mk:'<svg viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" fill="#D20000"/><g fill="#F8E92E"><path d="M30 30L25 0H35ZM30 30L25 60H35ZM30 30L0 25V35ZM30 30L60 25V35ZM30 30L0 7L7 0ZM30 30L53 0L60 7ZM30 30L0 53L7 60ZM30 30L60 53L53 60Z"/><circle cx="30" cy="30" r="10"/></g><circle cx="30" cy="30" r="10" fill="none" stroke="#D20000" stroke-width="2"/><circle cx="30" cy="30" r="7" fill="#F8E92E"/></svg>'};
const flags=()=>LANGS.map(l=>`<button class="flag" data-act="lang" data-l="${l.c}" aria-pressed="${lang===l.c}" aria-label="${l.n}" title="${l.n}">${FL[l.c]}<span>${l.s}</span></button>`).join('');
/* ===== theme ===== */
const isDark=()=>{const d=document.documentElement.dataset.theme;return d?d==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
try{const s=localStorage.getItem('tgm_theme');if(s)document.documentElement.dataset.theme=s}catch(e){}
function toggleTheme(){const n=isDark()?'light':'dark';document.documentElement.dataset.theme=n;try{localStorage.setItem('tgm_theme',n)}catch(e){}document.querySelector('meta[name=theme-color]').content=n==='dark'?'#08142B':'#FFFFFF';render()}
