// Combat resolution: BLOOM timing is the heart of the game.
// Seeds planted this turn open at the start of your next turn; Sun cards
// open them immediately for combo turns. Chill freezes planted Seeds.
import { CARDS } from './cards.js';
import { nextIntent } from './enemies.js';
import { sfx } from './audio.js';

export function makeRng(seed){
  let s = (seed>>>0) || 123456789;
  return ()=>{ s^=s<<13; s^=s>>>17; s^=s<<5; s>>>=0; return s/4294967296; };
}
export function shuffle(arr,rng){
  const a=[...arr];
  for(let i=a.length-1;i>0;i--){ const j=Math.floor(rng()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a;
}
export function hasRelic(state,id){ return state.relics.includes(id); }

export function floatText(state, side, index, text, cls){
  state.floaters.push({side,index,text,cls,id:Math.random().toString(36).slice(2)});
}
export function logLine(state,text){ state.log.push(text); if(state.log.length>6)state.log.shift(); }

export function drawCards(state,n){
  for(let i=0;i<n;i++){
    if(state.hand.length>=10) return;
    if(!state.drawPile.length){
      if(!state.discardPile.length) return;
      state.drawPile=shuffle(state.discardPile,state.rng); state.discardPile=[];
      logLine(state,'Discard shuffled into draw pile.');
    }
    state.hand.push(state.drawPile.pop());
  }
}
function damageEnemy(state, enemy, amount, source){
  if(enemy.hp<=0) return;
  let dmg=amount;
  if(enemy.vuln>0) dmg=Math.round(dmg*1.5);
  const blocked=Math.min(enemy.block,dmg); enemy.block-=blocked; dmg-=blocked;
  enemy.hp-=dmg;
  const idx=state.enemies.indexOf(enemy);
  floatText(state,'enemy',idx, blocked&&!dmg?`Blocked ${blocked}`:`-${dmg}`,'dmg');
  logLine(state,`${source} hits ${enemy.name} for ${dmg}${blocked?` (${blocked} blocked)`:''}.`);
  sfx.hit();
  if(enemy.def.phase2 && enemy.phase===1 && enemy.hp<=enemy.maxHp/2 && enemy.hp>0){
    enemy.phase=2; enemy.name=enemy.def.phase2.name; enemy.strength+=3;
    state.banner='❄ PHASE 2 — THAW RAGE ❄'; logLine(state,'The Winter cracks: phase 2!');
  }
  if(enemy.hp<=0){ enemy.hp=0; floatText(state,'enemy',idx,'DEFEATED','kill'); }
}
function damagePlayer(state, amount, source){
  let dmg=amount;
  const blocked=Math.min(state.block,dmg); state.block-=blocked; dmg-=blocked;
  state.hp-=dmg;
  floatText(state,'player',0, blocked&&!dmg?`Blocked ${blocked}`:`-${dmg}`,'hurt');
  logLine(state,`${source} hits you for ${dmg}${blocked?` (${blocked} blocked)`:''}.`);
  if(dmg>0)sfx.hurt(); else sfx.block();
}
export function applyEffect(state, fx, source, target){
  const living=state.enemies.filter(e=>e.hp>0);
  const tgt = target && target.hp>0 ? target : living[0];
  if(fx.dmg && tgt){
    let dmg=fx.dmg + state.growth;
    if(fx.plantedBonus && state.planted.length) dmg+=fx.plantedBonus;
    if(hasRelic(state,'bee-hive') && !state.firstAttackUsed){ dmg+=4; state.firstAttackUsed=true; }
    for(let h=0;h<(fx.hits||1);h++) damageEnemy(state,tgt,dmg,source);
  }
  if(fx.dmgAll) for(const e of [...living]) damageEnemy(state,e,fx.dmgAll+state.growth,source);
  if(fx.block){ state.block+=fx.block; floatText(state,'player',0,`+${fx.block} Block`,'block'); sfx.block(); }
  if(fx.doubleBlock){ state.block*=2; floatText(state,'player',0,'Block doubled!','block'); }
  if(fx.draw) drawCards(state,fx.draw);
  if(fx.energy){ state.energy+=fx.energy; floatText(state,'player',0,`+${fx.energy} Energy`,'energy'); }
  if(fx.heal){ state.hp=Math.min(state.maxHp,state.hp+fx.heal); floatText(state,'player',0,`+${fx.heal} HP`,'heal'); }
  if(fx.thorns){ state.thorns+=fx.thorns; floatText(state,'player',0,`+${fx.thorns} Thorns`,'block'); }
  if(fx.growth){ state.growth+=fx.growth; floatText(state,'player',0,`+${fx.growth} Growth`,'heal'); }
  if(fx.weak && tgt){ tgt.weak+=fx.weak; floatText(state,'enemy',state.enemies.indexOf(tgt),`Weak ${fx.weak}`,'status'); }
  if(fx.vuln && tgt){ tgt.vuln+=fx.vuln; floatText(state,'enemy',state.enemies.indexOf(tgt),`Vuln ${fx.vuln}`,'status'); }
  if(fx.weakAll) living.forEach(e=>e.weak+=fx.weakAll);
  if(fx.vulnAll) living.forEach(e=>e.vuln+=fx.vulnAll);
}
export function bloomSeed(state, planted, bonus=0){
  const card=planted.card;
  state.bloomCount=(state.bloomCount||0)+1;
  const fx={...card.fx.plant};
  const rootBonus=hasRelic(state,'deep-roots')?3:0;
  if(fx.dmg)fx.dmg+=bonus+rootBonus;
  if(fx.dmgAll)fx.dmgAll+=bonus+rootBonus;
  if(fx.block)fx.block+=rootBonus;
  state.banner=`🌸 BLOOM! ${card.name} 🌸`;
  logLine(state,`BLOOM: ${card.name} opens!`);
  sfx.bloom();
  applyEffect(state,fx,card.name,state.enemies.find(e=>e.hp>0));
  if(hasRelic(state,'hourglass') && state.bloomCount%3===0) drawCards(state,1);
}
export function bloomAll(state, bonus=0, twice=false){
  const seeds=state.planted.splice(0);
  if(!seeds.length){ logLine(state,'No planted Seeds to bloom.'); return 0; }
  seeds.forEach(s=>bloomSeed(state,s,bonus));
  if(twice) seeds.forEach(s=>bloomSeed(state,s,bonus));
  return seeds.length;
}
export function playCard(state, handIndex, targetIndex=0){
  const card=state.hand[handIndex];
  if(!card || state.energy<card.cost || state.screen!=='combat') return false;
  state.energy-=card.cost;
  state.hand.splice(handIndex,1);
  const target=state.enemies[targetIndex]||state.enemies.find(e=>e.hp>0);
  sfx.play();
  if(card.kind==='seed'){
    state.planted.push({card, frozen:0});
    state.banner=`🌱 Planted ${card.name} — blooms next turn`;
    logLine(state,`Planted ${card.name}.`);
    state.discardPile.push(card);
  } else {
    const fx={...card.fx};
    if(card.kind==='prune' && hasRelic(state,'golden-shears')) fx.energy=(fx.energy||0)+1;
    applyEffect(state,fx,card.name,target);
    if(fx.plantFree && CARDS[fx.plantFree]){
      state.planted.push({card:CARDS[fx.plantFree],frozen:0});
      logLine(state,`Planted ${CARDS[fx.plantFree].name} free.`);
    }
    if(fx.plantFreeDrawn){
      const i=state.hand.findIndex(c=>c.kind==='seed');
      if(i>=0){ const seed=state.hand.splice(i,1)[0]; state.planted.push({card:seed,frozen:0}); state.discardPile.push(seed); }
    }
    if(card.kind==='sun'){
      if(hasRelic(state,'sun-lens')) state.enemies.filter(e=>e.hp>0).forEach(e=>damageEnemy(state,e,4,'Sun Lens'));
      if(fx.sunOne){ const s=state.planted.shift(); if(s)bloomSeed(state,s); }
      else bloomAll(state,fx.sunBonus||0,!!fx.sunTwice);
    }
    if(fx.exhaust) state.exhaustPile.push(card); else state.discardPile.push(card);
  }
  return true;
}
export function startPlayerTurn(state){
  state.turn+=1;
  state.block=0; state.firstAttackUsed=false;
  state.energy=3;
  // planted seeds bloom now, unless frozen by Chill
  const ready=[], frozen=[];
  state.planted.forEach(s=>{ if(s.frozen>0){s.frozen-=1;frozen.push(s);} else ready.push(s); });
  state.planted=frozen;
  ready.forEach(s=>bloomSeed(state,s));
  if(frozen.length) logLine(state,`${frozen.length} Seed(s) still frozen by Chill.`);
  drawCards(state,5);
  state.enemies.forEach(e=>{ if(e.hp>0){ e.block=0; nextIntent(e); }});
}
export function endPlayerTurn(state){
  state.discardPile.push(...state.hand); state.hand=[];
  for(const enemy of state.enemies){
    if(enemy.hp<=0 || state.hp<=0) continue;
    const intent=enemy.intent; if(!intent) continue;
    if(intent.type==='attack'){
      let dmg=intent.value+enemy.strength;
      if(enemy.weak>0) dmg=Math.floor(dmg*0.75);
      for(let h=0;h<(intent.hits||1);h++){
        damagePlayer(state,dmg,enemy.name);
        if(state.thorns>0) damageEnemy(state,enemy,state.thorns,'Thorns');
      }
    } else if(intent.type==='block'){
      enemy.block+=intent.value;
      floatText(state,'enemy',state.enemies.indexOf(enemy),`+${intent.value} Block`,'block');
    } else if(intent.type==='buff'){
      enemy.strength+=intent.value;
      floatText(state,'enemy',state.enemies.indexOf(enemy),`Grow +${intent.value}`,'status');
    } else if(intent.type==='chill'){
      let chill=intent.value - (hasRelic(state,'frost-bell')?1:0);
      chill=Math.max(0,chill);
      state.planted.forEach(s=>s.frozen+=chill);
      state.banner=chill?`❄ CHILL! ${chill} turn(s) frozen ❄`:'🔔 Frost Bell shrugs off the Chill';
      logLine(state,`${enemy.name} chills your Seeds (${chill}).`);
    }
    if(enemy.vuln>0)enemy.vuln-=1;
    if(enemy.weak>0)enemy.weak-=1;
  }
  if(state.hp>0 && state.enemies.some(e=>e.hp>0)) startPlayerTurn(state);
}
export function startCombat(state, enemies){
  state.enemies=enemies; state.turn=0; state.block=0; state.thorns=0; state.growth=0;
  state.planted=[]; state.hand=[]; state.exhaustPile=[];
  state.drawPile=shuffle(state.deck,state.rng); state.discardPile=[];
  state.banner=''; state.floaters=[]; state.bloomCount=0;
  if(hasRelic(state,'brass-key')) state.block=8;
  if(hasRelic(state,'thorn-seedling')) state.thorns=3;
  startPlayerTurn(state);
  if(hasRelic(state,'ember-pot')) state.energy+=1;
  if(hasRelic(state,'rain-chain')) drawCards(state,1);
}
