// Synthesized WebAudio — no audio files, no network.
let ctx=null,muted=false;
export function toggleMute(){muted=!muted;return muted}
function ac(){if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==="suspended")ctx.resume();return ctx}
function tone(f,d=.15,type="sine",g=.08,slide=0){if(muted)return;try{const c=ac(),o=c.createOscillator(),v=c.createGain();o.type=type;o.frequency.value=f;if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),c.currentTime+d);v.gain.setValueAtTime(g,c.currentTime);v.gain.exponentialRampToValueAtTime(.0001,c.currentTime+d);o.connect(v).connect(c.destination);o.start();o.stop(c.currentTime+d)}catch(e){}}
export const sfx={
 cast:()=>tone(700,.25,"sine",.05,-500), splash:()=>tone(220,.2,"triangle",.07,-120),
 bite:()=>{tone(990,.12,"square",.05);setTimeout(()=>tone(1320,.15,"square",.05),110)},
 reel:()=>tone(440,.07,"triangle",.03,80), catch:rarity=>{[523,659,784,1046,1318].slice(0,3+rarity).forEach((f,i)=>setTimeout(()=>tone(f,.22,"triangle",.08),i*90))},
 coin:()=>{tone(1568,.1,"square",.04);setTimeout(()=>tone(2093,.16,"square",.04),70)},
 fail:()=>tone(196,.35,"sawtooth",.05,-80), click:()=>tone(660,.06,"triangle",.04),
 quest:()=>{[784,988,1175].forEach((f,i)=>setTimeout(()=>tone(f,.2,"triangle",.07),i*100))},
};
