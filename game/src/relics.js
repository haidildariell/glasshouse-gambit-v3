// 12 relics. Hooks are read by combat.js / main.js by id.
export const RELICS = [
  {id:'brass-key',icon:'🗝',name:'Brass Conservatory Key',text:'Start each combat with 8 Block.'},
  {id:'sun-lens',icon:'🔍',name:'Sun Lens',text:'Sun cards also deal 4 damage to ALL.'},
  {id:'deep-roots',icon:'🌱',name:'Deep Roots',text:'Planted Seeds BLOOM for +3 damage / Block.'},
  {id:'bee-hive',icon:'🍯',name:'Pocket Beehive',text:'First attack each turn deals +4.'},
  {id:'rain-chain',icon:'⛓',name:'Rain Chain',text:'Draw 1 extra card on turn 1.'},
  {id:'ember-pot',icon:'🏺',name:'Ember Pot',text:'Gain 1 Energy on turn 1.'},
  {id:'frost-bell',icon:'🔔',name:'Frost Bell',text:'Chill affects you 1 less (min 0).'},
  {id:'golden-shears',icon:'✂',name:'Golden Shears',text:'Prune cards gain +1 extra Energy.'},
  {id:'moss-cloak',icon:'🧥',name:'Moss Cloak',text:'Heal 3 HP after each combat.'},
  {id:'pollen-purse',icon:'👛',name:'Pollen Purse',text:'Gain 25% more Pollen from battles.'},
  {id:'thorn-seedling',icon:'🌵',name:'Thorn Seedling',text:'Start each combat with 3 Thorns.'},
  {id:'hourglass',icon:'⏳',name:'Seed Hourglass',text:'Every 3rd BLOOM draws 1 card.'},
];
export const relicById = id => RELICS.find(r=>r.id===id);
