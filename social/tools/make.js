// Usage: node make.js pins OUT_DIR | node make.js reel ID OUT_DIR [snap times comma-separated]
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const {PINS,REELS}=require('./content.js');
(async()=>{const [mode,a,b,c]=process.argv.slice(2);const br=await chromium.launch();
 const p=await br.newPage({viewport:mode==='pins'?{width:1000,height:1500}:{width:1080,height:1920}});
 await p.goto('file://'+path.join(__dirname,'engine.html'));await p.addScriptTag({path:path.join(__dirname,'content.js')});await p.waitForTimeout(400);
 if(mode==='pins'){fs.mkdirSync(a,{recursive:true});
  for(const [i,pin] of PINS.entries()){await p.evaluate(i=>renderPin(PINS[i]),i);await p.waitForTimeout(30);
   await p.screenshot({path:`${a}/${String(i+1).padStart(2,'0')}-${pin.id}.jpg`,type:'jpeg',quality:90});}}
 else{const total=await p.evaluate(id=>setupReel(REELS.find(r=>r.id===id)),a);fs.mkdirSync(b,{recursive:true});
  if(c){for(const [i,t] of c.split(',').map(Number).entries()){await p.evaluate(t=>render(t),t);await p.screenshot({path:`${b}/snap${i}.jpg`,type:'jpeg',quality:80});}}
  else{const n=Math.round(total*30);for(let i=0;i<n;i++){await p.evaluate(t=>render(t),i/30);await p.screenshot({path:`${b}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}
   console.log(id=a,total.toFixed(1)+'s',n+' frames');}}
 await br.close();})();
