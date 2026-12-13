// Glasshouse Gambit — run orchestration: map, combat, rewards, shop, rest, events.
import { CARDS, STARTER_DECK, rewardPool, upgradedCard } from './cards.js';
import { ENEMIES, ELITES, BOSS, makeEnemy } from './enemies.js';
import { RELICS } from './relics.js';
import { generateMap } from './map.js';
import { makeRng, shuffle, playCard, endPlayerTurn, startCombat, hasRelic, logLine } from './combat.js';
import { toggleMute, sfx } from './audio.js';
import * as R from './render.js';

const params = new URLSearchParams(location.search);
const seed = parseInt(params.get('seed') || '20261213', 10) || 20261213;
const shot = params.get('shot');

const state = {
  seed, rng: makeRng(seed), screen:'title', floor:0, currentNode:-1, available:[],
  hp:72, maxHp:72, pollen:60, deck:[], relics:[], map:[],
  turn:0, energy:3, block:0, thorns:0, growth:0, hand:[], drawPile:[], discardPile:[],
  exhaustPile:[], planted:[], enemies:[], banner:'', floaters:[], log:[], muted:false,
  rewardCards:[], rewardPollen:0, rewardRelic:null, shopCards:[], shopRelic:null, event:null,
  nodeType:'battle', firstAttackUsed:false, bloomCount:0, target:0,
};
const app = document.getElementById('app');

