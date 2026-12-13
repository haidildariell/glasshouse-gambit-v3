// Branching 15-floor map. Each floor has 2-4 nodes; edges link to the next floor.
export const NODE_META = {
  battle:{icon:'⚔',label:'Battle',color:'#e0654a'},
  elite:{icon:'👑',label:'Elite',color:'#f2b134'},
  rest:{icon:'🔥',label:'Rest Site',color:'#7fc96b'},
  shop:{icon:'🪙',label:'Shop',color:'#e8c85a'},
  event:{icon:'❓',label:'Event',color:'#b48ce8'},
  treasure:{icon:'🎁',label:'Treasure',color:'#5ac8e8'},
  boss:{icon:'❄',label:'THE FIRST WINTER',color:'#aee3ff'},
};
export function generateMap(rng){
  const floors=[];
  for(let f=0;f<15;f++){
    if(f===14){ floors.push([{type:'boss',x:0.5,edges:[]}]); continue; }
    const count = f===0?3:2+Math.floor(rng()*3);
    const nodes=[];
    for(let i=0;i<count;i++){
      let type='battle';
      const r=rng();
      if(f===7) type = i===0?'treasure':'battle';
      else if(f===13) type='rest';
      else if(f>2 && r<0.14) type='elite';
      else if(r<0.26) type='event';
      else if(r<0.36) type='shop';
      else if(r<0.46 && f>1) type='rest';
      nodes.push({type,x:(i+1)/(count+1)+(rng()-0.5)*0.06,edges:[]});
    }
    floors.push(nodes);
  }
  for(let f=0;f<14;f++){
    floors[f].forEach((node,i)=>{
      const next=floors[f+1];
      const near=next.map((n,j)=>[Math.abs(n.x-node.x),j]).sort((a,b)=>a[0]-b[0]);
      node.edges=[near[0][1]];
      if(next.length>1 && rng()<0.55 && near[1]) node.edges.push(near[1][1]);
      node.edges=[...new Set(node.edges)];
    });
    // guarantee every next node is reachable
    floors[f+1].forEach((n,j)=>{
      if(!floors[f].some(node=>node.edges.includes(j))){
        let best=0,bd=9; floors[f].forEach((node,i)=>{const d=Math.abs(node.x-n.x);if(d<bd){bd=d;best=i;}});
        floors[f][best].edges.push(j);
      }
    });
  }
  return floors;
}
