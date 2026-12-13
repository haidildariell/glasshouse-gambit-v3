// Rendering: rich glasshouse scene, detailed SVG characters, legible cards.
import { NODE_META } from './map.js';
import { relicById } from './relics.js';

const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export function sceneBackdrop(){
  let leaves='',hanging='',pots='';
  for(let i=0;i<14;i++){
    const x=30+i*92, len=60+((i*37)%70);
    hanging+=`<path d="M${x} 0 q6 ${len*0.6} -4 ${len}" stroke="#1d5c3a" stroke-width="4" fill="none"/>
      <ellipse cx="${x-12}" cy="${len*0.55}" rx="16" ry="7" fill="#2e8b57" transform="rotate(-35 ${x-12} ${len*0.55})"/>
      <ellipse cx="${x+12}" cy="${len*0.8}" rx="15" ry="7" fill="#3aa564" transform="rotate(30 ${x+12} ${len*0.8})"/>
      <circle cx="${x}" cy="${len+8}" r="7" fill="${i%3?'#ff8fab':'#ffd166'}"/>`;
  }
  for(let i=0;i<9;i++){
    const x=20+i*150;
    leaves+=`<path d="M${x} 720 q30 -190 95 -235 q-8 140 -55 235Z" fill="rgba(13,60,38,.55)"/>
             <path d="M${x+70} 720 q-5 -150 -70 -205 q75 45 95 205Z" fill="rgba(20,84,50,.45)"/>`;
  }
  for(let i=0;i<7;i++){
    const x=70+i*185;
    pots+=`<g><path d="M${x} 668 h64 l-9 44 h-46Z" fill="#a85b38"/><rect x="${x-4}" y="658" width="72" height="14" rx="4" fill="#c46a42"/>
      <path d="M${x+32} 660 q-28 -52 -48 -58 M${x+32} 660 q0 -62 14 -84 M${x+32} 660 q30 -48 52 -54" stroke="#2e8b57" stroke-width="6" fill="none"/>
      <circle cx="${x-16}" cy="600" r="10" fill="#ff8fab"/><circle cx="${x+46}" cy="574" r="11" fill="#ffd166"/><circle cx="${x+84}" cy="604" r="10" fill="#c39bff"/></g>`;
  }
  let arches='';
  for(let i=0;i<6;i++){ const x=90+i*220; arches+=`<path d="M${x} 720 L${x} 300 Q${x+110} 40 ${x+220} 300 L${x+220} 720" fill="none" stroke="rgba(190,240,230,.5)" stroke-width="7"/>`; }
  return `<svg class="scene" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0d3b4c"/><stop offset=".45" stop-color="#177e7a"/>
      <stop offset=".75" stop-color="#e8a94e"/><stop offset="1" stop-color="#7a4a2b"/></linearGradient>
      <radialGradient id="sunGlow"><stop offset="0" stop-color="#fff3b0" stop-opacity=".95"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient></defs>
    <rect width="1280" height="720" fill="url(#sky)"/>
    <circle cx="1010" cy="150" r="190" fill="url(#sunGlow)"/><circle cx="1010" cy="150" r="58" fill="#ffe9a3"/>
    ${arches}
    <path d="M0 250 Q640 60 1280 250" stroke="rgba(190,240,230,.45)" stroke-width="6" fill="none"/>
    <path d="M0 430 Q640 260 1280 430" stroke="rgba(190,240,230,.3)" stroke-width="5" fill="none"/>
    ${hanging}
    <rect y="600" width="1280" height="120" fill="#3d2c1c"/>
    <path d="M0 600 Q320 572 640 596 T1280 592 V720 H0Z" fill="#54402a"/>
    ${leaves}${pots}
    <g fill="#ffe9a3" opacity=".8">${Array.from({length:26},(_,i)=>`<circle cx="${(i*173)%1280}" cy="${80+(i*97)%430}" r="${2+(i%3)}"/>`).join('')}</g>
  </svg>`;
}
export function gardenerSvg(){
  return `<svg viewBox="0 0 220 280" class="char">
    <ellipse cx="110" cy="262" rx="78" ry="14" fill="rgba(0,0,0,.4)"/>
    <path d="M78 150 L62 252 h34 l14-78 14 78 h34 L142 150Z" fill="#5b4632"/>
    <path d="M58 252 h42 v12 H54Z M120 252 h42 v12 h-46Z" fill="#33241a"/>
    <path d="M64 84 Q110 62 156 84 L148 168 Q110 184 72 168Z" fill="#2e7d4f"/>
    <path d="M84 92 h52 l6 76 h-64Z" fill="#e8dcc0"/><path d="M84 92 l26 26 26-26" fill="none" stroke="#b8a67e" stroke-width="5"/>
    <rect x="96" y="132" width="28" height="24" rx="4" fill="#cbb98d"/><circle cx="110" cy="144" r="7" fill="#ff8fab"/>
    <path d="M66 92 Q30 130 38 176" stroke="#2e7d4f" stroke-width="24" fill="none" stroke-linecap="round"/>
    <path d="M154 92 Q196 112 190 152" stroke="#2e7d4f" stroke-width="24" fill="none" stroke-linecap="round"/>
    <circle cx="40" cy="182" r="14" fill="#f2c49b"/><circle cx="190" cy="158" r="14" fill="#f2c49b"/>
    <g transform="rotate(24 196 140)"><path d="M196 96 v62" stroke="#c0c8ce" stroke-width="7"/><path d="M182 96 l14-26 14 26Z" fill="#dfe6ea"/><rect x="188" y="150" width="16" height="26" rx="5" fill="#8a5a33"/></g>
    <circle cx="110" cy="58" r="34" fill="#f2c49b"/>
    <path d="M76 52 Q110 8 144 52 Q110 34 76 52Z" fill="#6b4423"/>
    <ellipse cx="110" cy="34" rx="62" ry="13" fill="#e8c85a"/><path d="M82 32 Q110 -6 138 32Z" fill="#f2d67c"/>
    <circle cx="138" cy="20" r="9" fill="#ff8fab"/><circle cx="126" cy="12" r="6" fill="#ffd166"/>
    <circle cx="97" cy="58" r="4.5" fill="#263238"/><circle cx="123" cy="58" r="4.5" fill="#263238"/>
    <path d="M98 74 Q110 84 122 74" stroke="#8a5a33" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="84" cy="68" r="7" fill="#f4a58a" opacity=".7"/><circle cx="136" cy="68" r="7" fill="#f4a58a" opacity=".7"/>
  </svg>`;
}
export function enemySvg(enemy){
  const h=enemy.def.hue, shape=enemy.def.shape;
  const body=`hsl(${h} 55% 42%)`, dark=`hsl(${h} 60% 27%)`, light=`hsl(${h} 75% 66%)`;
  let extra='';
  if(['moth','wasp','bee','crow'].includes(shape))
    extra=`<ellipse cx="38" cy="96" rx="52" ry="24" fill="rgba(220,245,255,.55)" transform="rotate(-32 38 96)"/>
           <ellipse cx="182" cy="96" rx="52" ry="24" fill="rgba(220,245,255,.55)" transform="rotate(32 182 96)"/>`;
  if(shape==='snail') extra=`<circle cx="150" cy="120" r="58" fill="${light}"/><path d="M150 84 a36 36 0 1 1 -34 46 a22 22 0 1 0 30 -24" fill="none" stroke="${dark}" stroke-width="9"/>`;
  if(shape==='shroom'||shape==='oak') extra=`<path d="M28 96 Q110 6 192 96 Q110 66 28 96Z" fill="${dark}"/><circle cx="76" cy="62" r="12" fill="#fff3d6"/><circle cx="138" cy="48" r="15" fill="#fff3d6"/><circle cx="164" cy="76" r="9" fill="#fff3d6"/>`;
  if(shape==='winter') extra=`<path d="M110 4 L128 52 L176 22 L150 66 L204 58 L156 92 L196 120 L140 118 L150 168 L116 128 L110 188 L100 128 L66 168 L78 118 L22 120 L62 92 L14 58 L68 66 L42 22 L90 52Z" fill="#dff4ff" opacity=".9"/>`;
  if(shape==='vine'||shape==='mantis') extra=`<path d="M40 240 Q10 140 52 84 M180 240 Q214 130 168 78" stroke="${dark}" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="52" cy="80" r="13" fill="#ff8fab"/><circle cx="168" cy="74" r="13" fill="#ffd166"/>`;
  if(shape==='golem'||shape==='beetle') extra=`<path d="M44 150 L14 226 M176 150 L208 226" stroke="${dark}" stroke-width="26" stroke-linecap="round"/><path d="M62 84 h96 M58 128 h104" stroke="${dark}" stroke-width="6" opacity=".6"/>`;
  return `<svg viewBox="0 0 220 280" class="char">
    <ellipse cx="110" cy="262" rx="82" ry="14" fill="rgba(0,0,0,.42)"/>${extra}
    <path d="M110 52 Q172 66 176 150 Q178 232 110 244 Q42 232 44 150 Q48 66 110 52Z" fill="${body}"/>
    <path d="M110 52 Q172 66 176 150 Q150 96 110 92 Q70 96 44 150 Q48 66 110 52Z" fill="${light}" opacity=".55"/>
    <ellipse cx="110" cy="196" rx="46" ry="42" fill="${light}" opacity=".8"/>
    <path d="M52 150 Q16 176 30 216 M168 150 Q204 176 190 216" stroke="${dark}" stroke-width="20" fill="none" stroke-linecap="round"/>
    <path d="M78 244 l-8 18 M142 244 l8 18" stroke="${dark}" stroke-width="16" stroke-linecap="round"/>
    <circle cx="84" cy="118" r="15" fill="#fff"/><circle cx="136" cy="118" r="15" fill="#fff"/>
    <circle cx="86" cy="120" r="7" fill="#1c2733"/><circle cx="134" cy="120" r="7" fill="#1c2733"/>
    <path d="M66 94 L98 106 M154 94 L122 106" stroke="${dark}" stroke-width="8" stroke-linecap="round"/>
    <path d="M82 162 Q110 146 138 162 L128 182 L116 166 L104 182 L92 166Z" fill="#402a20"/>
    <path d="M84 70 Q66 34 44 28 M136 70 Q154 34 176 28" stroke="${dark}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="42" cy="27" r="9" fill="${light}"/><circle cx="178" cy="27" r="9" fill="${light}"/>
  </svg>`;
}
const RARITY={starter:'#9db8a4',common:'#7fc96b',uncommon:'#5ac8e8',rare:'#f2b134'};
export function cardHtml(card, attrs=''){
  return `<button class="card rarity-${card.rarity}" style="--rarity:${RARITY[card.rarity]}" ${attrs}>
    <span class="cost">${card.cost}</span>
    <span class="card-name">${esc(card.name)}</span>
    <span class="card-art">${card.icon}<i>${card.kind.toUpperCase()}</i></span>
    <span class="card-text">${esc(card.text)}</span>
    <span class="card-rarity">${card.rarity.toUpperCase()}</span>
  </button>`;
}
function hpBar(hp,max,cls=''){ const p=Math.max(0,Math.round(hp/max*100));
  return `<div class="hpbar ${cls}"><div style="width:${p}%"></div><span>${hp} / ${max} HP</span></div>`; }
