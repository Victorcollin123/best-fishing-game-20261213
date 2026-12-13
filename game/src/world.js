import {SPECIES,WATERS,RODS,BAITS,WEATHERS,QUESTS,RIVALS,DAY_SECONDS} from "./config.js";
import {mulberry,clamp} from "./rng.js";

export function newGame(mode="campaign",seed=20261213){
 const rnd=mulberry(seed);
 const g={mode,seed,rnd,screen:"title",day:1,dayLeft:DAY_SECONDS,coins:80,earned:0,totalEarned:0,
  water:0,rod:0,bait:1,baitCount:12,weather:0,phase:"idle", // idle|charging|cast|waiting|bite|fight|caught
  power:0,powerDir:1,bobber:{x:760,y:430},biteAt:0,biteWindow:0,hooked:null,fight:null,
  creel:[],log:[],collection:{},caughtToday:0,newToday:0,rareToday:0,bigToday:0,earnedToday:0,
  quests:QUESTS.map(q=>({...q,done:false,claimed:false})),rivals:RIVALS.map(r=>({name:r[0],score:120+Math.floor(rnd()*500)})),
  message:"Choose a season, then cast your first line.",banner:null,bannerT:0,shopOpen:false,helpOpen:false,
  fish:[],t:0,castCount:0,lost:0,best:null,over:false,muted:false,selectedMode:0};
 seedFish(g); return g;
}
export function seedFish(g){
 g.fish=[];const pool=SPECIES.filter(s=>s.water===g.water);
 for(let i=0;i<16;i++){const sp=pool[Math.floor(g.rnd()*pool.length)];
  g.fish.push({sp,x:380+g.rnd()*840,y:470+g.rnd()*270,vx:(g.rnd()<.5?-1:1)*(.15+g.rnd()*.35),ph:g.rnd()*6.28,size:.7+g.rnd()*.9});}
}
export function luck(g){return RODS[g.rod].luck+BAITS[g.bait].luck+WEATHERS[g.weather].luck}
export function pickSpecies(g){
 const pool=SPECIES.filter(s=>s.water===g.water),L=luck(g);
 const weights=pool.map(s=>Math.pow(.42,s.rarity)*(1+L*(1+s.rarity*2.2)));
 let sum=weights.reduce((a,b)=>a+b,0),r=g.rnd()*sum;
 for(let i=0;i<pool.length;i++){r-=weights[i];if(r<=0)return pool[i]} return pool[0];
}
export function startCharge(g){if(g.phase!=="idle")return;g.phase="charging";g.power=0;g.powerDir=1;g.message="Release to cast — farther water, deeper fish."}
export function releaseCast(g){
 if(g.phase!=="charging")return null;
 if(g.baitCount<=0){g.phase="idle";g.message="Out of bait! Open the tackle shop (B) and restock.";return "nobait"}
 g.baitCount--;g.castCount++;g.phase="waiting";
 const dist=.35+.65*g.power;g.bobber={x:430+dist*760,y:392+dist*46};
 g.biteAt=g.t+(2.2+g.rnd()*4.5)/WEATHERS[g.weather].bite;g.hooked=null;
 g.message=`Cast ${Math.round(dist*38)} m into ${WATERS[g.water].name}. Watch the bobber…`;
 return "cast";
}
export function update(g,dt){
 g.t+=dt;if(g.bannerT>0)g.bannerT-=dt;
 for(const f of g.fish){f.x+=f.vx;f.ph+=dt*3;if(f.x<360)f.vx=Math.abs(f.vx);if(f.x>1240)f.vx=-Math.abs(f.vx)}
 if(g.screen!=="play"||g.over)return;
 if(g.mode!=="endless"){g.dayLeft-=dt;if(g.dayLeft<=0){endDay(g);return}}
 if(g.phase==="charging"){g.power+=g.powerDir*dt*1.4;if(g.power>1){g.power=1;g.powerDir=-1}if(g.power<0){g.power=0;g.powerDir=1}}
 if(g.phase==="waiting"&&g.t>=g.biteAt){g.phase="bite";g.biteWindow=g.t+1.15;g.hooked=pickSpecies(g);g.message="BITE! Strike now — SPACE or click!";return "bite"}
 if(g.phase==="bite"&&g.t>g.biteWindow){g.phase="idle";g.hooked=null;g.lost++;g.message="It slipped the hook… cast again.";return "lost"}
 if(g.phase==="fight"&&g.fight){const f=g.fight;
  f.pull=Math.sin(g.t*f.tempo)*.5+Math.sin(g.t*f.tempo*2.7+1.3)*.3; // fish surges
  f.tension=clamp(f.tension+(f.reeling?.8:-.55)*dt+f.pull*dt*(.45+f.sp.fight*.35),0,1.15);
  const inGreen=f.tension>.32&&f.tension<.78;
  f.progress=clamp(f.progress+(inGreen?.13*RODS[g.rod].power/(0.7+f.sp.fight*.45):f.tension>=1?-.12:.01)*dt,0,1);
  f.strain=f.tension>=1?f.strain+dt:Math.max(0,f.strain-dt*1.5);
  if(f.strain>.85){g.phase="idle";g.fight=null;g.lost++;g.message="The line snapped under the strain!";return "snap"}
  if(f.progress>=1)return landFish(g);
 }
 return null;
}
export function strike(g){
 if(g.phase==="bite"){const sp=g.hooked;const kg=+(sp.min+Math.pow(g.rnd(),1.6)*(sp.max-sp.min)).toFixed(2);
  g.phase="fight";g.fight={sp,kg,tension:.55,progress:.12,strain:0,reeling:false,tempo:1.1+sp.fight*1.3,pull:0};
  g.message=`Hooked! Keep tension in the green — hold to reel, release to give line.`;return "hooked"}
 if(g.phase==="idle")startCharge(g);
 return null;
}
export function landFish(g){
 const{sp,kg}=g.fight;const value=Math.max(3,Math.round(kg*sp.price*(1+sp.rarity*.35)));
 const isNew=!g.collection[sp.id];g.collection[sp.id]=(g.collection[sp.id]||0)+1;
 const rec={sp,kg,value,day:g.day,isNew};g.creel.push(rec);g.log.unshift(rec);g.log=g.log.slice(0,9);
 g.caughtToday++;if(isNew)g.newToday++;if(sp.rarity>=2)g.rareToday++;if(kg>5)g.bigToday++;
 if(!g.best||kg>g.best.kg)g.best=rec;
 g.phase="caught";g.banner={sp,kg,value,isNew};g.bannerT=3.2;g.fight=null;g.hooked=null;
 g.message=`${sp.name} — ${kg.toFixed(2)} kg, worth ${value} coins.${isNew?" New species for the collection!":""}`;
 checkQuests(g);return "caught";
}
export function sellCreel(g){
 if(!g.creel.length){g.message="The creel is empty — land a fish first.";return 0}
 const sum=g.creel.reduce((a,r)=>a+r.value,0);g.coins+=sum;g.earnedToday+=sum;g.totalEarned+=sum;g.creel=[];
 g.message=`Sold the creel for ${sum} coins. The day was worth it.`;checkQuests(g);return sum;
}
export function questProgress(g,q){
 return q.kind==="catch"?g.caughtToday:q.kind==="rare"?g.rareToday:q.kind==="earn"?g.earnedToday:q.kind==="new"?g.newToday:g.bigToday;
}
export function checkQuests(g){
 for(const q of g.quests){if(!q.done&&questProgress(g,q)>=q.goal){q.done=true;g.coins+=q.reward;g.message=`Quest complete: ${q.text} (+${q.reward} coins)`;return q}}
 return null;
}
export function buyRod(g,i){const r=RODS[i];if(i<=g.rod||g.coins<r.cost)return false;g.coins-=r.cost;g.rod=i;g.message=`Bought the ${r.name}. Stronger line, luckier water.`;return true}
export function buyBait(g,i){const b=BAITS[i];if(g.coins<b.cost*5)return false;g.coins-=b.cost*5;g.bait=i;g.baitCount+=5;g.message=`Bought 5 × ${b.name}.`;return true}
export function travel(g,i){if(g.totalEarned<WATERS[i].unlock&&g.coins<WATERS[i].unlock){g.message=`${WATERS[i].name} unlocks at ${WATERS[i].unlock} coins earned.`;return false}
 g.water=i;g.phase="idle";seedFish(g);g.message=`Now fishing ${WATERS[i].name}. ${WATERS[i].desc}`;return true}
