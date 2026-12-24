/* 旅行图志：羊皮纸地图。地点和照片在 atlas/data.json，地形在 atlas/geo-*.json */
window.ATLAS=(()=>{
const INK='#4b3120',RED='#a5342b',PAPER='#f3e5c4';
let D=null,GEO={},cur=null,W=0,H=0,proj=null,T=d3.zoomIdentity,P={},zoom=null,pick=null,picking=false,openIt=null,busy=null,opts=[],own={};
const q=s=>document.querySelector(s),el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const ORDER=['world','london','scot','uk','kanto','japan','canada','jiang','china'];
const MAXK={london:14,scot:14,kanto:14,canada:14,jiang:14};
/* 跳到另一张图的入口 */
const GO={world:[['不列颠',54.2,-2.5,'uk','castle'],['日本',36,138,'kanto','torii'],['加拿大',46.3,-73.5,'canada','fall'],['中国',37,106,'china','pagoda']],
  uk:[['伦敦',51.507,-.128,'london','clock'],['苏格兰高地',57.05,-4.9,'scot','castle']],japan:[['关东',35.75,139.2,'kanto','fujig']],china:[['江南',31,120.4,'jiang','pavilion']]};
/* 地标小图：40×40，自己画的墨线图标 */
const f='class="f"',G={
house:`<path ${f} d="M7 37V20l8-8 8 8v17zM23 37V24h10v13z"/><path d="M12 37v-7h6v7M14 21h3M26 28h4M26 32h4M4 37h32M23 24l5-5 5 5"/>`,
castle:`<path ${f} d="M5 37V17h3v3h3v-3h3v3h2V9h2v2h3V9h3v2h3V9h2v11h2v-3h3v3h1v17z"/><path d="M17 37v-7a3 3 0 0 1 6 0v7M9 26v3M31 26v3M20 15v4M22 9V3l6 2-6 2M3 37h34"/>`,
abbey:`<path ${f} d="M6 37V22l6-5V8l3-6 3 6v9h8l7 6v14z"/><path d="M12 17h6M15 11v3M10 37v-6a5 5 0 0 1 10 0v6M24 24v6M29 25v6M15 2V0M3 37h34"/>`,
dome:`<path ${f} d="M5 37V25h30v12zM10 25v-6h20v6M11 19a9 10 0 0 1 18 0z"/><path d="M20 9V3M18 5h4M16 12l-1 7M24 12l1 7M20 9v10M10 37V28M15 37V28M25 37V28M30 37V28M3 37h34M14 22v3M20 22v3M26 22v3"/>`,
clock:`<path ${f} d="M14 37V13h12v24zM13 13l7-11 7 11z"/><circle ${f} cx="20" cy="18" r="4"/><path d="M20 15.500v2.500l2 1M16 26v8M20 26v8M24 26v8M10 37h20M20 2V0"/>`,
museum:`<path ${f} d="M4 17L20 7l16 10zM6 17h28v18H6z"/><path d="M10 20v12M15 20v12M20 20v12M25 20v12M30 20v12M4 35h32M3 38h34M15 14h10"/>`,
column:`<path ${f} d="M17 33l1-22h4l1 22zM15 11h10V8H15zM12 33h16v4H12z"/><path d="M20 8V2M18 4l2-3 2 3M19 14v16M21 14v16"/>`,
pipe:`<path ${f} d="M6 37V14h15v23zM5 14l8.500-8L22 14z"/><path d="M9 18h3v4H9zM15 18h3v4h-3zM9 26h3v11M15 27h4v5h-4zM3 37h21"/><circle ${f} cx="29" cy="24" r="6"/><path d="M33 29l4 7" stroke-width="2.400"/>`,
grave:`<path ${f} d="M5 37V21a5 5 0 0 1 10 0v16zM20 37V15h4V8h4v7h4v5h-4v17z"/><path d="M8 24h4M8 27h4M2 37h36M33 37c0-5 4-5 4-9M17 37c-1-3-2-3-2-5"/>`,
tree:`<path ${f} d="M19 38v-9C9 31 5 24 9 19 6 12 13 7 18 9c4-6 13-3 12 4 6 3 5 13-4 14-1 1-3 2-4 2v9"/><path d="M12 20c2-1 3 0 3 2M22 14c2-1 4 0 4 2M20 22c2 0 3 1 3 3M12 38h17"/>`,
palm:`<path ${f} d="M3 37V28c0-5 8-5 8-5 0-13 18-13 18 0 0 0 8 0 8 5v9z"/><path d="M11 23v14M29 23v14M15 16v21M20 13v24M25 16v21M11 27h18M12 20h16M7 25v12M33 25v12M3 31h34M20 13V8"/>`,
palmtree:`<path ${f} d="M18 38c2-8 2-14 1-20h3c1 7 0 13 0 20z"/><path d="M20 18c-6-7-13-4-15 1M20 18c-3-9-10-10-13-7M20 18c6-7 13-4 15 1M20 18c3-9 9-10 13-7M20 18c-4 2-6 6-6 9M20 18c4 2 6 6 6 9M10 38h20"/>`,
market:`<path ${f} d="M6 37V19h28v18zM4 19l3-9h26l3 9c-2 4-5 4-6.500 0-2 4-5 4-6.500 0-2 4-5 4-6.500 0-2 4-5 4-6.500 0C8.500 23 6 23 4 19z"/><path d="M13 10l-2 9M20 10v9M27 10l2 9M10 27h9v6h-9zM24 37V26h6v11M3 37h34"/>`,
boat:`<path ${f} d="M4 28h32l-4 7H9zM10 28v-6h14v6z"/><path d="M13 25h2M18 25h2M28 28V12l6 3-6 3M2 37c3-2 5 0 7 0s4-2 7 0 5 0 7 0 5-2 8 0 4 0 7-1"/>`,
star:`<path ${f} d="M20 4l4 11 12 1-9 7 3 12-10-7-10 7 3-12-9-7 12-1z"/>`,
lamp:`<path ${f} d="M13 14l3-7h8l3 7-3 7h-8zM18 21h4l1 16h-6z"/><path d="M20 7V3M16 14h8M13 37h14M20 9v10"/>`,
wheel:`<circle ${f} cx="20" cy="17" r="14"/><circle cx="20" cy="17" r="10.500"/><path d="M20 3v28M6 17h28M10 7l20 20M30 7L10 27M20 17l-9 21M20 17l9 21M8 38h24"/>`,
bridge:`<path ${f} d="M9 32V8h3v24zM28 32V8h3v24z"/><path d="M1 25h38M1 27h38M1 23C6 19 9 13 10.500 9c4 10 7 13 9.500 13s6-3 9.500-13C31 13 34 19 39 23M15 17v8M20 22v3M25 17v8M5 20v5M35 20v5M3 35c4-2 6 1 9 0s6-1 9 0 6 1 9 0 5-1 8 0"/>`,
viaduct:`<path ${f} d="M2 14h36v22h-3V24a4 4 0 0 0-7 0v12h-3V24a4 4 0 0 0-7 0v12h-3V24a4 4 0 0 0-7 0v12H5V24l-3-3z"/><path d="M2 17h36M20 14V9h9v5M29 14v-3h6v3M22 9V6M21 4c-3-3-6 0-9-2"/>`,
tower:`<path ${f} d="M7 37V15h9v22zM16 37V5h10v32zM26 37V19h8v18z"/><path d="M10 19h3M10 23h3M10 27h3M10 31h3M19 9h4M19 13h4M19 17h4M19 21h4M19 25h4M19 29h4M29 23h2M29 27h2M29 31h2M4 37h32M21 5V1"/>`,
cntower:`<path ${f} d="M18 37l1.500-22h1L22 37zM14 14h12l-2 4h-8z"/><path d="M20 14V1M11 37h18M17 10h6"/>`,
pier:`<path ${f} d="M8 22h27v3H8zM19 22v-8h13v8M18 14l7.500-6 7.500 6z"/><path d="M11 25v11M17 25v11M23 25v11M29 25v11M34 25v11M25 8V3l5 2-5 1M2 37c3-2 6 0 9-1s6-1 9 0 6 1 9 0 6-1 9 1"/>`,
loch:`<path ${f} d="M2 24l9-14 5 7 6-11 16 18z"/><path d="M11 10l-1 7 3 3M22 6l-2 9 4 5M3 28h20M8 31h26M4 34h16M16 37h16M2 24h36"/>`,
mount:`<path ${f} d="M1 37L14 12l5 8L27 5l12 32z"/><path d="M27 5l-3 11 4 5-2 8M14 12l-2 9 3 5M29 13l4 12M31 25l3 9M17 22l3 11M29 24l2 10"/>`,
fujig:`<path ${f} d="M1 36C9 30 14 18 17 9h7c3 9 8 21 15 27z"/><path d="M14 17l3 3 3-3 3 4 4-4M26 22c2 5 4 8 7 11M24 25c1 4 2 6 4 9"/>`,
storr:`<path ${f} d="M4 37l6-9 5 1 2-19 4-6 4 9 1 17 5-3 6 10z"/><path d="M21 4l-1 13 2 12M24 16l-1 10M10 28l2 6M31 27l-1 7"/>`,
deer:`<path ${f} d="M8 22c4-3 10-2 14-2l4-6 6 3-1 3-4 1-1 7-1 9h-2l-1-9h-9l-1 9H10l-1-9z"/><path d="M27 14c-3-3-3-6-2-9M26 9l-4-2M28 13c1-4 4-5 5-9M31 8l4-1M8 22l-2 2M4 37h30"/>`,
moose:`<path ${f} d="M7 20c5-4 12-3 16-3l5-3 7 5-2 3-6 0-2 6v9h-2l-1-9H13l-1 9h-2l-1-9z"/><path d="M28 14c-5-1-7-5-7-9l3 3 1-4 3 4M30 14c3-1 4-5 3-9l-2 3"/>`,
cow:`<path ${f} d="M6 17h19l3-3h7l1 7-4 4h-4l-1 5v7h-3v-7H12v7H9v-8l-3-5z"/><path d="M28 14c-2-3-3-5-1-7M35 14c2-3 3-5 2-7M29 15l1 4M31 15l1 5M33 15v4M9 20l-1 7M13 20v8M17 20v8M21 20v8M6 17l-3 7M3 37h34"/>`,
light:`<path ${f} d="M15 36l2-22h6l2 22zM16 14V8h8v6zM15 8l5-5 5 5z"/><path d="M16.500 21h7M16 27h8M20 8v6M26 10l9-3M26 12l10 1M14 10L5 7M14 12L4 13M4 37c5-3 9-1 16-1s11-2 16 1"/>`,
nessie:`<path ${f} d="M9 30c-1-9-2-16 3-18 4-1 6 2 4 4-3 0-3 6-1 14zM19 30c1-6 7-6 8 0zM29 30c1-4 5-4 6 0z"/><path d="M12 14h.500M2 32c4-2 6 1 9 0s6-1 9 0 6 1 9 0 5-1 9 0M7 36c4-2 6 1 9 0s6-1 9 0"/>`,
still:`<path ${f} d="M6 36V26c0-5 4-6 5-9l1-6h4l1 6c1 3 5 4 5 9v10z"/><path d="M14 11c0-7 14-7 15 1v6M6 27h16M4 36h20"/><path ${f} d="M25 20h9v16h-9z"/><path d="M25 25h9M25 31h9"/>`,
fall:`<path ${f} d="M3 6h11c-1 10 0 18-1 27H3zM37 6H26c1 10 0 18 1 27h10z"/><path d="M14 6h12M16 9v20M19 8v23M22 9v20M24 8v22M6 12l4 3M7 20l3 3M31 13l3 4M30 22l4 3M9 36c3-4 6-2 8-1 3-3 6-1 7 0 3-2 5-1 7 1M12 33c2-2 3-1 5-1s4-2 8 1"/>`,
cup:`<path ${f} d="M8 18h20v8c0 6-4 9-10 9S8 32 8 26z"/><path d="M28 20c6-1 6 9 0 9M4 37h28M14 13c-2-3 2-4 0-8M20 13c-2-3 2-4 0-8"/>`,
torii:`<path ${f} d="M3 8c11 3 23 3 34 0l-1 5c-10 2-22 2-32 0zM10 13h4l-1 24H9zM26 13h4l1 24h-4zM7 19h26v3H7z"/><path d="M20 13v6M5 37h30"/>`,
gown:`<path ${f} d="M15 5c2 3 8 3 10 0l3 4-3 5v4c6 5 9 12 10 19H5c1-7 4-14 10-19v-4l-3-5z"/><path d="M15 18h10M17 20c-3 5-5 10-6 17M20 20v17M23 20c3 5 5 10 6 17M8 31c3 2 5 0 7 1M25 32c3-1 5 1 8-1"/>`,
rose:`<path ${f} d="M20 4c8 0 11 6 9 11s-7 7-9 7-8-2-9-7 1-11 9-11z"/><path d="M20 9c4 0 5 4 2 5-4 1-6-4-2-7M14 9c-1 6 2 9 6 9 5 0 7-4 6-9M20 22v15M20 32c-6 1-8-3-8-5 5 0 8 2 8 5zM20 29c5 0 7-3 7-5-4 0-7 2-7 5"/>`,
paifang:`<path ${f} d="M8 14h24v23h-3V20H11v17H8zM5 14c5-1 6-5 6-5h18s1 4 6 5zM13 9c3-1 3-4 3-4h8s0 3 3 4z"/><path d="M8 17h24M14 20v17M26 20v17M17 11h6M4 37h32"/>`,
brick:`<path ${f} d="M3 36V18l6-6 6 6h10l6-6 6 6v18z"/><path d="M9 12V7M31 12V7M6 23h4v4H6zM13 23h4v4h-4zM22 23h4v4h-4zM29 23h4v4h-4zM6 31h31M17 36v-5h6v5M2 36h36M15 18v18M25 18v18"/>`,
elephant:`<path ${f} d="M7 22c0-8 8-11 15-9 6-5 13-1 13 6 0 7-1 9-1 13h-2l-1-9-4 1v11h-4v-8h-7v8h-4v-9l-3-2z"/><path d="M29 17h.500M24 14c-3 3-2 8 1 9M7 22l-3 6M3 36h34"/>`,
kura:`<path ${f} d="M6 36V21h28v15zM3 21l6-9h22l6 9zM12 12l3-5h10l3 5z"/><path d="M9 18h22M17 36V26h6v10M10 25h4v4h-4zM26 25h4v4h-4zM2 36h36M10 15h20"/>`,
arch:`<path ${f} d="M4 37V21C4 0 36 0 36 21v16h-7V21c0-11-18-11-18 0v16z"/><path d="M4 21h7M5 14l7 3M12 7l3 7M20 5v8M28 7l-3 7M35 14l-7 3M29 21h7M4 29h7M29 29h7M2 37h36"/>`,
ship:`<path ${f} d="M4 27l4 1h22l7-4-4 11H9zM14 24V9c6 1 6 12 0 15zM24 24V6c7 2 7 15 0 18z"/><path d="M14 28V4M24 28V2l-5 2 5 2M2 37c3-2 5 0 8 0s5-2 8 0 5 0 8 0 6-2 10-1"/>`,
steam:`<path ${f} d="M2 37l9-15 6 6 8-13 13 22z"/><path d="M12 19c-5-5 4-7-1-14M20 21c-5-5 5-8-1-15M27 13c-3-4 4-5 0-11M25 15l-1 9 3 5M11 22l1 8"/>`,
cannon:`<path ${f} d="M10 24L33 9l4 6-22 15z"/><circle ${f} cx="15" cy="29" r="7"/><path d="M15 22v14M8 29h14M10 24l10 10M20 24L10 34M17 20l4 6M29 12l4 6M3 37h33"/>`,
tulip:`<path ${f} d="M12 6l4 4 4-7 4 7 4-4c2 9-1 15-8 15S10 15 12 6z"/><path d="M20 21v16M20 36c-7-1-10-6-10-12 6 2 10 6 10 12zM20 36c6-1 9-5 9-10-5 1-9 5-9 10M16 10c0 4 1 8 4 11M24 10c0 4-1 8-4 11"/>`,
pavilion:`<path ${f} d="M11 19h18v14H11zM3 19c6-1 8-6 13-11h8c5 5 7 10 13 11z"/><path d="M20 8V4M15 19v14M20 19v14M25 19v14M11 29h18M8 33h24M6 37h28M9 17h22"/>`,
temple:`<path ${f} d="M9 20h22v15H9zM3 20c5-1 7-5 9-8h16c2 3 4 7 9 8zM14 12c3-1 3-4 4-6h4c1 2 1 5 4 6z"/><path d="M14 20v15M26 20v15M17 35v-9h6v9M5 35h30M3 38h34M20 6V2"/>`,
pagoda:`<path ${f} d="M12 37V29h16v8zM7 29c3-1 5-3 6-5h14c1 2 3 4 6 5zM14 24v-4h12v4zM9 20c3-1 4-3 5-5h12c1 2 2 4 5 5zM16 15v-3h8v3zM11 12c4-1 7-4 9-7 2 3 5 6 9 7z"/><path d="M20 5V1M18 37v-5h4v5M5 37h30"/>`,
snow:`<path d="M20 3v34M5 11l30 18M35 11L5 29M16 6l4 4 4-4M16 34l4-4 4 4M6 17l5-1-1-6M34 23l-5 1 1 6M34 17l-5-1 1-6M6 23l5 1-1 6" stroke-width="1.700"/>`,
apple:`<path ${f} d="M20 13c4-4 14-2 13 8-1 9-6 15-10 15-2 0-4 0-6 0-4 0-9-6-10-15-1-10 9-12 13-8z"/><path d="M20 13c0-4 1-7 3-9M22 9c4-4 8-3 9-3-1 4-5 5-9 3M12 18c-2 3-1 7 1 11"/>`,
flag:`<path ${f} d="M12 6c8-4 12 4 20 0v13c-8 4-12-4-20 0z"/><path d="M12 4v33M7 37h11"/>`,
/* 海里和荒野里的装饰 */
serpent:`<path ${f} d="M4 28c0-9 7-9 8 0zM15 28c0-12 10-12 11 0zM29 28c-1-9 0-17 5-18 5 0 6 4 2 5-3 1-3 7-3 13z"/><path d="M34 12h.500M37 15l3 1M31 13l-3-3M7 23l-1-3M20 20l-1-3M1 30c4-2 6 1 9 0s6-1 9 0 6 1 9 0 6-1 10 0M6 34c4-2 6 1 9 0"/>`,
sail:`<path ${f} d="M5 27l5 1h18l7-3-5 9H11zM13 23V8c7 1 8 12 0 15zM23 23V5c8 2 9 15 0 18z"/><path d="M13 28V4M23 28V1l-5 2 5 2M1 37c3-2 5 0 8 0s5-2 8 0 5 0 8 0 6-2 10-1"/>`,
junk:`<path ${f} d="M4 27c5 3 24 3 32-2l-4 9H10zM12 25V7l12 4v12zM26 23V11l7 3v8z"/><path d="M12 12l12 2M12 17l12 1M12 21l12 1M26 15l7 1M26 19l7 0M12 28V4M26 28V8M2 37c3-2 5 0 8 0s5-2 8 0 5 0 8 0 6-2 10-1"/>`,
whale:`<path ${f} d="M4 27c2-10 14-12 22-8 4 2 6 1 7-3l-3-4 5 1 4-3-1 7c-1 6-6 12-14 12H9c-3 0-5 0-5-2z"/><path d="M9 24h.500M4 27c5 0 8-1 10-3M14 15c0-4-3-6-5-5M14 15c0-4 3-6 5-5M1 33c4-2 6 1 9 0s6-1 9 0 6 1 9 0 6-1 9 0"/>`,
ice:`<path ${f} d="M3 30l7-15 6 5 7-14 14 24z"/><path d="M10 15l1 9 3 6M23 6l-2 12 5 5 1 7M1 33h38M8 36h22"/>`,
camel:`<path ${f} d="M8 20c3-7 6-7 8-1 2-7 6-7 8 0l5 1 1-10 6-1 1 3-4 1-1 11c-2 3-4 3-5 3l-1 10h-2V27H13l-1 10h-2V27z"/><path d="M3 37h33"/>`,
fuji:`<path ${f} d="M-6 36C6 31 13 17 16 7h8c3 10 10 24 22 29z"/><path d="M12.500 16l3 3 4-3 3 4 5-4M30 23c3 6 6 9 11 12M27 27c1 4 3 6 5 9M23 28c0 3 1 6 2 8"/>`
};
const svg=(g,s,cls='')=>`<svg class="ag ${cls}" viewBox="-6 0 52 40" width="${s*1.3}" height="${s}" aria-hidden="true">${G[g]||G.flag}</svg>`;

/* —— 数据 —— */
const mineOf=p=>[p.name,p.al].map(n=>n&&PM[n]).find(Boolean)||{};
function photosOf(p){
  const m=mineOf(p),hide=new Set(m.hide||[]);
  const a=(own[p.name]||[]).map((o,i)=>({src:o,th:o,own:i}));
  if(m.img)a.push({src:m.img,th:m.img,old:1});
  if(p.img)a.push({src:p.img,th:p.img});
  return a.concat((p.ph||[]).filter(c=>!hide.has(c)).map(c=>({src:`atlas/${c}.webp`,th:`atlas/t/${c}.webp`,c})));
}
const noteOf=p=>{const m=mineOf(p);return m.note!=null?m.note:(p.note||'')};
const inB=(b,p)=>!b||(p.lng>b[0]&&p.lng<b[2]&&p.lat>b[1]&&p.lat<b[3]);
function itemsOf(k){
  const b=D.sheets[k].b,a=D.places.filter(p=>k==='world'?false:p.s===k);
  const t=trips.filter(t=>t.lat!=null&&inB(b,t)).map(t=>({...t,g:'flag',mine:1,ph:[]}));
  const go=(GO[k]||[]).map(([name,lat,lng,to,g])=>({name,lat,lng,to,g,n:countIn(to)}));
  return a.concat(t,go);
}
function countIn(k){const inside={uk:['uk','london','scot'],japan:['japan','kanto'],china:['china','jiang'],kanto:['kanto','japan']}[k]||[k];return D.places.filter(p=>inside.includes(p.s)).length}
const kvGet=k=>new Promise(r=>{const o=indexedDB.open('cloudpost',1);o.onupgradeneeded=()=>o.result.createObjectStore('kv');o.onerror=()=>r(null);o.onsuccess=()=>{const x=o.result.transaction('kv').objectStore('kv').get(k);x.onsuccess=()=>r(x.result);x.onerror=()=>r(null)}});
const kvSet=(k,v)=>new Promise((r,no)=>{const o=indexedDB.open('cloudpost',1);o.onupgradeneeded=()=>o.result.createObjectStore('kv');o.onerror=()=>no(o.error);o.onsuccess=()=>{const t=o.result.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>r();t.onerror=()=>no(t.error)}});
const big=file=>new Promise(res=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const s=Math.min(1,1000/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.8))};im.onerror=()=>{URL.revokeObjectURL(u);res('')};im.src=u});

