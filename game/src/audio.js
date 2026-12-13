// Tiny WebAudio synth: no assets, created on first user gesture.
let ctx=null, muted=false;
export function toggleMute(){ muted=!muted; return muted; }
export function isMuted(){ return muted; }
function tone(freq,dur,type='sine',gain=0.08,slide=0){
  if(muted) return;
  try{
    ctx = ctx || new (window.AudioContext||window.webkitAudioContext)();
    const o=ctx.createOscillator(), g=ctx.createGain();
    o.type=type; o.frequency.setValueAtTime(freq,ctx.currentTime);
    if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(40,freq+slide),ctx.currentTime+dur);
    g.gain.setValueAtTime(gain,ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+dur);
    o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime+dur);
  }catch(e){ /* audio is optional */ }
}
export const sfx = {
  play:()=>tone(520,0.09,'triangle',0.06,180),
  hit:()=>tone(160,0.14,'square',0.05,-80),
  block:()=>tone(300,0.1,'sine',0.07,-60),
  bloom:()=>{tone(660,0.16,'sine',0.09,340); setTimeout(()=>tone(990,0.2,'sine',0.07,220),70);},
  hurt:()=>tone(110,0.2,'sawtooth',0.06,-40),
  coin:()=>tone(1180,0.1,'triangle',0.06,300),
  win:()=>{[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,0.22,'triangle',0.08),i*110));},
};
