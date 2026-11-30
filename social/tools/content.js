// December 2026 content for Wallify: Pinterest pins and Instagram Reels.
// Frames: [x cm from centre, centre height cm, width cm, height cm, art colour, border]
const W = { beige: '#E9E2D8', sage: '#DCE1D6', blush: '#EBDDD2', blue: '#D9DEE3', sand: '#EFE6D8' };

const LAY = {
  grid: [[-46,180,40,50,0,0],[0,180,40,50,1,0],[46,180,40,50,2,0],[-46,124,40,50,3,0],[0,124,40,50,4,0],[46,124,40,50,5,0]],
  salon: [[-40.5,150,60,80,0,0],[14.5,175,40,30,1,1],[14.5,129,40,50,2,0],[55.5,160,30,40,3,1],[53,121.5,25,25,4,0]],
  line: [[-72,145,30,40,0,0],[-24,145,50,70,1,1],[29,145,40,50,2,0],[72,145,30,30,3,1]],
  pair: [[-31,150,55,75,0,0],[31,150,55,75,1,0]],
  trio: [[-52,145,45,60,2,1],[0,145,45,60,0,1],[52,145,45,60,1,1]],
  big: [[0,150,140,90,1,1]],
  bedTrio: [[-42,165,35,45,0,1],[0,165,35,45,2,1],[42,165,35,45,1,1]],
  bedPair: [[-27,168,45,60,3,0],[27,168,45,60,1,0]],
  sideGrid: [[-19,159,32,40,0,0],[19,159,32,40,1,0],[-19,113,32,40,2,0],[19,113,32,40,3,0]],
  sideBig: [[0,130,110,75,2,1]],
  tableGrid: [[-46,170,40,50,1,1],[0,170,40,50,0,1],[46,170,40,50,2,1],[-23,117,40,45,3,1],[23,117,40,45,5,1]],
  stairs: [[-110,172,35,45,0,0],[-55,201,40,50,1,1],[0,231,35,45,2,0]],
};
const SITE = 'https://calle-lab.github.io/wallify/';
const LINK = SITE + '?utm_source=pinterest&utm_medium=pin';

