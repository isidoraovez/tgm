/* Event settings, games, age groups, gifts and hero palette. Add a game / age group / gift here. */
/* ===== CONFIG: games, age groups, gifts, languages live here ===== */
const EVENT={date:'2027-02-06',target:60},MAXT=8;
const GAMES=['Dobble','Game 2 (TBD)','Game 3 (TBD)'];
const GROUPS=[{min:6,max:8},{min:9,max:10},{min:11,max:14}];
const GIFTS=[{id:'stickers',e:'🌟',en:'Sticker pack',mk:'Пакет налепници'},{id:'badge',e:'🏅',en:'Player badge',mk:'Значка за играч'},{id:'sleeves',e:'🛡️',en:'Card sleeves',mk:'Футроли за карти'}];
const AV=[['#45A1B0','#F3C69A','#E5484D'],['#AFDFAB','#F3C69A','#2E9E8F'],['#F9C94A','#AD7F5E','#7A5CFA'],['#FF8A80','#F3C69A','#3FA535'],['#9AD1F5','#7B4F34','#F28C28'],['#C7B8F5','#F3C69A','#10222B'],['#F6B8D0','#AD7F5E','#45A1B0'],['#FFD59A','#F3C69A','#EB5560']].map(a=>[...a,'b']).concat([['#F6B8D0','#F3C69A','#5A3A28'],['#C7B8F5','#AD7F5E','#2A2A33'],['#AFDFAB','#F3C69A','#E0A030'],['#FFD59A','#7B4F34','#2A2A33'],['#9AD1F5','#F3C69A','#B5472B'],['#45A1B0','#F3C69A','#E0A030'],['#FF8A80','#AD7F5E','#5A3A28'],['#F9C94A','#F3C69A','#2A2A33']].map(a=>[...a,'g']));
