// Staged screenshot scenes — real renders of the game's own code and state.
import {SPECIES} from "./config.js";
import {newGame,landFish} from "./world.js";
function stock(g,n){
 const picks=[0,4,5,6,9,10,11,16,17,19,23,25,28,30,33,7];
 for(let i=0;i<n;i++){const sp=SPECIES[picks[i%picks.length]];
  g.fight={sp,kg:+(sp.min+(sp.max-sp.min)*(.35+.05*i)).toFixed(2)};g.phase="fight";landFish(g)}
 g.banner=null;g.bannerT=0;g.phase="idle";
}
export function stage(name){
 const g=newGame("campaign",20261213);
 if(name==="title"){g.screen="title";g.t=4.2;g.phase="waiting";g.bobber={x:880,y:452};return g}
 g.screen="play";g.coins=1240;g.totalEarned=1860;g.day=3;g.dayLeft=96;g.weather=1;g.water=1;g.rod=2;g.bait=2;baitFix(g);
 stock(g,8);g.caughtToday=8;g.newToday=3;g.rareToday=2;g.earnedToday=412;g.castCount=14;g.lost=2;g.t=9.4;
 if(name==="play"){ // mid-fight: fish on the line, tension in the green
  const sp=SPECIES[11];g.phase="fight";
  g.fight={sp,kg:3.24,tension:.58,progress:.64,strain:0,reeling:true,tempo:2.2,pull:.3};
  g.bobber={x:880,y:470};g.message="Tide Runner on the line — hold SPACE to reel, keep tension in the green!";
  g.banner={sp:SPECIES[19],kg:2.41,value:486,isNew:true};g.bannerT=0;return g}
 if(name==="shop"){g.shopOpen=true;g.phase="waiting";g.bobber={x:900,y:438};
  g.message="Sold the morning creel — now spend it on a Frostglass Rod.";return g}
 if(name==="summary"){[1,2,3,5,8,9,10,12,13,15,16,18,19,21,24,25,27,29,30,32,33,34].forEach(id=>g.collection[id]=1);stock(g,7);g.screen="summary";g.over=true;g.day=7;g.totalEarned=2940;g.coins=1615;return g}
 return g;
}
function baitFix(g){g.baitCount=17}