// ---------------- PINS ----------------
const PINS = [
  // layouts
  { id:'grid', board:'Gallery Wall Ideas', wall:W.beige, furniture:'sofa', frames:LAY.grid, head:'The Grid', sub:'Same frames, same gaps.<br>Calm and modern.', subLines:2,
    title:'Grid gallery wall above the sofa', desc:'The grid gallery wall: six identical frames with even 5–8 cm gaps. Calm, modern and easy to get right. Try the layout on a photo of your own wall with Wallify before you drill.', keys:'gallery wall, grid gallery wall, living room wall decor, wall art ideas' },
  { id:'salon', board:'Gallery Wall Ideas', wall:W.beige, furniture:'sofa', frames:LAY.salon, head:'The Salon wall', sub:'Mixed sizes, even gaps,<br>a loose outer edge.', subLines:2,
    title:'Salon style gallery wall layout', desc:'A salon gallery wall mixes sizes and frame colours but keeps the gaps even. Start with the biggest piece and build around it. Plan it on your real wall with Wallify.', keys:'salon wall, gallery wall layout, eclectic gallery wall, wall decor' },
  { id:'line', board:'Gallery Wall Ideas', wall:W.sage, furniture:'sofa', frames:LAY.line, head:'The Line', sub:'Different sizes, centres<br>on one invisible line.', subLines:2,
    title:'Gallery wall with centres on one line', desc:'Hang different sized frames with their centres on one horizontal line at about 145 cm. Simple, tidy and great above a long sofa.', keys:'gallery wall ideas, picture hanging, sofa wall decor, frame layout' },
  { id:'pair', board:'Gallery Wall Ideas', wall:W.blush, furniture:'sofa', frames:LAY.pair, head:'The Pair', sub:'Two big pieces beat<br>five small ones.', subLines:2,
    title:'Two large prints above the sofa', desc:'Two large matching prints side by side make a calm, confident wall. Keep 5–8 cm between them and centre the pair over the sofa.', keys:'large wall art, pair of prints, living room art, minimalist wall' },
  { id:'trio', board:'Gallery Wall Ideas', wall:W.sage, furniture:'sofa', frames:LAY.trio, head:'The Trio', sub:'Three in a row:<br>the easiest win.', subLines:2,
    title:'Three frames in a row above the sofa', desc:'Three identical frames in a row is the easiest gallery wall there is. Odd numbers feel balanced. Keep the gaps equal.', keys:'three frames, triptych wall art, sofa wall ideas, wall art set' },
  { id:'statement', board:'Gallery Wall Ideas', wall:W.blue, furniture:'sofa', frames:LAY.big, head:'One statement piece', sub:'About ⅔ of the sofa width.',
    title:'One big statement artwork above the sofa', desc:'One large artwork about two thirds of the sofa width looks intentional and calm. Hang the centre at about 145 cm.', keys:'statement art, large canvas, living room wall art, art above sofa' },
  { id:'bed-trio', board:'Gallery Wall Ideas', wall:W.blush, furniture:'bed', frames:LAY.bedTrio, head:'Above the bed', sub:'Three small frames,<br>within ⅔ of the bed.', subLines:2,
    title:'Gallery wall above the bed', desc:'Above the bed, keep the art within about two thirds of the bed width and 15–25 cm above the headboard. Three small frames work beautifully.', keys:'bedroom wall decor, art above bed, bedroom gallery wall' },
  { id:'side-grid', board:'Gallery Wall Ideas', wall:W.blue, furniture:'sideboard', frames:LAY.sideGrid, head:'Above a sideboard', sub:'A grid of four,<br>centred on the furniture.', subLines:2,
    title:'Grid of four frames above a sideboard', desc:'A 2×2 grid centred above a sideboard is a classic. Leave 15–25 cm between the furniture and the lowest frames.', keys:'sideboard styling, console wall decor, dining room wall art' },
  // tips
  { id:'tip-height', board:'Art Hanging Tips', wall:W.beige, furniture:'sofa', frames:LAY.pair, head:'How high above<br>the sofa?', headLines:2, fix:'15–25 cm above the sofa back.',
    guides:[{type:'v',x:-80,y1:85,y2:112,label:'15–25 cm'}],
    title:'How high to hang art above a sofa', desc:'Leave 15–25 cm (6–10 in) between the top of the sofa and the bottom of the frames. Too high is the most common mistake.', keys:'how high to hang art, art above sofa, hanging pictures tips' },
  { id:'tip-145', board:'Art Hanging Tips', wall:W.sand, furniture:'sofa', frames:LAY.big, head:'The 145 cm rule', fix:'Centre of the art at eye level:<br>about 145 cm (57 in).',
    guides:[{type:'h',x1:-150,x2:150,y:150,lx:-150,label:''}],
    title:'Hang art at eye level: the 145 cm rule', desc:'Galleries hang art with the centre at about 145 cm (57 in) from the floor. Use it for every wall and the room instantly feels calmer.', keys:'eye level art, picture hanging height, 57 inch rule' },
  { id:'tip-gaps', board:'Art Hanging Tips', wall:W.sage, furniture:'sofa', frames:LAY.pair, head:'Mind the gap', fix:'Keep 5–8 cm (2–3 in)<br>between frames.',
    title:'Spacing between frames in a gallery wall', desc:'Keep 5–8 cm (2–3 in) between frames so the group reads as one piece. Wider gaps make the art look like it is floating apart.', keys:'gallery wall spacing, frame spacing, how far apart to hang pictures' },
  { id:'tip-twothirds', board:'Art Hanging Tips', wall:W.blush, furniture:'sofa', frames:LAY.big, head:'The ⅔ rule', fix:'Art ≈ ⅔ of the<br>furniture width.',
    title:'The 2/3 rule for art above furniture', desc:'Art above a sofa, bed or sideboard looks best at about two thirds of the furniture width. Too small looks lost on the wall.', keys:'art size above sofa, 2/3 rule, wall art size guide' },
  { id:'tip-bed', board:'Art Hanging Tips', wall:W.beige, furniture:'bed', frames:LAY.bedPair, head:'Art above the bed', fix:'15–25 cm above the headboard.',
    guides:[{type:'v',x:-60,y1:110,y2:138,label:'15–25 cm'}],
    title:'How high to hang art above a bed', desc:'Hang art 15–25 cm above the headboard and keep it within the bed width. Two medium prints are an easy win.', keys:'art above bed, bedroom art height, headboard wall decor' },
  { id:'tip-side', board:'Art Hanging Tips', wall:W.blue, furniture:'sideboard', frames:LAY.sideBig, head:'Above a sideboard', fix:'Slightly narrower than the<br>sideboard, 15–25 cm above it.',
    title:'Art above a sideboard: size and height', desc:'Choose art slightly narrower than the sideboard and hang it 15–25 cm above the top so it connects with the furniture.', keys:'sideboard decor, art above console, entryway wall' },
  { id:'tip-stairs', board:'Art Hanging Tips', wall:W.sand, furniture:'stairs', frames:LAY.stairs, head:'Stairway gallery', fix:'Follow the angle of the steps.',
    title:'How to hang a staircase gallery wall', desc:'On the stairs, follow the angle of the steps and keep the same height above each step. Even gaps keep it tidy.', keys:'staircase gallery wall, stairway wall decor, hallway art' },
  { id:'tip-odds', board:'Art Hanging Tips', wall:W.sage, furniture:'sofa', frames:LAY.trio, head:'The rule of odds', fix:'Groups of 3 or 5 feel<br>more natural than 2 or 4.',
    title:'Rule of odds for gallery walls', desc:'Groups of three or five feel more natural to the eye than even numbers. The exception: a matching pair.', keys:'rule of odds decor, gallery wall tips, interior design rules' },
  // cheat sheets
  { id:'cheat', board:'Art Hanging Tips', cheat:[['145 cm','Centre of the art from the floor','Eye level, about 57 in'],['15–25 cm','Above a sofa, bed or sideboard','6–10 in'],['5–8 cm','Between frames','2–3 in'],['⅔','Of the furniture width','For art above furniture'],['1–2','Frame colours','Keeps a mix calm']], head:'Gallery wall<br>cheat sheet',
    title:'Gallery wall cheat sheet: every measurement', desc:'Save this: 145 cm to the centre, 15–25 cm above furniture, 5–8 cm between frames, art about 2/3 of the furniture width. Or let Wallify do the math.', keys:'gallery wall measurements, picture hanging guide, cheat sheet' },
  { id:'checklist', board:'Art Hanging Tips', cheat:[['1','Measure the wall','Width and height'],['2','Plan the layout first','On paper or in Wallify'],['3','Mark the centre line','145 cm from the floor'],['4','Hang the biggest piece','Then build outwards'],['5','Level and step back','Before the next hole']], head:'Before you<br>drill a hole',
    title:'Checklist before hanging a gallery wall', desc:'Five steps before you drill: measure, plan the layout, mark the centre line, hang the biggest piece first, level and step back.', keys:'how to hang a gallery wall, hanging pictures checklist, diy wall' },
  // promo
  { id:'promo-1', board:'Wallify', wall:W.beige, furniture:'sofa', frames:LAY.salon, head:'See it on your wall<br>before you drill', headLines:2, sub:'Wallify · free on the App Store',
    title:'Plan your gallery wall on your own wall', desc:'Take a photo of your wall, add your art and see layouts that fit, in true size. Wallify is free on the App Store.', keys:'gallery wall app, wall planner app, interior design app' },
  { id:'promo-2', board:'Wallify', wall:W.sage, furniture:'bed', frames:LAY.bedPair, head:'No more extra<br>holes in the wall', headLines:2, sub:'Plan it in Wallify first',
    title:'Stop guessing where to hang your art', desc:'Wallify shows the art on a photo of your real wall and tells you exactly where every nail goes.', keys:'picture hanging app, gallery wall planner, wall art layout' },
  { id:'promo-3', board:'Wallify', wall:W.blue, furniture:'sideboard', frames:LAY.sideGrid, head:'Your wall.<br>Perfectly arranged.', headLines:2, sub:'Wallify · free on the App Store',
    title:'Wallify: gallery wall designer for iPhone', desc:'Grid, salon, line or pair: Wallify generates layouts that fit your wall and shows them in AR at true size.', keys:'gallery wall designer, iphone app, home decor app' },
  { id:'promo-4', board:'Wallify', wall:W.blush, furniture:'table', frames:LAY.tableGrid, head:'Exact nail positions,<br>measured for you', headLines:2, sub:'Wallify · free on the App Store',
    title:'Know exactly where every nail goes', desc:'Wallify gives you a hanging guide with exact measurements from the floor and the wall edge. No guessing.', keys:'hanging guide, picture hanging measurements, gallery wall app' },
  // rooms
  { id:'room-living', board:'Gallery Wall Ideas', wall:W.sand, furniture:'sofa', frames:LAY.grid, head:'Living room<br>gallery wall idea', headLines:2,
    title:'Living room gallery wall idea', desc:'A six frame grid above the sofa: calm, symmetrical and easy to hang. Keep the bottom row 15–25 cm above the sofa.', keys:'living room wall decor, gallery wall above couch, wall art ideas' },
  { id:'room-bed', board:'Gallery Wall Ideas', wall:W.sage, furniture:'bed', frames:LAY.bedPair, head:'Bedroom<br>wall idea', headLines:2,
    title:'Bedroom wall decor idea above the bed', desc:'Two matching prints above the headboard. Calm, balanced and perfect for a bedroom.', keys:'bedroom wall decor, above bed decor, bedroom art' },
  { id:'room-dining', board:'Gallery Wall Ideas', wall:W.beige, furniture:'table', frames:LAY.tableGrid, head:'Dining room<br>gallery wall', headLines:2,
    title:'Dining room gallery wall idea', desc:'A five frame gallery wall above the dining table. Hang it a little lower than usual so it connects with the table.', keys:'dining room wall decor, dining room art, gallery wall ideas' },
  { id:'room-stairs', board:'Gallery Wall Ideas', wall:W.blue, furniture:'stairs', frames:LAY.stairs, head:'Hallway &<br>stairs idea', headLines:2,
    title:'Staircase gallery wall idea', desc:'Three frames climbing with the stairs. Keep the same height above each step and equal gaps.', keys:'stairs decor, hallway gallery wall, staircase art' },
  // seasonal
  { id:'holiday-1', board:'Gallery Wall Ideas', wall:W.blush, furniture:'sofa', frames:LAY.trio, head:'Holiday wall<br>refresh', headLines:2, sub:'Guests coming? Fix the<br>empty wall first.', subLines:2,
    title:'Holiday home refresh: fix the empty wall', desc:'Guests coming over for the holidays? A simple trio above the sofa makes the whole room feel finished.', keys:'holiday home decor, christmas living room, home refresh' },
  { id:'holiday-2', board:'Gallery Wall Ideas', wall:W.sand, furniture:'table', frames:LAY.tableGrid, head:'Ready for the<br>holiday dinner', headLines:2,
    title:'Dining room wall before the holiday dinner', desc:'Make the dining room feel finished before the holiday dinner with a simple gallery wall above the table.', keys:'christmas dining room, holiday table decor, dining room wall' },
  { id:'newyear-1', board:'Gallery Wall Ideas', wall:W.sage, furniture:'sofa', frames:LAY.salon, head:'New year,<br>new wall', headLines:2, sub:'4 layouts to try in 2027',
    title:'New year, new wall: gallery wall ideas for 2027', desc:'Start the year with a wall you love. Grid, salon, line or pair: try them all on your own wall with Wallify.', keys:'new year home refresh, 2027 decor trends, gallery wall ideas' },
  { id:'newyear-2', board:'Gallery Wall Ideas', wall:W.beige, furniture:'bed', frames:LAY.bedTrio, head:'Fresh start:<br>the bedroom wall', headLines:2,
    title:'Bedroom refresh for the new year', desc:'A fresh bedroom wall for the new year: three small frames above the bed, within two thirds of the bed width.', keys:'bedroom refresh, new year decor, bedroom wall ideas' },
];

