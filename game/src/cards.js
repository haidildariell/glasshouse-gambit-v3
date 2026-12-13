// Card catalogue for Glasshouse Gambit.
// Every card is data: kind drives combat resolution, bloom is the delayed
// effect that fires when a planted Seed opens (next turn, or at once via Sun).
// Tuple: [id, name, cost, rarity, kind, icon, text, effect]
const RAW = [
  // starters
  ['shears','Pruning Shears',1,'starter','attack','✂','Deal 6 damage.',{dmg:6}],
  ['trowel','Iron Trowel',1,'starter','attack','⚒','Deal 5 damage. Gain 3 Block.',{dmg:5,block:3}],
  ['apron','Canvas Apron',1,'starter','skill','🛡','Gain 7 Block.',{block:7}],
  ['watering','Watering Can',0,'starter','seed','💧','Plant: BLOOM Gain 6 Block, draw 1.',{plant:{block:6,draw:1}}],
  ['sunbeam','Sunbeam',1,'starter','sun','☀','BLOOM all planted Seeds now.',{sun:true}],
  // common seeds
  ['ember-seed','Ember Seed',1,'common','seed','🔥','Plant: BLOOM Deal 11 damage.',{plant:{dmg:11}}],
  ['frost-seed','Frost Seed',1,'common','seed','❄','Plant: BLOOM Deal 7, apply 1 Weak.',{plant:{dmg:7,weak:1}}],
  ['thorn-seed','Thorn Seed',1,'common','seed','🌵','Plant: BLOOM Gain 8 Block, 3 Thorns.',{plant:{block:8,thorns:3}}],
  ['dew-seed','Dew Seed',0,'common','seed','🌱','Plant: BLOOM Draw 2 cards.',{plant:{draw:2}}],
  ['pollen-seed','Pollen Seed',1,'common','seed','🌼','Plant: BLOOM Deal 6 to ALL, 1 Vuln.',{plant:{dmgAll:6,vuln:1}}],
  ['root-seed','Root Seed',1,'common','seed','🫚','Plant: BLOOM Gain 10 Block.',{plant:{block:10}}],
  ['spark-seed','Spark Seed',0,'common','seed','✨','Plant: BLOOM Deal 5 damage.',{plant:{dmg:5}}],
  ['mint-seed','Mint Seed',1,'common','seed','🌿','Plant: BLOOM Heal 4, draw 1.',{plant:{heal:4,draw:1}}],
  // common direct
  ['rake','Garden Rake',1,'common','attack','🪓','Deal 8 damage.',{dmg:8}],
  ['shovel','Spade Strike',2,'common','attack','⛏','Deal 14 damage.',{dmg:14}],
  ['hedge','Hedge Wall',1,'common','skill','🧱','Gain 9 Block.',{block:9}],
  ['compost','Compost Toss',1,'common','attack','🍂','Deal 4 damage twice.',{dmg:4,hits:2}],
  ['mist','Cool Mist',1,'common','skill','🌫','Gain 5 Block. Draw 1.',{block:5,draw:1}],
  ['prune','Quick Prune',0,'common','prune','✂','Exhaust. Gain 1 Energy.',{energy:1,exhaust:true}],
  ['sunpatch','Sun Patch',0,'common','sun','🌤','BLOOM one Seed now. Draw 1.',{sunOne:true,draw:1}],
  ['bees','Bee Chorus',1,'common','attack','🐝','Deal 3 damage 3 times.',{dmg:3,hits:3}],
  ['gloves','Thorn Gloves',1,'common','skill','🧤','Gain 4 Block and 4 Thorns.',{block:4,thorns:4}],
  ['mulch','Mulch Coat',2,'common','skill','🪵','Gain 14 Block.',{block:14}],
  ['sap','Sticky Sap',1,'common','skill','🍯','Apply 2 Weak. Gain 4 Block.',{weak:2,block:4}],
  // uncommon
  ['orchid-seed','Orchid Seed',2,'uncommon','seed','🌸','Plant: BLOOM Deal 18, draw 1.',{plant:{dmg:18,draw:1}}],
  ['venus-seed','Venus Seed',2,'uncommon','seed','🪰','Plant: BLOOM Deal 14, heal 5.',{plant:{dmg:14,heal:5}}],
  ['lantern-seed','Lantern Seed',1,'uncommon','seed','🏮','Plant: BLOOM Gain 2 Energy.',{plant:{energy:2}}],
  ['briar-seed','Briar Seed',2,'uncommon','seed','🥀','Plant: BLOOM 9 to ALL, 5 Thorns.',{plant:{dmgAll:9,thorns:5}}],
  ['solar-flare','Solar Flare',2,'uncommon','sun','🌞','BLOOM all Seeds now, +4 dmg each.',{sun:true,sunBonus:4}],
  ['glass-shard','Glass Shard',1,'uncommon','attack','💎','Deal 9. If a Seed is planted, +6.',{dmg:9,plantedBonus:6}],
  ['photosynth','Photosynthesis',1,'uncommon','skill','🍃','Gain 1 Growth. Draw 1.',{growth:1,draw:1}],
  ['trellis','Iron Trellis',2,'uncommon','skill','🗼','Gain 11 Block. Gain 1 Growth.',{block:11,growth:1}],
  ['deep-prune','Deep Prune',1,'uncommon','prune','🪚','Exhaust a card. Gain 2 Energy, draw 1.',{energy:2,draw:1,exhaust:true}],
  ['rain-barrel','Rain Barrel',1,'uncommon','skill','🛢','Gain 6 Block. Plant a Dew Seed free.',{block:6,plantFree:'dew-seed'}],
  ['acid-rain','Acid Rain',2,'uncommon','attack','🌧','Deal 8 to ALL. Apply 1 Vuln to ALL.',{dmgAll:8,vulnAll:1}],
  ['overgrow','Overgrow',2,'uncommon','attack','🌳','Deal 10. Double your Block.',{dmg:10,doubleBlock:true}],
  ['seed-vault','Seed Vault',1,'uncommon','skill','🫘','Draw 3. Plant the first Seed drawn free.',{draw:3,plantFreeDrawn:true}],
  ['wilt','Wilt Curse',1,'uncommon','skill','🍁','Apply 3 Weak and 2 Vuln.',{weak:3,vuln:2}],
  // rare
  ['world-tree','World-Tree Seed',3,'rare','seed','🌍','Plant: BLOOM Deal 26 to ALL, heal 8.',{plant:{dmgAll:26,heal:8}}],
  ['midnight-bloom','Midnight Bloom',2,'rare','seed','🌙','Plant: BLOOM Deal 22. Gain 12 Block.',{plant:{dmg:22,block:12}}],
  ['eternal-summer','Eternal Summer',3,'rare','sun','🏖','BLOOM all Seeds now twice. Draw 2.',{sun:true,sunTwice:true,draw:2}],
  ['glasshouse-heart','Glasshouse Heart',2,'rare','skill','💚','Gain 2 Growth. Heal 6.',{growth:2,heal:6}],
  ['cathedral-rose','Cathedral Rose',3,'rare','attack','🌹','Deal 24. BLOOM all Seeds now.',{dmg:24,sun:true}],
  ['verdant-nova','Verdant Nova',3,'rare','attack','💥','Deal 16 to ALL. Gain 10 Block.',{dmgAll:16,block:10}],
  ['second-spring','Second Spring',2,'rare','skill','🌷','Heal 12. Draw 2. Gain 1 Energy.',{heal:12,draw:2,energy:1}],
  ['thorn-crown','Thorn Crown',2,'rare','skill','👑','Gain 8 Thorns and 8 Block.',{thorns:8,block:8}],
];
export const CARDS = Object.fromEntries(RAW.map(([id,name,cost,rarity,kind,icon,text,fx]) =>
  [id,{id,name,cost,rarity,kind,icon,text,fx}]));
export const STARTER_DECK = ['shears','shears','shears','shears','apron','apron','apron','trowel','watering','sunbeam'];
export function rewardPool(){ return RAW.filter(r=>r[3]!=='starter').map(r=>r[0]); }
export function upgradedCard(card){
  const c={...card,fx:JSON.parse(JSON.stringify(card.fx)),name:card.name+'+',upgraded:true};
  const bump=o=>{for(const k of['dmg','dmgAll','block','heal'])if(o[k])o[k]+=Math.ceil(o[k]/2);};
  bump(c.fx); if(c.fx.plant)bump(c.fx.plant);
  c.text=card.text.replace(/\d+/g,n=>String(Math.ceil(+n*1.5)));
  return c;
}
