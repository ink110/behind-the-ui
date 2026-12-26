const paths={
library:'M3 4v16M7 4v16M11 5v15m4-15 4-1 3 15-4 1Z',
cards:'M5 16 2 5l13-3 1 4M7 9h14v12H7zM11 13h6m-6 4h3',
lab:'M9 3h6M10 3v6L3 19q-1 2 2 2h14q3 0 2-2L14 9V3M7 14h10',
projects:'M3 5h7l2 3h9v12H3zM8 14h8m-4-3v6',
record:'M4 20V5m0 15h17M9 16v-4m5 4V6m5 10V9',
search:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
arrow:'M4 12h16m-6-6 6 6-6 6',chev:'m9 6 6 6-6 6',back:'m15 6-6 6 6 6',close:'m6 6 12 12M6 18 18 6',
check:'m4 12 5 5L20 6',cloud:'M6 18a4 4 0 0 1-1-8 7 7 0 0 1 14-1 5 5 0 0 1 0 9M9 15l2 2 4-5',
save:'M4 4h13l3 3v13H4ZM8 4v6h8V4M8 20v-6h8v6',down:'M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4',
time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
star:'M6 3h12v18l-6-4-6 4Z',flip:'M3 10a9 9 0 0 1 16-4l2 3m0-6v6h-6M21 14a9 9 0 0 1-16 4l-2-3m0 6v-6h6',
play:'m7 4 13 8-13 8Z',up:'m6 15 6-6 6 6',edit:'m5 14 11-11 5 5-11 11-7 2zM14 5l5 5'};
function icon(k,size=18,fill=false){return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`}