function freshRun(){
  state.rng = makeRng(seed);
  state.hp=72; state.maxHp=72; state.pollen=60; state.floor=0; state.currentNode=-1;
  state.deck = STARTER_DECK.map(id=>CARDS[id]);
  state.relics=[]; state.map=generateMap(state.rng);
  state.available = state.map[0].map((_,i)=>i);
  state.screen='map'; state.log=[]; state.banner='';
}
function pick(arr){ return arr[Math.floor(state.rng()*arr.length)]; }
function randomCard(rareBoost=0){
  const pool=rewardPool();
  for(let tries=0;tries<20;tries++){
    const card=CARDS[pick(pool)], r=state.rng();
    if(card.rarity==='rare' && r>0.10+rareBoost) continue;
    if(card.rarity==='uncommon' && r>0.55) continue;
    return card;
  }
  return CARDS[pick(pool)];
}
function unownedRelic(){
  const left=RELICS.filter(r=>!state.relics.includes(r.id));
  return left.length?pick(left).id:null;
}
function beginCombat(type){
  state.nodeType=type; state.screen='combat'; state.target=0;
  let defs;
  if(type==='boss') defs=[BOSS];
  else if(type==='elite') defs=[pick(ELITES)];
  else {
    const count = state.floor<2?1:(state.rng()<0.55?2:1);
    defs=Array.from({length:count},()=>pick(ENEMIES));
  }
  const enemies=defs.map(d=>makeEnemy(d,state.floor+1,state.rng));
  startCombat(state,enemies);
  logLine(state, type==='boss'?'THE FIRST WINTER descends!':`${enemies.map(e=>e.name).join(' + ')} blocks the path!`);
}
function afterNode(){
  if(state.floor>=14){ state.screen='win'; sfx.win(); render(); return; }
  const node=state.map[state.floor][state.currentNode];
  state.floor+=1;
  state.available = node && node.edges.length ? [...node.edges] : state.map[state.floor].map((_,i)=>i);
  state.currentNode=-1; state.screen='map'; render();
}
function combatWon(){
  if(hasRelic(state,'moss-cloak')) state.hp=Math.min(state.maxHp,state.hp+3);
  let pollen = state.nodeType==='elite'?55:22+Math.floor(state.rng()*14);
  if(hasRelic(state,'pollen-purse')) pollen=Math.round(pollen*1.25);
  state.rewardPollen=pollen; state.pollen+=pollen;
  state.rewardRelic = state.nodeType==='elite' ? unownedRelic() : null;
  if(state.rewardRelic) state.relics.push(state.rewardRelic);
  state.rewardCards=[randomCard(),randomCard(),randomCard(state.nodeType==='elite'?0.15:0)];
  state.screen='reward'; sfx.coin(); render();
}
function checkCombatEnd(){
  if(state.hp<=0){ state.hp=0; state.screen='lose'; render(); return true; }
  if(state.enemies.length && state.enemies.every(e=>e.hp<=0)){
    if(state.nodeType==='boss'){ state.screen='win'; sfx.win(); render(); }
    else combatWon();
    return true;
  }
  return false;
}
const EVENTS=[
  {title:'The Singing Fountain',text:'A fountain hums in harmony with your heartbeat. Its water glows faintly green.',
   choices:[{label:'💧 Drink — heal 14 HP',run:s=>s.hp=Math.min(s.maxHp,s.hp+14)},
            {label:'🪙 Toss pollen — pay 20, gain a relic',run:s=>{if(s.pollen>=20){s.pollen-=20;const r=unownedRelic();if(r)s.relics.push(r);}}}]},
  {title:'A Bee With a Map',text:'A very serious bee offers to show you where the good pollen is buried.',
   choices:[{label:'🐝 Follow — gain 45 Pollen',run:s=>s.pollen+=45},
            {label:'🌸 Trade a card — remove a starter, gain a rare',run:s=>{const i=s.deck.findIndex(c=>c.rarity==='starter');if(i>=0)s.deck.splice(i,1);s.deck.push(CARDS[pick(['world-tree','midnight-bloom','eternal-summer','thorn-crown'])]);}}]},
  {title:'Cracked Pane',text:'Cold air leaks through a cracked pane. Something glitters in the frost.',
   choices:[{label:'❄ Reach in — lose 6 HP, gain a relic',run:s=>{s.hp-=6;const r=unownedRelic();if(r)s.relics.push(r);}},
            {label:'🛡 Seal it — gain 10 max HP',run:s=>{s.maxHp+=10;s.hp+=10;}}]},
];
function enterNode(index){
  const node=state.map[state.floor][index];
  state.currentNode=index;
  if(['battle','elite','boss'].includes(node.type)) beginCombat(node.type);
  else if(node.type==='rest') state.screen='rest';
  else if(node.type==='shop'){
    state.shopCards=[0,1,2].map(()=>{const card=randomCard(0.05);
      return {card,price:card.rarity==='rare'?130:card.rarity==='uncommon'?85:55,sold:false};});
    state.shopRelic=unownedRelic(); state.screen='shop';
  }
  else if(node.type==='treasure'){
    const r=unownedRelic(); if(r)state.relics.push(r);
    state.rewardPollen=40; state.pollen+=40; state.rewardRelic=r;
    state.rewardCards=[randomCard(),randomCard(),randomCard(0.1)]; state.screen='reward';
  }
  else { state.event=pick(EVENTS); state.screen='event'; }
  render();
}
function render(){
  const screens={title:R.titleHtml,map:R.mapHtml,combat:R.combatHtml,reward:R.rewardHtml,
    shop:R.shopHtml,rest:R.restHtml,event:R.eventHtml,win:R.endHtml,lose:R.endHtml};
  app.innerHTML = R.sceneBackdrop() + (state.screen==='title'?'':R.hudHtml(state)) + screens[state.screen](state);
}
app.addEventListener('click',ev=>{
  const el=ev.target.closest('[data-action]'); if(!el||el.disabled) return;
  const action=el.dataset.action, index=parseInt(el.dataset.index||'0',10);
  state.floaters=[];
  if(action==='mute'){ state.muted=toggleMute(); }
  else if(action==='start'||action==='restart'){ freshRun(); }
  else if(action==='node'){ enterNode(index); return; }
  else if(action==='target'){ state.target=index; }
  else if(action==='play'){
    if(playCard(state,index,state.target)){ if(checkCombatEnd())return; }
  }
  else if(action==='end-turn'){ state.banner=''; endPlayerTurn(state); if(checkCombatEnd())return; }
  else if(action==='reward'){ state.deck.push(state.rewardCards[index]); afterNode(); return; }
  else if(action==='skip-reward'){ state.pollen+=15; afterNode(); return; }
  else if(action==='buy-card'){ const s=state.shopCards[index];
    if(s&&!s.sold&&state.pollen>=s.price){state.pollen-=s.price;s.sold=true;state.deck.push(s.card);sfx.coin();} }
  else if(action==='buy-relic'){ if(state.shopRelic&&state.pollen>=150){state.pollen-=150;state.relics.push(state.shopRelic);state.shopRelic=null;sfx.coin();} }
  else if(action==='buy-heal'){ if(state.pollen>=50){state.pollen-=50;state.hp=Math.min(state.maxHp,state.hp+20);} }
  else if(action==='leave'){ afterNode(); return; }
  else if(action==='rest-heal'){ state.hp=Math.min(state.maxHp,state.hp+Math.round(state.maxHp*0.3)); afterNode(); return; }
  else if(action==='upgrade'){ state.deck[index]=upgradedCard(state.deck[index]); afterNode(); return; }
  else if(action==='event'){ state.event.choices[index].run(state);
    if(state.hp<=0){state.hp=0;state.screen='lose';render();return;} afterNode(); return; }
  render();
});
document.addEventListener('keydown',ev=>{
  if(state.screen!=='combat') return;
  if(ev.key>='1'&&ev.key<='9'){ const i=+ev.key-1; state.floaters=[];
    if(playCard(state,i,state.target)&&checkCombatEnd())return; render(); }
  if(ev.key===' '){ ev.preventDefault(); state.floaters=[]; state.banner='';
    endPlayerTurn(state); if(!checkCombatEnd())render(); }
});