export function endDay(g){
 sellCreelSilent(g);
 for(const r of g.rivals)r.score+=Math.floor(g.rnd()*420);
 const lastDay=(g.mode==="campaign"&&g.day>=7)||g.mode==="daily"||g.mode==="trophy";
 if(lastDay){g.over=true;g.screen="summary"}
 else{g.day++;g.dayLeft=DAY_SECONDS;g.weather=Math.floor(g.rnd()*WEATHERS.length);
  g.caughtToday=0;g.newToday=0;g.rareToday=0;g.bigToday=0;g.earnedToday=0;
  g.quests=QUESTS.map(q=>({...q,done:false,claimed:false}));g.phase="idle";
  g.message=`Day ${g.day} — ${WEATHERS[g.weather].name} over ${WATERS[g.water].name}.`;}
}
function sellCreelSilent(g){const sum=g.creel.reduce((a,r)=>a+r.value,0);g.coins+=sum;g.totalEarned+=sum;g.earnedToday+=sum;g.creel=[]}
export function score(g){return g.totalEarned+g.caughtToday*10+Object.keys(g.collection).length*75+(g.best?Math.round(g.best.kg*20):0)}
export function board(g){return[{name:"You — the Gilded Creel",score:score(g),you:true},...g.rivals].sort((a,b)=>b.score-a.score)}