// ---------------- REELS ----------------
const move = (lay, dy = 0, dx = 0, scale = 1) => lay.map(f => [f[0] * (dx || 1), f[1] + dy, f[2] * scale, f[3] * scale, f[4], f[5]]);
const REELS = [
  { id:'sofa-height', hook:{text:'How high should<br>art hang above<br>a sofa?', pill:'Most people get this wrong', scene:{wall:W.beige, furniture:'sofa', frames:[]}},
    slides:[
      { dur:4.2, wall:W.beige, furniture:'sofa', frames:LAY.pair, framesFrom:move(LAY.pair,48), moveAt:1.5, head:'Too high?', bad:{text:'Floating',x:62,y:225}, badAt:.5, fix:'15–25 cm above the sofa back.', fixAt:2.4,
        guides:[{type:'v',x:-80,y1:85,y2:112,label:'15–25 cm'}], guideAt:2.4 },
      { dur:3.6, wall:W.beige, furniture:'sofa', frames:LAY.big, enter:'fly', head:'Centre at eye level', fix:'About 145 cm to the middle.', fixAt:1.4,
        guides:[{type:'h',x1:-150,x2:150,y:150,label:''}], guideAt:1.4 },
    ], outro:'Wallify measures<br>it for you.' },
  { id:'above-bed', hook:{text:'Gallery wall<br>above the bed?<br>Do this.', pill:'Save for your bedroom 📌'},
    slides:[
      { dur:4.2, wall:W.blush, furniture:'bed', frames:LAY.bedTrio, framesFrom:[[-95,190,22,28,0,1],[0,175,22,28,2,1],[95,190,22,28,1,1]], moveAt:1.5, head:'Keep it within ⅔', bad:{text:'Too spread out',x:20,y:230}, badAt:.5, fix:'15–25 cm above the headboard.', fixAt:2.4 },
      { dur:3.4, wall:W.blush, furniture:'bed', frames:LAY.bedPair, enter:'fly', head:'Or go big with two', sub:'Two prints = a calm bedroom.' },
    ], outro:'Try both on your<br>own wall.' },
  { id:'holiday', hook:{text:'Guests coming<br>over? 🎄<br>Fix the empty<br>wall first.', size:96, scene:{wall:W.sand, furniture:'sofa', frames:[]}},
    slides:[
      { dur:3.8, wall:W.sand, furniture:'sofa', frames:LAY.trio, enter:'pop', popAt:.9, head:'Empty → finished', sub:'Three frames, ten minutes.' },
      { dur:3.8, wall:W.sand, furniture:'table', frames:LAY.tableGrid, enter:'pop', popAt:.7, head:'Dining room too', sub:'Ready for the holiday dinner.' },
    ], outro:'Plan it tonight.<br>Hang it tomorrow.' },
  { id:'sideboard', hook:{text:'Styling the wall<br>above a<br>sideboard', pill:'2 ways that always work'},
    slides:[
      { dur:3.4, wall:W.blue, furniture:'sideboard', frames:LAY.sideGrid, enter:'fly', head:'A grid of four', sub:'Centred on the furniture.' },
      { dur:4.0, wall:W.blue, furniture:'sideboard', frames:LAY.sideBig, framesFrom:[[0,125,45,32,2,1]], moveAt:1.3, head:'Or one big piece', bad:{text:'Too small',x:35,y:150}, badAt:.4, fix:'Slightly narrower than the sideboard.', fixAt:2.3 },
    ], outro:'See both on your<br>wall in Wallify.' },
  { id:'mixing-frames', hook:{text:'Mixing frames<br>without chaos:<br>3 rules'},
    slides:[
      { dur:3.4, wall:W.sage, furniture:'sofa', frames:LAY.salon, enter:'fly', num:1, head:'Max 2 frame colours', sub:'Black + oak is a safe pair.' },
      { dur:3.6, wall:W.sage, furniture:'sofa', frames:LAY.salon, framesFrom:[[-55,150,60,80],[24,185,40,30],[20,122,40,50],[75,165,30,40],[63,112,25,25]], moveAt:1.0, num:2, head:'Same gaps everywhere', fix:'5–8 cm between all frames.', fixAt:2.0 },
      { dur:3.4, wall:W.sage, furniture:'sofa', frames:[LAY.salon[0]], enter:'pop', popAt:.5, num:3, head:'Start with the biggest', sub:'Hang it first, build around it.' },
    ], outro:'Or let Wallify<br>arrange it.' },
  { id:'rule-of-odds', hook:{text:'Why 3 frames<br>often beat 2'},
    slides:[
      { dur:3.2, wall:W.beige, furniture:'sofa', frames:LAY.trio, enter:'fly', head:'Groups of 3 feel balanced', hs:72 },
      { dur:3.2, wall:W.beige, furniture:'sofa', frames:LAY.salon, enter:'fly', head:'5 works for a salon wall', hs:72 },
      { dur:3.2, wall:W.beige, furniture:'sofa', frames:LAY.pair, enter:'fly', head:'Exception: a matching pair', hs:72 },
    ], outro:'Try 2, 3 or 5<br>on your own wall.' },
  { id:'stairs', hook:{text:'Gallery wall on<br>the stairs?<br>Follow the steps.'},
    slides:[
      { dur:4.6, wall:W.sand, furniture:'stairs', frames:LAY.stairs, enter:'fly', head:'Follow the angle', fix:'Same height above every step.', fixAt:2.2 },
    ], outro:'Wallify works on<br>any wall.' },
  { id:'new-year', hook:{text:'New year,<br>new wall ✨'},
    slides:[
      { dur:2.4, wall:W.sage, furniture:'sofa', frames:LAY.grid, enter:'fly', head:'The Grid' },
      { dur:2.4, wall:W.blush, furniture:'sofa', frames:LAY.salon, enter:'fly', head:'The Salon' },
      { dur:2.4, wall:W.blue, furniture:'sofa', frames:LAY.line, enter:'fly', head:'The Line' },
      { dur:2.4, wall:W.sand, furniture:'sofa', frames:LAY.pair, enter:'fly', head:'The Pair' },
    ], outro:'Which one is<br>your 2027 wall?' },
];
if (typeof module !== 'undefined') module.exports = { PINS, REELS, LINK, SITE };
