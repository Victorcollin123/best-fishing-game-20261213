import {SPECIES,WATERS,RODS,BAITS,WEATHERS,RARITY,RARITY_COL,MODES} from "./config.js";
import {questProgress,board,score} from "./world.js";
import {clamp} from "./rng.js";
const W=1280,H=800;
function rr(c,x,y,w,h,r=10){c.beginPath();c.roundRect(x,y,w,h,r)}
function panel(c,x,y,w,h,title){c.fillStyle="rgba(8,38,48,.88)";rr(c,x,y,w,h,12);c.fill();c.strokeStyle="rgba(255,210,61,.55)";c.lineWidth=1.5;c.stroke();
 if(title){c.fillStyle="#ffd23d";c.font="bold 13px Georgia";c.textAlign="left";c.fillText(title.toUpperCase(),x+12,y+20)}}
function txt(c,s,x,y,size=14,col="#eaf6f2",bold=false,align="left"){c.fillStyle=col;c.font=`${bold?"bold ":""}${size}px Georgia`;c.textAlign=align;c.fillText(s,x,y)}
export function drawFish(c,x,y,s,col,flip=1,alpha=1){c.save();c.translate(x,y);c.scale(flip*s,s);c.globalAlpha=alpha;
 c.fillStyle=col;c.beginPath();c.moveTo(-26,0);c.quadraticCurveTo(-8,-14,16,-9);c.quadraticCurveTo(30,0,16,9);c.quadraticCurveTo(-8,14,-26,0);c.fill();
 c.beginPath();c.moveTo(-24,0);c.lineTo(-40,-13);c.lineTo(-36,0);c.lineTo(-40,13);c.closePath();c.fill();
 c.fillStyle="rgba(255,255,255,.35)";c.beginPath();c.moveTo(-4,-8);c.quadraticCurveTo(4,-18,12,-8);c.closePath();c.fill();
 c.fillStyle="#10222a";c.beginPath();c.arc(18,-2,2.6,0,7);c.fill();c.restore()}