/* —— 画地形 —— */
function geoPaths(k){
  const pathOf=(rs,close)=>{const p=new Path2D();for(const r of rs||[]){for(let i=0;i<r.length;i+=2){const c=proj([r[i],r[i+1]]);i?p.lineTo(c[0],c[1]):p.moveTo(c[0],c[1])}if(close)p.closePath()}return p};
  if(k==='world'){const w=GEO.world,g=d3.geoPath(proj);P={land:new Path2D(g(w)),sphere:new Path2D(g({type:'Sphere'})),grat:new Path2D(g(d3.geoGraticule().step([30,30])())),deco:[]};return}
  const g=GEO[k];P={land:pathOf(g.land,1),water:pathOf(g.water,1),riv:pathOf(g.riv,0),park:g.park?pathOf(g.park,1):null,road:g.road?pathOf(g.road,0):null,deco:g.deco.map(d=>[d[0],...proj([d[1],d[2]]),d[3],d[4]]).sort((a,b)=>a[2]-b[2])};
}
function mountain(c,x,y,s,v){
  const w=s*(v===1?.95:.8),h=s*(v===2?.95:1.15);c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x-w*.45,y-h*.45,x-w*.08,y-h);c.quadraticCurveTo(x+w*.25,y-h*.7,x+w*.4,y-h*.45);c.quadraticCurveTo(x+w*.6,y-h*.25,x+w,y);c.fill();c.stroke();
  c.save();c.lineWidth*=.62;c.beginPath();c.moveTo(x-w*.08,y-h);c.quadraticCurveTo(x+w*.02,y-h*.6,x-w*.1,y-h*.35);c.quadraticCurveTo(x+w*.08,y-h*.2,x+w*.02,y-h*.05);
  for(let i=0;i<5;i++){const t=i/5,a=x+w*(.1+t*.55),b=y-h*(.78-t*.62);c.moveTo(a,b);c.lineTo(a+w*.02+t*w*.12,b+h*(.3-.05*i))}c.stroke();c.restore()}