function intentBadge(enemy){
  const i=enemy.intent; if(!i) return '';
  const icon={attack:'⚔',block:'🛡',buff:'🌿',chill:'❄'}[i.type];
  const extra=i.type==='attack'&&enemy.strength?` (+${enemy.strength})`:'';
  return `<div class="intent intent-${i.type}">${icon} ${esc(i.label)}${extra}</div>`;
}
function floaters(state,side,index){
  return state.floaters.filter(f=>f.side===side&&f.index===index)
    .map((f,i)=>`<span class="floater ${f.cls}" style="top:${8+i*13}%">${esc(f.text)}</span>`).join('');
}
export function hudHtml(state){
  const relics=state.relics.map(id=>{const r=relicById(id);return r?`<span class="relic" title="${esc(r.name)}: ${esc(r.text)}">${r.icon} ${esc(r.name)}</span>`:'';}).join('');
  return `<header class="hud">
    <div class="hud-title">🌿 GLASSHOUSE GAMBIT</div>
    <div class="hud-stat">Floor <b>${state.floor+1} / 15</b></div>
    <div class="hud-stat">Turn <b>${Math.max(1,state.turn)}</b></div>
    <div class="hud-hp">${hpBar(state.hp,state.maxHp)}</div>
    <div class="hud-stat">🪙 Pollen <b>${state.pollen}</b></div>
    <div class="hud-stat">🂠 Deck <b>${state.deck.length}</b></div>
    <button class="mute" data-action="mute">${state.muted?'🔇 Sound off':'🔊 Sound on'}</button>
    <div class="relic-row">${relics||'<span class="relic dim">No relics yet — elites & treasure drop them</span>'}</div>
  </header>`;
}
export function combatHtml(state){
  const enemies=state.enemies.map((e,i)=>`
    <div class="fighter enemy ${e.hp<=0?'dead':''}" data-action="target" data-index="${i}">
      ${intentBadge(e)}${floaters(state,'enemy',i)}
      ${enemySvg(e)}
      <div class="fighter-name">${esc(e.name)}</div>
      ${hpBar(e.hp,e.maxHp,'enemy-hp')}
      <div class="status-row">${e.block?`<span>🛡 ${e.block}</span>`:''}${e.vuln?`<span>Vuln ${e.vuln}</span>`:''}${e.weak?`<span>Weak ${e.weak}</span>`:''}${e.strength?`<span>Grow +${e.strength}</span>`:''}</div>
    </div>`).join('');
  const planted=state.planted.length
    ? state.planted.map(s=>`<span class="planted-seed">${s.card.icon} ${esc(s.card.name)}${s.frozen?` ❄x${s.frozen}`:' 🌸 next turn'}</span>`).join('')
    : '<span class="dim">No seeds planted — plant a Seed, it BLOOMs next turn. Sun = bloom NOW.</span>';
  const hand=state.hand.map((c,i)=>cardHtml(c,
    `data-action="play" data-index="${i}" ${state.energy<c.cost?'disabled':''}`)).join('');
  return `<main class="stage combat">
    ${state.banner?`<div class="banner">${esc(state.banner)}</div>`:''}
    <section class="arena">
      <div class="fighter player">${floaters(state,'player',0)}${gardenerSvg()}
        <div class="fighter-name">Mara the Gardener</div>${hpBar(state.hp,state.maxHp)}
        <div class="status-row">${state.block?`<span>🛡 Block ${state.block}</span>`:''}${state.thorns?`<span>🌵 Thorns ${state.thorns}</span>`:''}${state.growth?`<span>🌿 Growth +${state.growth}</span>`:''}</div>
      </div>
      <div class="vs">VS</div>
      <div class="enemies">${enemies}</div>
    </section>
    <section class="planted-panel"><b>🌱 PLANTED SEEDS</b> ${planted}</section>
    <section class="hand-row">
      <div class="energy-orb"><b>${state.energy}</b><small>/ 3 ENERGY</small></div>
      <div class="piles"><span>Draw<br><b>${state.drawPile.length}</b></span><span>Discard<br><b>${state.discardPile.length}</b></span><span>Exhaust<br><b>${state.exhaustPile.length}</b></span></div>
      <div class="hand">${hand||'<p class="dim">Hand empty — end your turn.</p>'}</div>
      <button class="end-turn" data-action="end-turn">END<br>TURN ▶</button>
    </section>
    <div class="log">${state.log.slice(-3).map(l=>`<div>${esc(l)}</div>`).join('')}</div>
  </main>`;
}
export function mapHtml(state){
  const W=1120,H=520;
  let edges='',nodes='';
  state.map.forEach((floor,f)=>{
    const y=H-34-(f*(H-70)/14);
    floor.forEach((node,i)=>{
      const x=70+node.x*(W-140);
      node.edges.forEach(j=>{
        const n2=state.map[f+1][j], x2=70+n2.x*(W-140), y2=H-34-((f+1)*(H-70)/14);
        const active=f===state.floor&&state.available.includes(i);
        edges+=`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" class="edge ${active?'edge-active':''}"/>`;
      });
    });
  });
  state.map.forEach((floor,f)=>{
    const y=H-34-(f*(H-70)/14);
    floor.forEach((node,i)=>{
      const x=70+node.x*(W-140), meta=NODE_META[node.type];
      const avail=f===state.floor&&state.available.includes(i);
      const done=f<state.floor||(f===state.floor&&state.currentNode===i);
      nodes+=`<g class="node ${avail?'node-avail':''} ${done?'node-done':''}" ${avail?`data-action="node" data-index="${i}"`:''}>
        <circle cx="${x}" cy="${y}" r="${node.type==='boss'?27:21}" fill="${meta.color}"/>
        <text x="${x}" y="${y+7}" text-anchor="middle" font-size="${node.type==='boss'?26:20}">${meta.icon}</text>
        ${avail?`<text x="${x}" y="${y+40}" text-anchor="middle" class="node-label">${meta.label}</text>`:''}
        ${node.type==='boss'?`<text x="${x}" y="${y+44}" text-anchor="middle" class="node-label">${meta.label}</text>`:''}
      </g>`;
    });
    nodes+=`<text x="18" y="${y+5}" class="floor-label">${f+1}</text>`;
  });
  return `<main class="stage panel-stage">
    <h1 class="screen-title">🗺 The Glasshouse — 15 Floors to Winter</h1>
    <p class="screen-sub">Choose a glowing node. ⚔ Battle &nbsp; 👑 Elite (relic) &nbsp; 🔥 Rest &nbsp; 🪙 Shop &nbsp; ❓ Event &nbsp; 🎁 Treasure &nbsp; ❄ Boss</p>
    <svg class="map-svg" viewBox="0 0 ${W} ${H}">${edges}${nodes}</svg>
  </main>`;
}
export function rewardHtml(state){
  const cards=state.rewardCards.map((c,i)=>cardHtml(c,`data-action="reward" data-index="${i}"`)).join('');
  const relic=state.rewardRelic?relicById(state.rewardRelic):null;
  return `<main class="stage panel-stage">
    <h1 class="screen-title">🌸 Victory! Choose a card</h1>
    <p class="screen-sub">+${state.rewardPollen} Pollen ${relic?`&nbsp;•&nbsp; Relic gained: ${relic.icon} <b>${esc(relic.name)}</b> — ${esc(relic.text)}`:''}</p>
    <div class="reward-row">${cards}</div>
    <button class="big-btn" data-action="skip-reward">Skip — take +15 Pollen instead</button>
  </main>`;
}
export function shopHtml(state){
  const items=state.shopCards.map((s,i)=>`<div class="shop-item">${cardHtml(s.card,`data-action="buy-card" data-index="${i}" ${state.pollen<s.price||s.sold?'disabled':''}`)}
    <div class="price">${s.sold?'SOLD':`🪙 ${s.price} Pollen`}</div></div>`).join('');
  const relic=state.shopRelic?relicById(state.shopRelic):null;
  return `<main class="stage panel-stage">
    <h1 class="screen-title">🪙 Pollen Shop</h1>
    <p class="screen-sub">You have 🪙 ${state.pollen} Pollen. Seeds bloom next turn — Sun cards bloom them now.</p>
    <div class="reward-row">${items}</div>
    <div class="shop-actions">
      ${relic?`<button class="big-btn" data-action="buy-relic" ${state.pollen<150?'disabled':''}>${relic.icon} ${esc(relic.name)} — 🪙 150<br><small>${esc(relic.text)}</small></button>`:''}
      <button class="big-btn" data-action="buy-heal" ${state.pollen<50?'disabled':''}>💚 Heal 20 HP — 🪙 50</button>
      <button class="big-btn" data-action="leave">Leave shop ▶</button>
    </div>
  </main>`;
}
export function restHtml(state){
  const upgradable=state.deck.map((c,i)=>({c,i})).filter(x=>!x.c.upgraded).slice(0,5);
  return `<main class="stage panel-stage">
    <h1 class="screen-title">🔥 Rest Site</h1>
    <p class="screen-sub">Warm light, quiet leaves. Heal, or sharpen one card forever.</p>
    <div class="shop-actions">
      <button class="big-btn" data-action="rest-heal">💚 Heal ${Math.round(state.maxHp*0.3)} HP (30%)</button>
    </div>
    <p class="screen-sub">— or upgrade a card (+50% numbers) —</p>
    <div class="reward-row">${upgradable.map(({c,i})=>cardHtml(c,`data-action="upgrade" data-index="${i}"`)).join('')}</div>
  </main>`;
}
export function eventHtml(state){
  return `<main class="stage panel-stage">
    <h1 class="screen-title">❓ ${esc(state.event.title)}</h1>
    <p class="screen-sub big-text">${esc(state.event.text)}</p>
    <div class="shop-actions">
      ${state.event.choices.map((c,i)=>`<button class="big-btn" data-action="event" data-index="${i}">${esc(c.label)}</button>`).join('')}
    </div>
  </main>`;
}
export function titleHtml(state){
  return `<main class="stage title-stage">
    <div class="title-card">
      <h1>🌿 GLASSHOUSE<br>GAMBIT 🌸</h1>
      <p class="tagline">A botanical roguelike deckbuilder. Plant Seeds today —<br>they <b>BLOOM</b> tomorrow. Sun cards bloom them <b>NOW</b>.</p>
      <div class="how">
        <span>🌱 <b>Seed</b> plant → blooms next turn</span>
        <span>☀ <b>Sun</b> bloom everything instantly</span>
        <span>❄ <b>Chill</b> freezes your planted Seeds</span>
        <span>✂ <b>Prune</b> exhaust for Energy</span>
      </div>
      <button class="big-btn start-btn" data-action="start">▶ CLIMB 15 FLOORS — FACE THE FIRST WINTER</button>
      <p class="dim">Mouse or keys 1-5 to play cards • Space = end turn • Seed ${state.seed} (?seed= to replay a run)</p>
    </div>
    <div class="title-chars">${gardenerSvg()}</div>
  </main>`;
}
export function endHtml(state){
  const win=state.screen==='win';
  return `<main class="stage panel-stage">
    <h1 class="screen-title">${win?'🌸 SPRING RETURNS — YOU WIN!':'❄ THE GLASSHOUSE FREEZES'}</h1>
    <p class="screen-sub big-text">${win
      ?'The First Winter melts into dew. Every seed you planted was a promise kept.'
      :`Mara falls on floor ${state.floor+1}. The seeds wait for a warmer hand.`}</p>
    <p class="screen-sub">Floors cleared: ${state.floor} / 15 &nbsp;•&nbsp; Deck: ${state.deck.length} cards &nbsp;•&nbsp; Relics: ${state.relics.length} &nbsp;•&nbsp; Pollen: ${state.pollen}</p>
    <button class="big-btn start-btn" data-action="restart">↻ NEW RUN</button>
  </main>`;
}
