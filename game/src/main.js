import {MODES} from "./config.js";
import {newGame,update,startCharge,releaseCast,strike,sellCreel,buyRod,buyBait,travel} from "./world.js";
import {render} from "./render.js";
import {stage} from "./shots.js";
import {sfx,toggleMute} from "./audio.js";
const canvas=document.getElementById("game"),ctx=canvas.getContext("2d");
const shot=new URLSearchParams(location.search).get("shot");
let g=shot?stage(shot):newGame();
let last=performance.now();
function start(){const m=MODES[g.selectedMode];
 const seed=m.id==="daily"?Number(new Date().toISOString().slice(0,10).replaceAll("-","")):20261213+Math.floor(Math.random()*99999);
 g=newGame(m.id,seed);g.screen="play";sfx.splash()}
function press(){
 if(g.screen==="title"){start();return}
 if(g.screen==="summary"){g=newGame();return}
 if(g.shopOpen||g.helpOpen)return;
 if(g.phase==="bite"){if(strike(g)==="hooked")sfx.reel();return}
 if(g.phase==="fight"){g.fight.reeling=true;return}
 if(g.phase==="caught"){g.phase="idle";g.banner=null;startCharge(g);sfx.cast();return}
 if(g.phase==="idle"){startCharge(g);sfx.cast()}
}
function release(){
 if(g.screen!=="play")return;
 if(g.phase==="charging"){const r=releaseCast(g);if(r==="cast")sfx.splash();if(r==="nobait")sfx.fail()}
 if(g.phase==="fight"&&g.fight)g.fight.reeling=false;
}
addEventListener("keydown",e=>{
 if(e.repeat)return;const k=e.key.toLowerCase();
 if(k==="m"&&e.shiftKey){g.muted=toggleMute();return}
 if(k===" "){e.preventDefault();press();return}
 if(g.screen==="title"&&["1","2","3","4"].includes(k)){g.selectedMode=Number(k)-1;sfx.click();return}
 if(g.screen==="summary"&&k==="enter"){g=newGame();return}
 if(g.screen!=="play")return;
 if(k==="j"){g.journalOpen=!g.journalOpen;sfx.click()}
 else if(k==="b"){g.shopOpen=!g.shopOpen;sfx.click()}
 else if(k==="p"||k==="escape"){if(g.journalOpen)g.journalOpen=false;else if(g.shopOpen)g.shopOpen=false;else g.helpOpen=!g.helpOpen}
 else if(k==="s"){if(sellCreel(g))sfx.coin()}
 else if(k==="r"&&g.shopOpen){if(buyRod(g,g.rod+1))sfx.coin();else sfx.fail()}
 else if(g.shopOpen&&"qwety".includes(k)){if(buyBait(g,"qwety".indexOf(k)))sfx.coin();else sfx.fail()}
 else if(["1","2","3","4","5","6"].includes(k)&&!g.shopOpen){if(travel(g,Number(k)-1))sfx.splash();else sfx.fail()}
});
addEventListener("keyup",e=>{if(e.key===" ")release()});
canvas.addEventListener("mousedown",e=>{
 const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*1280/r.width,y=(e.clientY-r.top)*800/r.height;
 if(g.screen==="title"){for(let i=0;i<4;i++){const mx=140+i*262;if(x>mx&&x<mx+242&&y>206&&y<324){if(g.selectedMode===i)start();else{g.selectedMode=i;sfx.click()}return}}start();return}
 press();
});
addEventListener("mouseup",release);
function frame(now){
 const dt=Math.min(.05,(now-last)/1000);last=now;
 if(!shot){const ev=update(g,dt);
  if(ev==="bite")sfx.bite();if(ev==="caught")sfx.catch(g.banner?g.banner.sp.rarity:0);
  if(ev==="snap"||ev==="lost")sfx.fail();
  if(g.phase==="caught"&&g.bannerT<=0){g.phase="idle";g.banner=null}}
 render(ctx,g);requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
