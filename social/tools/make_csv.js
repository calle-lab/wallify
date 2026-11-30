// Writes the Pinterest bulk-upload CSV: one pin per day at 18:00 UTC (19:00 in Sweden).
// Usage: node make_csv.js MONTH_DIR FIRST_DATE  (e.g. 2026-12 2026-12-02)
const fs=require('fs');const {PINS,LINK,SITE}=require('./content.js');
const [month,first]=process.argv.slice(2);
const ORDER=['grid','tip-height','promo-1','salon','cheat','room-living','tip-145','line','holiday-1','pair','tip-gaps','room-bed','promo-2','trio','tip-twothirds','holiday-2','statement','checklist','room-dining','tip-bed','bed-trio','promo-3','tip-side','side-grid','room-stairs','tip-stairs','promo-4','tip-odds','newyear-1','newyear-2'];
const q=v=>'"'+String(v).replace(/"/g,'""')+'"';
const rows=[['Title','Media URL','Pinterest board','Thumbnail','Description','Link','Publish date','Keywords']];
const d0=new Date(first+'T18:00:00Z');
ORDER.forEach((id,day)=>{const i=PINS.findIndex(p=>p.id===id);const p=PINS[i];
  const file=`${String(i+1).padStart(2,'0')}-${id}.jpg`;const d=new Date(d0.getTime()+day*86400000);
  rows.push([p.title,`${SITE}social/${month}/pins/${file}`,p.board,'',p.desc,LINK,d.toISOString().slice(0,19),p.keys]);});
fs.writeFileSync(`${__dirname}/../${month}/pinterest-${month}.csv`,rows.map(r=>r.map(q).join(',')).join('\n')+'\n');
console.log(rows.length-1,'pins');