function treeAt(c,x,y,s,v){c.beginPath();if(v===2){c.moveTo(x,y-s);c.lineTo(x-s*.32,y-s*.18);c.lineTo(x+s*.32,y-s*.18);c.closePath()}else c.ellipse(x,y-s*.58,s*.34,s*.4,0,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(x,y-s*.2);c.lineTo(x,y+s*.05);c.moveTo(x+s*.12,y-s*.7);c.lineTo(x+s*.2,y-s*.4);c.moveTo(x+s*.02,y-s*.62);c.lineTo(x+s*.1,y-s*.32);c.stroke()}
function houseAt(c,x,y,s,v){const w=s*.42,h=s*.4;c.beginPath();c.rect(x-w,y-h,w*2,h);c.fill();c.stroke();c.beginPath();c.moveTo(x-w*1.15,y-h);c.lineTo(x-(v?w*.5:0),y-h*1.9);if(v)c.lineTo(x+w*.6,y-h*1.9);c.lineTo(x+w*1.15,y-h);c.closePath();c.fill();c.stroke();c.fillStyle=INK;c.fillRect(x-w*.55,y-h*.65,w*.3,h*.35);c.fillRect(x+w*.2,y-h*.65,w*.3,h*.35);c.fillStyle=PAPER}
function terrain(){
  const cv=q('#aCv'),dpr=Math.min(2,window.devicePixelRatio||1);if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
  cv.style.transform='';const c=cv.getContext('2d'),k=T.k,base=x=>x.setTransform(dpr*k,0,0,dpr*k,dpr*T.x,dpr*T.y),scr=x=>x.setTransform(dpr,0,0,dpr,0,0);
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);cv._t=T;
  const S=D.sheets[cur],lw=n=>n/k;
  /* 海：岸边一圈圈水纹 */
  scr(c);c.fillStyle='rgba(122,104,72,.17)';c.fillRect(0,0,W,H);
  const o=terrain.o||(terrain.o=document.createElement('canvas'));o.width=cv.width;o.height=cv.height;const w=o.getContext('2d');w.lineJoin='round';base(w);
  if(cur!=='london'){const n=cur==='world'?3:5;for(let i=n;i>0;i--){const r=i*i*.9+i*4.2;w.globalCompositeOperation='source-over';w.strokeStyle=`rgba(75,49,32,${.62-.09*i})`;w.lineWidth=lw(2*r);w.stroke(P.land);w.globalCompositeOperation='destination-out';w.strokeStyle='#000';w.lineWidth=lw(2*r-1.5);w.stroke(P.land)}}
  w.globalCompositeOperation='destination-out';w.fillStyle='#000';w.fill(P.land,cur==='world'?'nonzero':'evenodd');scr(c);c.drawImage(o,0,0,W,H);
  base(c);if(P.grat){c.strokeStyle='rgba(75,49,32,.16)';c.lineWidth=lw(.7);c.stroke(P.grat)}
  c.fillStyle='rgba(251,240,212,.78)';c.fill(P.land,'evenodd');
  c.save();c.clip(P.land,'evenodd');c.lineJoin='round';
  if(cur!=='london')for(const [a,b] of[[30,.05],[17,.07],[8,.1]]){c.strokeStyle=`rgba(150,96,44,${b})`;c.lineWidth=lw(a);c.stroke(P.land)}
  if(P.park){c.fillStyle='rgba(126,132,72,.26)';c.fill(P.park);c.strokeStyle='rgba(75,49,32,.45)';c.lineWidth=lw(.8);c.setLineDash([lw(3),lw(2.5)]);c.stroke(P.park);c.setLineDash([])}
  if(P.road){const z=Math.sqrt(k);c.strokeStyle='rgba(75,49,32,.5)';c.lineWidth=lw(4.6*z);c.stroke(P.road);c.strokeStyle='#efdfb8';c.lineWidth=lw(3*z);c.stroke(P.road)}
  if(P.riv){c.strokeStyle='rgba(75,49,32,.55)';c.lineWidth=lw(cur==='london'?1.6:.9);c.stroke(P.riv)}
  if(P.water){c.fillStyle='#d3bf94';c.fill(P.water);c.save();c.clip(P.water);for(const [a,b] of[[13,.32],[7,.4]]){c.strokeStyle=`rgba(75,49,32,${b})`;c.lineWidth=lw(a);c.stroke(P.water);c.strokeStyle='#d3bf94';c.lineWidth=lw(a-1.4);c.stroke(P.water)}c.restore();c.strokeStyle=INK;c.lineWidth=lw(1.1);c.stroke(P.water)}
  c.restore();
  if(cur!=='london'){c.strokeStyle=INK;c.lineWidth=lw(1.35);c.lineJoin='round';c.stroke(P.land)}
  /* 山、树、房子 */
  scr(c);const near=opts.map(p=>T.apply(p.xy)),sc=Math.pow(k,.42)*(W<600?.68:1);c.strokeStyle='rgba(75,49,32,.86)';c.fillStyle=PAPER;c.lineJoin='round';
  for(const d of P.deco){const [x,y]=T.apply([d[1],d[2]]);if(x<-30||y<-30||x>W+30||y>H+40)continue;const s=(d[0]==='m'?15:d[0]==='t'?11:9)*d[3]*sc;if(near.some(n=>Math.abs(n[0]-x)<30+s*.4&&y-n[1]<s+16&&y-n[1]>-34))continue;c.lineWidth=d[0]==='m'?1.15:.85;(d[0]==='m'?mountain:d[0]==='t'?treeAt:houseAt)(c,x,y,s,d[4])}
  /* 足迹 */
  if(cur==='scot'){const ps=D.places.filter(p=>p.route).map(p=>T.apply(proj([p.lng,p.lat])));c.fillStyle='rgba(120,48,34,.85)';let acc=0,side=1;for(let i=0;i<ps.length-1;i++){const [a,b]=[ps[i],ps[i+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<1)continue;const an=Math.atan2(b[1]-a[1],b[0]-a[0]),bend=Math.min(26,L*.13)*(i%2?1:-1);for(let t=11-acc;t<L;t+=11){const u=t/L,bb=Math.sin(u*Math.PI)*bend;side=-side;const x=a[0]+(b[0]-a[0])*u-Math.sin(an)*(bb+side*2.6),y=a[1]+(b[1]-a[1])*u+Math.cos(an)*(bb+side*2.6),r=an+Math.cos(u*Math.PI)*bend*Math.PI/L;c.save();c.translate(x,y);c.rotate(r);c.beginPath();c.ellipse(1.2,0,2.5,1.35,0,0,7);c.fill();c.beginPath();c.ellipse(-2.7,0,1.1,1,0,0,7);c.fill();c.restore();acc=L-t}}}
  /* 字 */
  const F='"IM Fell English","Palatino Linotype",Georgia,serif',fs=W<600?.72:1;c.textAlign='center';c.textBaseline='middle';
  const word=(t,lng,lat,rot,px,sp,col)=>{const [x,y]=T.apply(proj([lng,lat]));c.save();c.translate(x,y);c.rotate((rot||0)*Math.PI/180);c.font=`italic ${px*fs}px ${F}`;if('letterSpacing'in c)c.letterSpacing=sp*fs+'px';c.fillStyle=col;c.lineWidth=3;c.strokeStyle='rgba(243,229,196,.55)';c.strokeText(t,0,0);c.fillText(t,0,0);c.restore()};
  for(const l of S.lab)if(!near.some(n=>{const q=T.apply(proj([l[1],l[2]]));return Math.abs(n[0]-q[0])<66&&q[1]-n[1]<34&&q[1]-n[1]>-40}))word(l[0],l[1],l[2],0,15*Math.min(1.5,Math.sqrt(k)),4,'rgba(110,62,34,.72)');
  for(const l of S.sea)word(l[0],l[1],l[2],l[3],(/[a-z]/.test(l[0])?16:20)*Math.min(1.5,Math.sqrt(k)),/[a-z]/.test(l[0])?1.5:6,'rgba(75,49,32,.62)');
}
/* —— 图钉 —— */
function groups(){
  const R=W<600?22:27,left=opts.map((p,i)=>({p,i,s:T.apply(p.xy)})),out=[];
  while(left.length){const a=left.shift(),g=[a];for(let i=0;i<left.length;){if(!a.p.to&&!left[i].p.to&&Math.hypot(left[i].s[0]-a.s[0],left[i].s[1]-a.s[1])<R)g.push(left.splice(i,1)[0]);else i++}
    const x=d3.mean(g,d=>d.s[0]),y=d3.mean(g,d=>d.s[1]);out.push({x,y,ps:g.map(d=>d.p)})}
  return out}
function gname(ps){const c=ps[0].city;if(c&&ps.every(p=>p.city===c)&&opts.filter(p=>p.city===c).length*.55<=ps.length)return c;return ps[0].name.split(' · ')[0]+` 等 ${ps.length} 处`}
function pins(){
  if(!cur||!proj)return stat();
  opts=itemsOf(cur).map(p=>({...p,xy:proj([p.lng,p.lat])})).filter(p=>p.xy);
  place();stat();if(!busy)terrain()}
function place(){
  const box=q('#aPins');box.innerHTML='';const used=[];
  const gs=groups().sort((a,b)=>a.y-b.y);
  const size=W<600?25:36;
  for(const g of gs){g.many=g.ps.length>1;const best=g.ps.slice().sort((a,b)=>(b.ph||[]).length-(a.ph||[]).length)[0];g.best=best;g.n=g.ps[0].to?0:d3.sum(g.ps,p=>photosOf(p).length);g.name=g.many?gname(g.ps):g.ps[0].name;used.push([g.x-size*.55,g.y-size,g.x+size*.55,g.y+4])}
  for(const g of gs){
    const short=g.many?g.name:g.name.replace(/（.*）/,'').split(' · ').slice(-1)[0].length>7?g.name.split(' · ')[0]:g.name.replace(/（.*）/,'');
    const fw=W<600?10.5:13,lw=short.length*fw*(/^[\x00-\x7f]+$/.test(short)?.58:1)+10,lh=fw+6;
    const cand=[[g.x-lw/2,g.y+5],[g.x+size*.5,g.y-size*.62],[g.x-size*.5-lw,g.y-size*.62],[g.x-lw/2,g.y-size-lh],[g.x+8,g.y+1],[g.x-lw-8,g.y+1]];
    let pos=null;for(const [x,y] of cand){const r=[x,y,x+lw,y+lh];if(x<14||x+lw>W-14||y<14||y+lh>H-14)continue;if(used.some(u=>r[0]<u[2]&&r[2]>u[0]&&r[1]<u[3]&&r[3]>u[1]))continue;pos=[x,y];used.push(r);break}
    if(g.x<-20||g.x>W+20||g.y<-10||g.y>H+30)continue;
    const b=el(`<button class="apin${g.many?' many':''}${g.ps[0].to?' go':''}${g.ps[0].mine?' mine':''}" style="left:${g.x}px;top:${g.y}px" aria-label="${esc(g.name)}${g.n?`，${g.n} 张照片`:''}">${svg(g.best.g,size)}<i></i>${g.many?`<em>${g.ps.length}</em>`:''}</button>`);
    b.onclick=ev=>{ev.stopPropagation();if(picking)return choose(ev);g.ps[0].to?go(g.ps[0].to):open(g.many?{list:g.ps,name:g.name,at:proj.invert(T.invert([g.x,g.y]))}:g.ps[0])};
    b.onmouseenter=()=>{if(!pos){tip.textContent=g.name;tip.style.cssText=`display:block;left:${g.x}px;top:${g.y+8}px`}};b.onmouseleave=()=>tip.style.display='none';
    const tip=q('#aTip');box.append(b);
    if(pos)box.append(el(`<span class="albl${g.ps[0].to?' go':''}" style="left:${pos[0]}px;top:${pos[1]}px;width:${lw}px;font-size:${fw}px;line-height:${lh}px">${esc(short)}</span>`));
  }
  for(const [gl,lng,lat,s] of D.sheets[cur].gl){const [x,y]=T.apply(proj([lng,lat])),z=32*s*Math.pow(T.k,.35)*(W<600?.62:1);box.prepend(el(`<span class="adeco" style="left:${x}px;top:${y}px">${svg(gl,z)}</span>`))}
  if(pick){const [x,y]=T.apply(proj([pick.lng,pick.lat]));box.append(el(`<span class="apin temp" style="left:${x}px;top:${y}px">${svg('flag',36)}<i></i></span>`))}
  string();
}
function stat(){if(!D)return;const n=D.places.length+trips.filter(t=>t.lat!=null).length,ph=d3.sum(D.places,p=>photosOf(p).length);$('tStat').textContent=`${n} 个地标 · ${ph} 张照片 · 点地标看照片`}

/* —— 照片框 —— */
function string(){
  const s=q('#aStr'),card=q('#aCard');if(!openIt||card.hidden||W<700){s.innerHTML='';return}
  const at=openIt.at||[openIt.lng,openIt.lat],[x,y]=T.apply(proj(at)),wr=q('#aWrap').getBoundingClientRect(),r=card.getBoundingClientRect(),right=r.left-wr.left>x,cx=right?r.left-wr.left+16:r.right-wr.left-16,cy=r.top-wr.top+14,mx=(x+cx)/2,my=Math.max(y-8,cy)+26;
  s.innerHTML=`<path d="M${x+1.5} ${y-3}Q${mx} ${my+4} ${cx+1.5} ${cy+4}" stroke="rgba(50,25,10,.28)" stroke-width="2.4"/><path d="M${x} ${y-6}Q${mx} ${my} ${cx} ${cy}" stroke="${RED}" stroke-width="1.7"/><circle cx="${cx}" cy="${cy}" r="5.5" fill="${RED}"/><circle cx="${cx-1.6}" cy="${cy-1.8}" r="1.6" fill="#ec9f8c"/>`}
function dock(){
  const c=q('#aCard');c.style.cssText='';if(W<700){c.classList.add('low');return}c.classList.remove('low');
  const at=openIt.at||[openIt.lng,openIt.lat],[x,y]=T.apply(proj(at)),w=c.offsetWidth,h=c.offsetHeight,right=x<W/2||x-w-60<10;
  c.style.left=Math.max(16,Math.min(W-w-16,right?x+58:x-w-58))+'px';c.style.top=Math.max(16,Math.min(H-h-16,y-h*.42))+'px'}
let tok=0;
function close(){openIt=null;q('#aCard').hidden=true;string()}
async function open(p,keep){
  const my=++tok;openIt=p;const c=q('#aCard');
  if(p.list){
    c.innerHTML=`<button class="acx" aria-label="关闭">✕</button><h3>${esc(p.name)}</h3><p class="ad">${p.list.length} 个地标</p><div class="alist">${p.list.map((x,i)=>{const f=photosOf(x)[0];return`<button data-i="${i}"><span class="${f?'':'no'}">${f?`<img src="${f.th}" alt="" loading="lazy">`:svg(x.g,34)}</span><b>${esc(x.name)}</b></button>`}).join('')}</div>`;
    c.querySelectorAll('.alist button').forEach(b=>b.onclick=()=>open({...p.list[b.dataset.i],from:p,at:p.at}))
  }else{
    if(!(p.name in own)){own[p.name]=await kvGet('atlas:'+p.name)||[];if(my!==tok)return}
    const a=photosOf(p),n=noteOf(p),m=mineOf(p);
    c.innerHTML=`<button class="acx" aria-label="关闭">✕</button>${p.from?`<button class="abk">‹ ${esc(p.from.name)}</button>`:''}<h3>${esc(p.name)}</h3><p class="ad">${esc([p.en,p.date].filter(Boolean).join('  ·  '))}</p>${n?`<p class="an">${esc(n)}</p>`:''}<div class="agrid n${Math.min(a.length,3)}">${a.map((x,i)=>`<button data-i="${i}" style="--r:${((i*37)%7-3)*.45}deg" aria-label="看第 ${i+1} 张大图"><img src="${x.th}" alt="${esc(p.name)}" loading="lazy"></button>`).join('')}</div><div class="aw"></div><div class="aact">${p.mine?'':`<label>＋ 加照片<input type="file" accept="image/*" multiple hidden></label>`}<button class="aed">✎ 写一句</button>${m.hide&&m.hide.length?'<button class="ars">找回收起的照片</button>':''}</div><div class="aen" hidden><textarea placeholder="和谁去的、吃了什么、最难忘的是什么">${esc(n)}</textarea><button class="b g">保存</button></div>`;
    const save=o=>{const key=PM[p.name]||!p.al||!PM[p.al]?p.name:p.al;PM[key]={...(PM[key]||{}),...o};S.set('placeMine',PM);open(p,1);stat()};
    c.querySelectorAll('.agrid button').forEach(b=>b.onclick=()=>light(p,+b.dataset.i,save));
    if(p.from)c.querySelector('.abk').onclick=()=>open(p.from,1);
    const f=c.querySelector('input[type=file]');if(f)f.onchange=async()=>{const add=(await Promise.all([...f.files].map(big))).filter(Boolean),bad=f.files.length-add.length;own[p.name]=add.concat(own[p.name]);try{await kvSet('atlas:'+p.name,own[p.name])}catch(e){alert('没存下来，可能是浏览器空间满了')}if(bad)alert(`有 ${bad} 张打不开（iPhone 的 HEIC 格式要先转成 jpg）`);open(p,1);pins()};
    c.querySelector('.aed').onclick=()=>{const e=c.querySelector('.aen');e.hidden=!e.hidden;if(!e.hidden)e.querySelector('textarea').focus();dock();string()};
    c.querySelector('.aen button').onclick=()=>{const v=c.querySelector('textarea').value.trim();if(p.mine){const t=trips.find(t=>t.name===p.name&&t.lat===p.lat);if(t)t.note=v;tRender();open({...p,note:v},1)}else save({note:v})};
    if(c.querySelector('.ars'))c.querySelector('.ars').onclick=()=>save({hide:[]});
    if(!a.length){const w=c.querySelector('.aw'),t=WIKI_T[p.name];w.innerHTML=t?'<small>正在找图…</small>':'<small>还没有照片，点「加照片」放进来</small>';if(t)wikiPic(t).then(r=>{if(my!==tok)return;w.innerHTML=r?`<img src="${esc(r.src)}" alt="${esc(p.name)}"><small>电脑里没找到这里的照片，先放一张 <a href="${esc(r.page)}" target="_blank" rel="noopener">网上的图</a>${r.artist?' · '+esc(r.artist):''}${r.license?' · '+esc(r.license):''}</small>`:'<small>还没有照片，点「加照片」放进来</small>';const im=w.querySelector('img');if(im)im.onload=()=>{dock();string()};dock();string()})}
  }
  c.querySelector('.acx').onclick=close;c.hidden=false;if(!keep||W<700)c.scrollTop=0;dock();string();
}
function light(p,i,save){
  const a=photosOf(p);let box=q('#aLight');if(box)box.remove();
  box=el(`<div id="aLight" role="dialog" aria-label="大图"><button class="lx" aria-label="关闭">✕</button><button class="lp" aria-label="上一张">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="ln" aria-label="下一张">›</button></div>`);document.body.append(box);
  const im=box.querySelector('img'),cap=box.querySelector('figcaption'),
  show=n=>{i=(n+a.length)%a.length;im.src=a[i].src;im.alt=p.name;cap.innerHTML=`<span>${esc(p.name)} · ${i+1}/${a.length}</span>${a[i].c||a[i].own!=null||a[i].old?`<button>${a[i].c?'收起这张':'删掉这张'}</button>`:''}`;
    const b=cap.querySelector('button');if(b)b.onclick=async()=>{const x=a[i];if(x.c)save({hide:[...(mineOf(p).hide||[]),x.c]});else if(x.own!=null){own[p.name].splice(x.own,1);await kvSet('atlas:'+p.name,own[p.name]);open(p,1)}else save({img:undefined});end()}},
  key=e=>{if(e.key==='Escape')end();if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)},end=()=>{box.remove();document.removeEventListener('keydown',key)};
  document.addEventListener('keydown',key);box.onclick=e=>{if(e.target===box||e.target.className==='lx')end()};box.querySelector('.lp').onclick=()=>show(i-1);box.querySelector('.ln').onclick=()=>show(i+1);show(i);box.querySelector('.lx').focus()}