function scene(c,g,x,y,w,h,full=false){
 const wat=WATERS[g.water],t=g.t;
 const sky=c.createLinearGradient(0,y,0,y+h*.55);sky.addColorStop(0,wat.sky[0]);sky.addColorStop(1,wat.sky[1]);
 c.fillStyle=sky;c.fillRect(x,y,w,h*.55);
 // sun / moon + clouds + birds
 c.fillStyle=g.weather===5?"#f4f0ff":"#fff3b0";c.beginPath();c.arc(x+w*.82,y+h*.16,34,0,7);c.fill();
 c.fillStyle="rgba(255,243,176,.35)";c.beginPath();c.arc(x+w*.82,y+h*.16,52,0,7);c.fill();
 c.fillStyle="rgba(255,255,255,.85)";
 for(let i=0;i<5;i++){const cx=x+((i*197+t*6)%(w+160))-80,cy=y+34+i*26;
  c.beginPath();c.ellipse(cx,cy,52,15,0,0,7);c.ellipse(cx+34,cy+4,38,12,0,0,7);c.fill()}
 c.strokeStyle="rgba(20,50,60,.7)";c.lineWidth=2;
 for(let i=0;i<6;i++){const bx=x+90+i*95+Math.sin(t+i)*8,by=y+52+((i*37)%70);c.beginPath();c.moveTo(bx-9,by);c.quadraticCurveTo(bx,by-7,bx+2,by);c.quadraticCurveTo(bx+6,by-7,bx+13,by);c.stroke()}
 // hills
 c.fillStyle="rgba(38,110,90,.55)";c.beginPath();c.moveTo(x,y+h*.55);
 for(let i=0;i<=8;i++)c.lineTo(x+w*i/8,y+h*.55-38-Math.abs(Math.sin(i*1.7+g.water))*74);
 c.lineTo(x+w,y+h*.55);c.closePath();c.fill();
 c.fillStyle="rgba(24,84,74,.75)";c.beginPath();c.moveTo(x,y+h*.55);
 for(let i=0;i<=8;i++)c.lineTo(x+w*i/8,y+h*.55-14-Math.abs(Math.cos(i*2.1+g.water))*42);
 c.lineTo(x+w,y+h*.55);c.closePath();c.fill();
 // water
 const wg=c.createLinearGradient(0,y+h*.55,0,y+h);wg.addColorStop(0,wat.shallow);wg.addColorStop(1,wat.deep);
 c.fillStyle=wg;c.fillRect(x,y+h*.55,w,h*.45);
 c.strokeStyle="rgba(255,255,255,.4)";c.lineWidth=2;
 for(let r=0;r<7;r++){c.beginPath();for(let i=0;i<=40;i++){const px=x+w*i/40,py=y+h*(.58+r*.06)+Math.sin(t*2+i*.7+r)*3;i?c.lineTo(px,py):c.moveTo(px,py)}c.stroke()}
 // underwater fish (mapped into scene)
 for(const f of g.fish){const fx=x+((f.x-340)/920)*w,fy=y+h*.62+((f.y-450)/320)*h*.32+Math.sin(f.ph)*5;
  if(fx>x+20&&fx<x+w-20)drawFish(c,fx,fy,f.size*.85,f.sp.colour,f.vx>0?1:-1,.82)}
 // buoys, lily pads, bubbles, depth markers (v2 density)
 for(let i=0;i<4;i++){const ux=x+w*(.38+i*.17),uy=y+h*.585+Math.sin(t*2+i*1.7)*3;
  c.fillStyle=i%2?"#ffd23d":"#e03d3d";c.beginPath();c.arc(ux,uy,7,0,7);c.fill();
  c.fillStyle="#fff";c.fillRect(ux-7,uy-2,14,4);txt(c,`${10+i*10}m`,ux,uy+20,10,"rgba(255,255,255,.85)",true,"center")}
 c.fillStyle="rgba(46,140,80,.85)";
 for(let i=0;i<9;i++){const lx=x+30+((i*131)%Math.max(60,w-60)),ly=y+h*(.63+(i%3)*.1);
  c.beginPath();c.ellipse(lx,ly,20,7,.3,0,7);c.fill();
  if(i%3===0){c.fillStyle="#ff9ad5";c.beginPath();c.arc(lx+8,ly-5,5,0,7);c.fill();c.fillStyle="rgba(46,140,80,.85)"}}
 c.strokeStyle="rgba(255,255,255,.55)";c.lineWidth=1.2;
 for(let i=0;i<26;i++){const bx2=x+((i*97+t*14)%w),by2=y+h*.96-((i*53+t*30)%(h*.34));
  c.beginPath();c.arc(bx2,by2,2+(i%3),0,7);c.stroke()}
 // landmark: lighthouse on the bay, pines elsewhere
 const lx2=x+w*.93,ly2=y+h*.55;
 if(g.water===1){c.fillStyle="#e8e2d4";c.fillRect(lx2-13,ly2-118,26,118);
  c.fillStyle="#c94d3d";c.fillRect(lx2-13,ly2-96,26,20);c.fillRect(lx2-13,ly2-56,26,20);
  c.fillStyle="#2d3a4a";c.fillRect(lx2-16,ly2-134,32,16);c.fillStyle="#ffe98a";c.fillRect(lx2-8,ly2-130,16,9);
  c.fillStyle="rgba(255,233,138,.28)";c.beginPath();c.moveTo(lx2-8,ly2-126);c.lineTo(lx2-190,ly2-70);c.lineTo(lx2-190,ly2-30);c.closePath();c.fill()}
 else{for(let i=0;i<5;i++){const px2=x+w*(.86+i*.03),ph=54+((i*23)%38);
   c.fillStyle="#1d5a44";c.beginPath();c.moveTo(px2,ly2-ph);c.lineTo(px2-16,ly2);c.lineTo(px2+16,ly2);c.closePath();c.fill();
   c.fillStyle="#5a3a1d";c.fillRect(px2-3,ly2-8,6,10)}}
 // reeds
 c.strokeStyle="#2d7a4d";c.lineWidth=3;
 for(let i=0;i<26;i++){const rx=x+8+i*(w/25)+Math.sin(i*7)*5,rh=44+((i*29)%46);
  c.beginPath();c.moveTo(rx,y+h*.58);c.quadraticCurveTo(rx+Math.sin(t+i)*4,y+h*.58-rh*.6,rx+Math.sin(t*1.3+i)*7,y+h*.58-rh);c.stroke();
  if(i%4===0){c.fillStyle="#7a4d2d";c.fillRect(rx-3,y+h*.58-rh,6,16)}}
 // boat + angler (left of scene)
 const bx=x+w*.16,by=y+h*.60+Math.sin(t*1.6)*4;
 c.fillStyle="#8a5a2d";c.beginPath();c.moveTo(bx-78,by);c.lineTo(bx+88,by);c.lineTo(bx+58,by+34);c.lineTo(bx-48,by+34);c.closePath();c.fill();
 c.fillStyle="#a8743d";c.fillRect(bx-78,by-8,166,10);
 c.fillStyle="#c94d3d";c.fillRect(bx-30,by-24,34,18); // creel box
 c.strokeStyle="#5a3a1d";c.strokeRect(bx-30,by-24,34,18);
 // angler
 c.fillStyle="#2d5a8a";c.fillRect(bx+18,by-58,20,38);c.fillStyle="#e8b88a";c.beginPath();c.arc(bx+28,by-70,13,0,7);c.fill();
 c.fillStyle="#ffd23d";c.beginPath();c.ellipse(bx+28,by-80,24,7,0,0,7);c.fill();c.fillRect(bx+16,by-92,24,13);
 c.strokeStyle="#e8b88a";c.lineWidth=7;c.beginPath();c.moveTo(bx+34,by-48);c.lineTo(bx+62,by-34);c.stroke();
 // rod + line
 const tipX=bx+150,tipY=by-118-(g.phase==="fight"?26:0)+Math.sin(t*2)*3;
 c.strokeStyle="#4a2d14";c.lineWidth=4;c.beginPath();c.moveTo(bx+58,by-32);c.quadraticCurveTo(bx+112,by-84,tipX,tipY);c.stroke();
 if(g.phase!=="idle"&&g.phase!=="charging"){
  const bob=full?g.bobber:{x:x+((g.bobber.x-340)/920)*w,y:y+h*.60};
  const fy=g.phase==="fight"?y+h*.74:bob.y;
  c.strokeStyle="rgba(255,255,255,.9)";c.lineWidth=1.6;c.beginPath();c.moveTo(tipX,tipY);
  c.quadraticCurveTo((tipX+bob.x)/2,Math.min(tipY,fy)-24,bob.x,fy);c.stroke();
  if(g.phase==="fight"&&g.fight){drawFish(c,bob.x,fy,1.5,g.fight.sp.colour,-1,1);
   c.fillStyle="rgba(255,255,255,.8)";for(let i=0;i<8;i++){c.beginPath();c.arc(bob.x-40+i*12,fy-18-Math.abs(Math.sin(t*6+i))*16,3.5,0,7);c.fill()}}
  else{c.fillStyle="#e03d3d";c.beginPath();c.arc(bob.x,bob.y,8,0,7);c.fill();c.fillStyle="#fff";c.beginPath();c.arc(bob.x,bob.y-4,5,Math.PI,0);c.fill();
   c.strokeStyle="rgba(255,255,255,.7)";c.beginPath();c.ellipse(bob.x,bob.y+4,20+Math.sin(t*4)*5,6,0,0,7);c.stroke();
   if(g.phase==="bite"){txt(c,"!",bob.x,bob.y-22,34,"#ffd23d",true,"center")}}
 }
 if(g.weather===1){c.strokeStyle="rgba(200,230,255,.55)";c.lineWidth=1.5;
  for(let i=0;i<70;i++){const rx=x+((i*83+t*260)%w),ry=y+((i*57+t*420)%h);c.beginPath();c.moveTo(rx,ry);c.lineTo(rx-5,ry+14);c.stroke()}}
}
function hud(c,g){
 c.fillStyle="#082630";c.fillRect(0,0,W,54);c.fillStyle="#ffd23d";c.fillRect(0,54,W,3);
 txt(c,"🎣 THE GILDED CREEL",16,36,24,"#ffd23d",true);
 const mins=Math.max(0,Math.floor(g.dayLeft/60)),secs=Math.max(0,Math.floor(g.dayLeft%60));
 const items=[`Day ${g.day}${g.mode==="campaign"?" / 7":""}`,`⏳ ${g.mode==="endless"?"∞":mins+":"+String(secs).padStart(2,"0")}`,
  `${WEATHERS[g.weather].icon} ${WEATHERS[g.weather].name}`,`🪙 ${g.coins} coins`,`🐟 caught ${g.caughtToday} today`,
  `🧺 creel ${g.creel.length}`,`★ score ${score(g)}`];
 let x=330;for(const s of items){txt(c,s,x,35,16,"#eaf6f2",true);x+=s.length*9.2+26}
}
function leftPanel(c,g){
 panel(c,12,68,252,640,"Waters · tackle · quests");
 let y=98;txt(c,"SIX WATERS  (1–6 to travel)",24,y,12,"#8ad6c4",true);y+=8;
 WATERS.forEach((w,i)=>{y+=22;const open=g.totalEarned>=w.unlock||g.coins>=w.unlock;
  if(i===g.water){c.fillStyle="rgba(255,210,61,.22)";rr(c,20,y-16,236,22,6);c.fill()}
  txt(c,`${i+1}. ${w.name}`,26,y,14,i===g.water?"#ffd23d":open?"#eaf6f2":"#7a97a3",i===g.water);
  txt(c,open?"open":`${w.unlock}🪙`,252,y,12,"#8ad6c4",false,"right")});
 y+=34;txt(c,"TACKLE  (B = shop)",24,y,12,"#8ad6c4",true);y+=24;
 txt(c,`Rod: ${RODS[g.rod].name}`,24,y,14);y+=22;
 txt(c,`Bait: ${BAITS[g.bait].name} × ${g.baitCount}`,24,y,14);y+=22;
 txt(c,`Luck bonus: +${Math.round((RODS[g.rod].luck+BAITS[g.bait].luck+WEATHERS[g.weather].luck)*100)}% rare`,24,y,13,"#8ad6c4");
 y+=36;txt(c,"TODAY'S QUESTS",24,y,12,"#8ad6c4",true);
 for(const q of g.quests){y+=27;const p=Math.min(questProgress(g,q),q.goal);
  txt(c,q.done?"✓":"○",24,y,15,q.done?"#6fe08a":"#ffd23d",true);
  txt(c,q.text,44,y,13,q.done?"#6fe08a":"#eaf6f2");
  txt(c,`${p}/${q.goal} +${q.reward}🪙`,252,y,11,"#8ad6c4",false,"right");
  c.fillStyle="rgba(255,255,255,.15)";rr(c,44,y+5,150,5,3);c.fill();
  c.fillStyle="#6fe08a";rr(c,44,y+5,150*p/q.goal,5,3);c.fill();y+=11}
 y+=16;txt(c,"BITE FORECAST",24,y,12,"#8ad6c4",true);
 WEATHERS.forEach((w,i)=>{const cx=36+i*40,cy=y+22;
  c.fillStyle=i===g.weather?"rgba(255,210,61,.3)":"rgba(255,255,255,.07)";rr(c,cx-17,cy-15,34,30,7);c.fill();
  txt(c,w.icon,cx,cy+2,15,i===g.weather?"#ffd23d":"#b8d4da",true,"center");
  txt(c,`×${w.bite.toFixed(2).replace("0.",".")}`,cx,cy+13,8,"#8ad6c4",false,"center")});
 const nx=WATERS.find(w=>g.totalEarned<w.unlock&&g.coins<w.unlock);
 y+=58;txt(c,nx?`NEXT: ${nx.name.replace("The ","")}`:"ALL SIX WATERS OPEN ★",24,y,11,"#ffd23d",true);
 if(nx){c.fillStyle="rgba(255,255,255,.15)";rr(c,24,y+7,228,7,4);c.fill();
  c.fillStyle="#ffd23d";rr(c,24,y+7,228*Math.min(1,Math.max(g.totalEarned,g.coins)/nx.unlock),7,4);c.fill();
  txt(c,`${Math.max(g.totalEarned,g.coins)} / ${nx.unlock}🪙 earned`,252,y,11,"#8ad6c4",false,"right")}
}
function rightPanel(c,g){
 panel(c,1016,68,252,640,"Catch log · collection · board");
 let y=98;txt(c,`CREEL VALUE ${g.creel.reduce((a,r)=>a+r.value,0)}🪙  (S = sell)`,1028,y,12,"#8ad6c4",true);y+=10;
 if(!g.log.length){y+=24;txt(c,"No fish yet — cast a line!",1028,y,13,"#7a97a3")}
 for(const r of g.log.slice(0,6)){y+=32;drawFish(c,1052,y-5,.62,r.sp.colour,1,1);
  txt(c,r.sp.name,1084,y-2,13,RARITY_COL[r.sp.rarity],true);
  txt(c,`${r.kg.toFixed(2)} kg · ${r.value}🪙${r.isNew?" · NEW!":""}`,1084,y+14,11,"#b8d4da")}
 y+=36;const found=Object.keys(g.collection).length;
 txt(c,`SPECIES COLLECTION  ${found} / 36`,1028,y,12,"#8ad6c4",true);y+=12;
 SPECIES.forEach((s,i)=>{const cx=1036+(i%9)*26,cy=y+16+Math.floor(i/9)*26;
  c.fillStyle=g.collection[s.id]?"rgba(255,210,61,.25)":"rgba(255,255,255,.07)";rr(c,cx-11,cy-11,22,22,5);c.fill();
  if(g.collection[s.id])drawFish(c,cx,cy,.34,s.colour,1,1);else txt(c,"?",cx,cy+5,13,"#5a7a86",true,"center")});
 y+=132;txt(c,"SEASON BOARD",1028,y,12,"#8ad6c4",true);
 board(g).forEach((r,i)=>{y+=22;txt(c,`${i+1}. ${r.name}`,1028,y,13,r.you?"#ffd23d":"#eaf6f2",r.you);
  txt(c,String(r.score),1256,y,13,"#8ad6c4",true,"right")});
 y+=36;txt(c,g.best?`Best: ${g.best.sp.name} ${g.best.kg.toFixed(2)} kg`:"Best fish: —",1028,y,13,"#ffd23d",true);
 y+=20;txt(c,`Casts ${g.castCount} · lost ${g.lost} · rare today ${g.rareToday}`,1028,y,13,"#b8d4da");
 y+=16;RARITY.forEach((rn,i)=>{const n=Object.keys(g.collection).filter(id=>SPECIES[id].rarity===i).length;
  const tot=SPECIES.filter(sp=>sp.rarity===i).length,cx=1028+i*48;
  c.fillStyle="rgba(255,255,255,.08)";rr(c,cx,y-11,44,24,6);c.fill();
  txt(c,`${n}/${tot}`,cx+22,y+1,11,RARITY_COL[i],true,"center");
  txt(c,rn.slice(0,4),cx+22,y+11,8,"#8ad6c4",false,"center")});
}
function centre(c,g){
 c.save();rr(c,276,68,728,640,14);c.clip();scene(c,g,276,68,728,640);c.restore();
 c.strokeStyle="rgba(255,210,61,.55)";c.lineWidth=1.5;rr(c,276,68,728,640,14);c.stroke();
 txt(c,`${WATERS[g.water].name} — ${WATERS[g.water].desc}`,640,96,17,"#ffffff",true,"center");
 // bite meter + sonar chips (v2)
 panel(c,288,108,196,54,"");txt(c,`BITE ×${WEATHERS[g.weather].bite.toFixed(2)} ${WEATHERS[g.weather].icon}`,300,130,14,"#ffd23d",true);
 c.fillStyle="rgba(255,255,255,.18)";rr(c,300,138,172,9,5);c.fill();
 c.fillStyle="#6fe08a";rr(c,300,138,172*Math.min(1,WEATHERS[g.weather].bite/1.5),9,5);c.fill();
 txt(c,`luck +${Math.round((RODS[g.rod].luck+BAITS[g.bait].luck+WEATHERS[g.weather].luck)*100)}% rare`,300,158,11,"#b8d4da");
 panel(c,796,108,196,54,"");txt(c,"SONAR · FISH BELOW",808,130,13,"#8ad6c4",true);
 g.fish.slice(0,7).forEach((f,i)=>drawFish(c,824+i*24,146,.42,f.sp.colour,f.vx>0?1:-1,.95));
 txt(c,`${g.fish.length} shoaling · creel ${g.creel.length}/12`,808,158,11,"#b8d4da");
 // meter
 const mx=396,mw=488,my=648;
 if(g.phase==="charging"){panel(c,mx-12,my-34,mw+24,58,"Cast power");
  c.fillStyle="rgba(255,255,255,.18)";rr(c,mx,my,mw,16,8);c.fill();
  const gr=c.createLinearGradient(mx,0,mx+mw,0);gr.addColorStop(0,"#6fe08a");gr.addColorStop(.7,"#ffd23d");gr.addColorStop(1,"#ff6a4d");
  c.fillStyle=gr;rr(c,mx,my,mw*g.power,16,8);c.fill();txt(c,"release to cast!",640,my-12,14,"#ffd23d",true,"center")}
 if(g.phase==="fight"&&g.fight){panel(c,mx-12,my-66,mw+24,96,`Reeling: ${g.fight.sp.name} · ${g.fight.kg.toFixed(2)} kg`);
  c.fillStyle="rgba(255,80,60,.5)";rr(c,mx,my-18,mw,16,8);c.fill();
  c.fillStyle="#3ddc74";rr(c,mx+mw*.32,my-18,mw*.46,16,4);c.fill();
  const tx=mx+mw*clamp(g.fight.tension,0,1);c.fillStyle="#fff";c.fillRect(tx-3,my-24,6,28);
  txt(c,"TENSION — keep the needle in the green · hold SPACE to reel",640,my-34,12,"#fff",true,"center");
  c.fillStyle="rgba(255,255,255,.18)";rr(c,mx,my+8,mw,10,5);c.fill();
  c.fillStyle="#ffd23d";rr(c,mx,my+8,mw*g.fight.progress,10,5);c.fill();
  txt(c,`landed ${Math.round(g.fight.progress*100)}%`,640,my+26,12,"#ffd23d",true,"center")}
 if(g.phase==="bite")txt(c,"★ BITE! STRIKE NOW ★",640,300,40,"#ffd23d",true,"center");
 if(g.banner&&g.bannerT>0){panel(c,440,240,400,150,"");
  drawFish(c,640,292,1.7,g.banner.sp.colour,1,1);
  txt(c,g.banner.sp.name,640,340,26,RARITY_COL[g.banner.sp.rarity],true,"center");
  txt(c,`${RARITY[g.banner.sp.rarity]} · ${g.banner.kg.toFixed(2)} kg · ${g.banner.value} coins${g.banner.isNew?" · NEW SPECIES!":""}`,640,366,16,"#fff",true,"center")}
}
function footer(c,g){
 c.fillStyle="#082630";c.fillRect(0,720,W,80);c.fillStyle="#ffd23d";c.fillRect(0,720,W,3);
 txt(c,g.message,24,752,18,"#ffffff",true);
 txt(c,"SPACE/click: cast · strike · hold to reel   B shop   J journal   S sell creel   1–6 waters   P help   Shift+M mute",24,780,14,"#8ad6c4");
}
function shop(c,g){
 c.fillStyle="rgba(4,24,32,.72)";c.fillRect(0,0,W,H);panel(c,290,90,700,600,"Tackle shop — what the day was worth, spent well");
 let y=140;txt(c,"RODS  (click or R to buy next)",320,y,14,"#8ad6c4",true);
 RODS.forEach((r,i)=>{y+=34;if(i===g.rod){c.fillStyle="rgba(255,210,61,.2)";rr(c,312,y-20,656,28,7);c.fill()}
  txt(c,`${r.name}  —  power ×${r.power}, luck +${Math.round(r.luck*100)}%`,324,y,16,i===g.rod?"#ffd23d":"#eaf6f2",i===g.rod);
  txt(c,i===g.rod?"equipped":i<g.rod?"owned":`${r.cost}🪙`,956,y,15,"#8ad6c4",true,"right")});
 y+=48;txt(c,"BAIT  (keys Q W E T Y buy 5)",320,y,14,"#8ad6c4",true);
 BAITS.forEach((b,i)=>{y+=34;if(i===g.bait){c.fillStyle="rgba(255,210,61,.2)";rr(c,312,y-20,656,28,7);c.fill()}
  txt(c,`${"QWETY"[i]}  ${b.name}  —  luck +${Math.round(b.luck*100)}%`,324,y,16,i===g.bait?"#ffd23d":"#eaf6f2",i===g.bait);
  txt(c,`${b.cost*5}🪙 / 5`,956,y,15,"#8ad6c4",true,"right")});
 y+=44;txt(c,`Creel holds ${g.creel.length} fish worth ${g.creel.reduce((a,r)=>a+r.value,0)} coins — press S to sell, B/Esc to close. Coins: ${g.coins}🪙`,640,y,16,"#fff",true,"center");
 y+=18;g.creel.slice(0,12).forEach((r,i)=>{const cx=372+i*48;
  c.fillStyle="rgba(255,210,61,.14)";rr(c,cx-21,y-14,42,34,7);c.fill();
  drawFish(c,cx,y,.55,r.sp.colour,1,1);txt(c,`${r.value}🪙`,cx,y+16,9,"#ffd23d",true,"center")});
 const nr=RODS[g.rod+1];y+=44;
 if(nr){txt(c,g.coins>=nr.cost?`★ You can afford the ${nr.name} (${nr.cost}🪙) — press R`:`Next rod ${nr.name}: ${g.coins} / ${nr.cost}🪙`,640,y,14,"#8ad6c4",true,"center");
  c.fillStyle="rgba(255,255,255,.15)";rr(c,440,y+8,400,8,4);c.fill();
  c.fillStyle="#ffd23d";rr(c,440,y+8,400*Math.min(1,g.coins/nr.cost),8,4);c.fill()}
}
function title(c,g){
 scene(c,g,0,0,W,H,true);
 c.fillStyle="rgba(6,32,42,.45)";c.fillRect(0,0,W,H);
 txt(c,"THE GILDED CREEL",640,108,72,"#ffd23d",true,"center");
 txt(c,"36 species · 6 waters · 6 rods · 5 baits · 6 weathers · 6 daily quests · a season board of rivals",640,144,20,"#ffffff",true,"center");
 txt(c,"Cast, strike, and keep the tension needle in the green. Fill the creel, sell the day, unlock deeper water.",640,172,17,"#dff3ee",false,"center");
 MODES.forEach((m,i)=>{const x=140+i*262,y=206;panel(c,x,y,242,118,"");
  if(i===g.selectedMode){c.strokeStyle="#ffd23d";c.lineWidth=3;rr(c,x,y,242,118,12);c.stroke()}
  txt(c,`${i+1}`,x+20,y+38,26,"#ffd23d",true);txt(c,m.name,x+52,y+36,19,"#fff",true);
  m.desc.split(" · ").forEach((s,j)=>txt(c,"· "+s,x+20,y+64+j*20,13,"#b8d4da"))});
 // contents panels
 const panels=[["THE COLLECTION","36 fish, common to legendary","Glass Minnow → Cinder Leviathan","Every catch counted & logged","Journal (J) maps every water"],
  ["THE WATERS","Willowmere Pond to the Starless Deep","Rain, mist, golden hour, starlight","Deeper water, stranger fish","Sonar shows the shoal below"],
  ["THE SHOP","Rods, bait and a creel to sell","Quests pay coins every day","What the day was worth, in gold","Golden Midge tempts legends"],
  ["THE BOARD","Five rivals fish the same season","Beat Mara the Patient","Biggest fish takes Trophy Hour","Season ledger keeps the score"]];
 panels.forEach((p,i)=>{const x=80+i*292,y=560;panel(c,x,y,272,150,p[0]);
  p.slice(1).forEach((s,j)=>txt(c,s,x+16,y+48+j*25,13.5,"#eaf6f2"));
  if(i===0)drawFish(c,x+210,y+118,.9,"#ffd23d",1,1)});
 txt(c,"Press 1–4 or click a season, then SPACE to start fishing",640,366,22,"#ffd23d",true,"center");
 [6,11,19,25,30,35].forEach((id,i)=>{const sp=SPECIES[id],x=150+i*196;
  panel(c,x-84,392,168,86,"");drawFish(c,x,424,.95,sp.colour,1,1);
  txt(c,sp.name,x,456,13,RARITY_COL[sp.rarity],true,"center");
  txt(c,`${RARITY[sp.rarity]} · up to ${sp.max} kg`,x,472,11,"#b8d4da",false,"center")});
 txt(c,"SPACE cast / strike / reel · B shop · S sell · 1–6 waters · P help",640,742,16,"#ffffff",true,"center");
}
function summary(c,g){
 scene(c,g,0,0,W,H,true);c.fillStyle="rgba(6,32,42,.62)";c.fillRect(0,0,W,H);
 txt(c,"THE SEASON LEDGER",640,84,52,"#ffd23d",true,"center");
 panel(c,90,116,520,584,"What the days were worth");
 let y=162;const rows=[["Coins earned (all season)",g.totalEarned+"🪙"],["Coins in purse",g.coins+"🪙"],
  ["Fish in the log",g.log.length+" shown"],["Species discovered",Object.keys(g.collection).length+" / 36"],
  ["Casts made",g.castCount],["Fish lost",g.lost],
  ["Best fish",g.best?`${g.best.sp.name} ${g.best.kg.toFixed(2)} kg`:"—"],["Final score",score(g)],["Waters fished","Gullharbour Bay"],["Season","Seven-Day Season · Day 7"]];
 for(const r of rows){txt(c,r[0],120,y,16,"#b8d4da");txt(c,String(r[1]),580,y,16,"#fff",true,"right");y+=28}
 y+=8;txt(c,"RECENT CATCHES",120,y,13,"#8ad6c4",true);
 for(const r of g.log.slice(0,4)){y+=25;drawFish(c,146,y-5,.6,r.sp.colour,1,1);
  txt(c,`${r.sp.name} · ${r.kg.toFixed(2)} kg · ${r.value}🪙`,182,y,15,RARITY_COL[r.sp.rarity],true)}
 panel(c,650,116,540,584,"Collection & season board");
 SPECIES.forEach((s,i)=>{const cx=690+(i%6)*82,cy=178+Math.floor(i/6)*52;
  c.fillStyle=g.collection[s.id]?"rgba(255,210,61,.22)":"rgba(255,255,255,.06)";rr(c,cx-36,cy-22,72,44,8);c.fill();
  if(g.collection[s.id])drawFish(c,cx,cy,.55,s.colour,1,1);else txt(c,"?",cx,cy+6,18,"#5a7a86",true,"center")});
 let by=496;txt(c,"SEASON BOARD",680,by,13,"#8ad6c4",true);
 board(g).forEach((r,i)=>{by+=25;txt(c,`${i+1}. ${r.name}`,680,by,16,r.you?"#ffd23d":"#eaf6f2",r.you);
  txt(c,String(r.score),1160,by,16,"#8ad6c4",true,"right")});
 y+=34;txt(c,"RARITY HAUL",120,y,13,"#8ad6c4",true);
 RARITY.forEach((rn,i)=>{y+=19;const n=Object.keys(g.collection).filter(id=>SPECIES[id].rarity===i).length;
  const tot=SPECIES.filter(sp=>sp.rarity===i).length;
  txt(c,rn,120,y,13,RARITY_COL[i],true);
  c.fillStyle="rgba(255,255,255,.14)";rr(c,220,y-10,300,10,5);c.fill();
  c.fillStyle=RARITY_COL[i];rr(c,220,y-10,300*n/tot,10,5);c.fill();
  txt(c,`${n}/${tot}`,580,y,13,"#fff",true,"right")});
 txt(c,"Press ENTER to fish a new season",640,742,20,"#ffd23d",true,"center");
}