// Deterministic screenshot states (?shot=combat|map|reward|boss&seed=N)
function setupShot(kind){
  freshRun();
  state.floor=6; state.pollen=148; state.hp=54;
  state.relics=['brass-key','deep-roots','sun-lens'];
  state.deck=[...STARTER_DECK.map(id=>CARDS[id]),CARDS['ember-seed'],CARDS['orchid-seed'],
    CARDS['solar-flare'],CARDS['thorn-crown'],CARDS['bees']];
  if(kind==='map'){ state.available=[0,1]; state.currentNode=-1; state.screen='map'; }
  else if(kind==='reward'){
    state.rewardPollen=38; state.rewardRelic='hourglass';
    if(!state.relics.includes('hourglass'))state.relics.push('hourglass');
    state.rewardCards=[CARDS['midnight-bloom'],CARDS['solar-flare'],CARDS['venus-seed']];
    state.screen='reward';
  } else if(kind==='boss'){
    state.floor=14; beginCombat('boss');
    state.turn=4; state.energy=2; state.block=9; state.growth=1; state.thorns=3;
    state.enemies[0].maxHp=210; state.enemies[0].hp=118; state.enemies[0].phase=2; state.enemies[0].name=BOSS.phase2.name;
    state.enemies[0].intent={type:'chill',value:2,label:'Chill 2'};
    state.hand=[CARDS['cathedral-rose'],CARDS['ember-seed'],CARDS['sunbeam'],CARDS['hedge'],CARDS['prune']];
    state.planted=[{card:CARDS['orchid-seed'],frozen:0},{card:CARDS['thorn-seed'],frozen:0}];
    state.banner='❄ PHASE 2 — THAW RAGE ❄';
    state.floaters=[{side:'enemy',index:0,text:'-18',cls:'dmg',id:'a'},{side:'player',index:0,text:'+9 Block',cls:'block',id:'b'}];
    state.log=['BLOOM: Ember Seed opens!','The Winter cracks: phase 2!'];
  } else { // combat cover
    beginCombat('battle');
    state.enemies=[makeEnemy(ENEMIES[4],7,state.rng),makeEnemy(ENEMIES[5],7,state.rng)];
    state.enemies[0].hp=19; state.enemies[0].intent={type:'attack',value:4,hits:3,label:'Attack 4x3'};
    state.enemies[1].hp=31; state.enemies[1].vuln=2; state.enemies[1].intent={type:'chill',value:1,label:'Chill 1'};
    state.turn=3; state.energy=2; state.block=11; state.thorns=3; state.growth=1;
    state.hand=[CARDS['solar-flare'],CARDS['ember-seed'],CARDS['glass-shard'],CARDS['apron'],CARDS['bees']];
    state.planted=[{card:CARDS['orchid-seed'],frozen:0},{card:CARDS['pollen-seed'],frozen:0}];
    state.banner='🌸 BLOOM! Ember Seed 🌸';
    state.floaters=[{side:'enemy',index:0,text:'-14',cls:'dmg',id:'a'},
      {side:'enemy',index:1,text:'Vuln 2',cls:'status',id:'b'},
      {side:'player',index:0,text:'+11 Block',cls:'block',id:'c'}];
    state.log=['BLOOM: Ember Seed opens!','Glass Wasp intends Attack 4x3.'];
    state.drawPile=state.deck.slice(0,6); state.discardPile=state.deck.slice(6,9); state.exhaustPile=[CARDS['prune']];
  }
  render();
}
if(shot) setupShot(shot); else render();