/* —— 选位置 —— */
function choose(ev){const r=q('#aWrap').getBoundingClientRect(),ll=proj.invert(T.invert([ev.clientX-r.left,ev.clientY-r.top]));if(!ll)return;pick={lng:+ll[0].toFixed(4),lat:+ll[1].toFixed(4)};M.pick=pick;picking=false;q('#aWrap').classList.remove('picking');$('tPick').textContent='📍 重新选位置';$('tPickMsg').textContent='位置选好了，填好名字点「点亮这个地方」';place()}

/* —— 换图 —— */
async function go(k){
  close();const my=go.t=(go.t||0)+1;q('#aLoad').hidden=false;
  try{if(!GEO[k]){const j=await (await fetch(k==='world'?'lib/world-50m.json':`atlas/geo-${k}.json?v=1`)).json();GEO[k]=k==='world'?topojson.feature(j,j.objects.countries||j.objects.land):j;if(k==='world'){GEO.world=topojson.merge(j,j.objects.countries.geometries)}}}
  catch(e){q('#aLoad').textContent='这张图没加载出来，刷新一下试试';return}
  if(my!==go.t)return;q('#aLoad').hidden=true;cur=k;S.set('atlas',k);
  document.querySelectorAll('#aTabs button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));layout()}
function layout(){
  const wr=q('#aWrap');W=wr.clientWidth;if(!W||!cur)return;H=W<700?Math.round(W*1.18):Math.min(780,Math.round(W*.68));wr.style.height=H+'px';
  const s=D.sheets[cur],b=s.b,pad=W<700?20:44;
  if(cur==='world')proj=d3.geoNaturalEarth1().rotate([-11,0]).fitExtent([[W<700?-W*.45:26,W<700?60:70],[W<700?W*1.45:W-26,H-(W<700?50:24)]],{type:'Sphere'});
  else{proj=d3.geoMercator().fitExtent([[pad,pad+(W<700?34:26)],[W-pad,H-pad]],{type:'MultiPoint',coordinates:[[b[0],b[1]],[b[2],b[3]],[b[0],b[3]],[b[2],b[1]]]})}
  geoPaths(cur);T=d3.zoomIdentity;
  q('#aCar').innerHTML=`<b>${esc(s.t)}</b><i>${esc(s.en)}</i>`;
  const m=W*.35,mh=H*.35;zoom=d3.zoom().scaleExtent([1,MAXK[cur]||10]).translateExtent([[-m*(cur==='world'?W<700?1.4:.1:1),-mh*(cur==='world'?.1:1)],[W+m*(cur==='world'?W<700?1.4:.1:1),H+mh*(cur==='world'?.1:1)]]).clickDistance(5)
    .filter(e=>!e.target.closest('#aCard,.actl')&&(e.type!=='wheel'||e.ctrlKey||wheelOn)&&!e.button&&!(e.type==='touchstart'&&e.touches.length<2&&T.k===1))
    .on('zoom',e=>{T=e.transform;const cv=q('#aCv'),t=cv._t||T,r=T.k/t.k;cv.style.transform=`translate(${T.x-t.x*r}px,${T.y-t.y*r}px) scale(${r})`;place();if(openIt&&!openIt.moved){dock();string()}clearTimeout(busy);busy=setTimeout(()=>{busy=null;terrain()},90)});
  const w=d3.select(wr);w.on('.zoom',null);w.node().__zoom=T;w.call(zoom).on('dblclick.zoom',null);
  w.on('click.pick',e=>{if(picking)choose(e);else if(!e.target.closest('#aCard,.apin,.actl')&&openIt)close()});
  pins()}
let wheelOn=false,started=false;
async function init(){
  if(started)return;started=true;const wr=q('#aWrap');
  try{D=await (await fetch('atlas/data.json?v=1')).json()}catch(e){started=false;q('#aLoad').textContent='地图没加载出来，刷新一下试试';return}
  q('#aTabs').innerHTML=ORDER.map(k=>`<button data-k="${k}">${esc(D.sheets[k].t)}</button>`).join('');q('#aTabs').onclick=e=>{const k=e.target.dataset.k;if(k)go(k)};
  wr.addEventListener('pointerdown',()=>wheelOn=true);wr.addEventListener('pointerleave',()=>wheelOn=false);
  const by=f=>d3.select(wr).transition().duration(280).call(zoom.scaleBy,f);q('#aIn').onclick=()=>by(1.8);q('#aOut').onclick=()=>by(1/1.8);q('#aFit').onclick=()=>d3.select(wr).transition().duration(400).call(zoom.transform,d3.zoomIdentity);
  let lw=0;new ResizeObserver(()=>{if(wr.clientWidth&&wr.clientWidth!==lw){lw=wr.clientWidth;const o=openIt;layout();if(o)open(o,1)}}).observe(wr);
  const qp=new URLSearchParams(location.search).get('place');let p=qp&&D.places.find(p=>p.name===qp||p.al===qp)||qp&&D.places.find(p=>p.name.includes(qp));
  const sh={'伦敦':'london','东京':'kanto','上海':'jiang'}[qp];
  if(document.fonts&&document.fonts.load)document.fonts.load('italic 20px "IM Fell English"').then(()=>cur&&terrain()).catch(()=>{});
  await go(sh||p&&p.s||(ORDER.includes(S.get('atlas',''))?S.get('atlas',''):'scot'));lw=wr.clientWidth;
  if(p&&!sh)open(p)}
return{init,pins(){if(!D)return;const m=M.pick;pick=m;pins()},place(){D&&place()},pick(){init();picking=true;q('#aWrap').classList.add('picking')},
  async fly(t){await init();const w=ORDER.filter(k=>k!=='world').filter(k=>inB(D.sheets[k].b,t)).sort((a,b)=>{const s=k=>{const b=D.sheets[k].b;return(b[2]-b[0])*(b[3]-b[1])};return s(a)-s(b)})[0]||'world';await go(w);open({...t,g:'flag',mine:1,ph:[]});q('#aWrap').scrollIntoView({block:'center',behavior:'smooth'})}}
})();