function journal(c,g){
 c.fillStyle="rgba(4,24,32,.8)";c.fillRect(0,0,W,H);
 panel(c,70,60,1140,680,"Species journal — 36 fish across six waters (J / Esc to close)");
 WATERS.forEach((w,wi)=>{const x=100+wi*186;txt(c,w.name,x,112,13,"#ffd23d",true);
  SPECIES.filter(sp=>sp.water===wi).forEach((sp,i)=>{const y=146+i*82,found=g.collection[sp.id];
   c.fillStyle=found?"rgba(255,210,61,.14)":"rgba(255,255,255,.05)";rr(c,x-8,y-26,176,72,8);c.fill();
   drawFish(c,x+34,y-2,.72,found?sp.colour:"#3a5a66",1,found?1:.6);
   txt(c,found?sp.name:"??? undiscovered",x+4,y+26,12,found?RARITY_COL[sp.rarity]:"#7a97a3",true);
   txt(c,found?`${RARITY[sp.rarity]} · ${sp.min}–${sp.max} kg · ×${found}`:`${RARITY[sp.rarity]} · hint: ${w.desc}`,x+4,y+42,10,"#b8d4da")})});
 txt(c,`Discovered ${Object.keys(g.collection).length} / 36 — legendary fish favour rain, mist, starlight and golden bait.`,640,716,15,"#fff",true,"center");
}

