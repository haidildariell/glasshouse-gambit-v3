// Enemy roster: 12 regulars, 2 elites, 1 two-phase boss.
// Intent cycle entries: {type:'attack'|'block'|'buff'|'chill', value, label}
const A=(v,h=1)=>({type:'attack',value:v,hits:h,label:h>1?`Attack ${v}x${h}`:`Attack ${v}`});
const B=v=>({type:'block',value:v,label:`Block ${v}`});
const U=v=>({type:'buff',value:v,label:`Grow +${v}`});
const C=v=>({type:'chill',value:v,label:`Chill ${v}`});
export const ENEMIES = [
  {id:'aphid',name:'Aphid Swarm',hp:28,hue:95,shape:'bug',cycle:[A(5,2),A(7),B(6)]},
  {id:'snail',name:'Iron Snail',hp:42,hue:35,shape:'snail',cycle:[B(10),A(9),A(7)]},
  {id:'moth',name:'Dusk Moth',hp:30,hue:275,shape:'moth',cycle:[A(8),C(1),A(6,2)]},
  {id:'mole',name:'Tunnel Mole',hp:38,hue:25,shape:'mole',cycle:[A(10),B(8),A(12)]},
  {id:'wasp',name:'Glass Wasp',hp:26,hue:48,shape:'wasp',cycle:[A(4,3),U(2),A(9)]},
  {id:'fungus',name:'Sporecap',hp:44,hue:150,shape:'shroom',cycle:[C(1),A(8),U(2)]},
  {id:'beetle',name:'Prism Beetle',hp:48,hue:190,shape:'beetle',cycle:[B(12),A(11),A(8,2)]},
  {id:'vine',name:'Strangler Vine',hp:40,hue:125,shape:'vine',cycle:[A(9),A(9),C(2)]},
  {id:'crow',name:'Seed Crow',hp:34,hue:230,shape:'crow',cycle:[A(11),A(6,2),B(7)]},
  {id:'toad',name:'Pond Toad',hp:52,hue:140,shape:'toad',cycle:[A(10),C(1),A(14)]},
  {id:'mantis',name:'Sickle Mantis',hp:36,hue:80,shape:'mantis',cycle:[U(3),A(13),A(7,2)]},
  {id:'golem',name:'Terracotta Golem',hp:62,hue:15,shape:'golem',cycle:[A(14),B(14),A(10,2)]},
];
export const ELITES = [
  {id:'queen-bee',name:'ELITE: Pollen Queen',hp:96,hue:45,shape:'bee',cycle:[A(9,2),U(3),A(16),C(1)]},
  {id:'old-oak',name:'ELITE: The Old Oak',hp:118,hue:110,shape:'oak',cycle:[B(16),A(15),A(9,2),U(3)]},
];
export const BOSS = {id:'winter',name:'THE FIRST WINTER',hp:210,hue:205,shape:'winter',
  cycle:[A(14),C(2),A(9,2),B(16)],
  phase2:{name:'THE FIRST WINTER — THAW RAGE',cycle:[A(18),A(11,2),C(2),U(4),A(22)]}};
export function makeEnemy(def, floor, rng){
  const scale = 1 + Math.max(0, floor - 1) * 0.045;
  const hp = Math.round(def.hp * scale);
  return {def, name:def.name, hp, maxHp:hp, block:0, vuln:0, weak:0, strength:0,
    step: Math.floor(rng()*def.cycle.length), phase:1, intent:null};
}
export function nextIntent(enemy){
  const cycle = enemy.phase===2 && enemy.def.phase2 ? enemy.def.phase2.cycle : enemy.def.cycle;
  enemy.intent = cycle[enemy.step % cycle.length];
  enemy.step += 1;
  return enemy.intent;
}