export function render(c,g){
 c.clearRect(0,0,W,H);
 if(g.screen==="title"){title(c,g);return}
 if(g.screen==="summary"){summary(c,g);return}
 c.fillStyle="#0a3442";c.fillRect(0,0,W,H);
 hud(c,g);leftPanel(c,g);centre(c,g);rightPanel(c,g);footer(c,g);
 if(g.shopOpen)shop(c,g);
 if(g.journalOpen)journal(c,g);
 if(g.helpOpen){c.fillStyle="rgba(4,24,32,.78)";c.fillRect(0,0,W,H);panel(c,340,150,600,470,"How to fish");
  const lines=["1. Hold SPACE (or mouse) to charge the cast, release to throw.","2. Watch the bobber. On BITE, strike fast — SPACE or click.",
   "3. Hold to reel, release to give line. Keep tension in the green.","   Red-line it and the line snaps; slack and the fish rests.",
   "4. Landed fish fill the creel and the collection. S sells the creel.","5. B opens the tackle shop: rods and bait raise your luck.",
   "6. Keys 1–6 travel between waters as you earn coins.","7. Quests pay daily. Weather changes the bite. Day ends at dusk.",
   "","P / Esc closes this help. Shift+M mutes the synthesized sound."];
  lines.forEach((s,i)=>txt(c,s,380,210+i*34,17,"#eaf6f2"))}
}
