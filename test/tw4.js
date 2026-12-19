module.exports=async(p,E,shot)=>{await p.waitForTimeout(4000);
  console.log(JSON.stringify(await E(()=>{const O=window.__oosht;O.stsRelocate();return O.OV?1:0;})));
  await E(()=>{const O=window.__oosht;const z=10,g=O.w2gX(0,0),sc=Math.pow(2,14-z)*4096;const tx=Math.floor(g[0]/sc),ty=Math.floor(g[1]/sc);
    const sq=(a,b,c,d)=>[a,b,c,b,c,d,a,d,a,b];
    const L={water:{extent:4096,features:[{type:3,tags:{},geom:[sq(2600,0,4096,4096)]}]},park:{extent:4096,features:[{type:3,tags:{},geom:[sq(500,500,1200,1100)]}]},
      transportation:{extent:4096,features:[{type:2,tags:{class:'motorway'},geom:[[0,1500,4096,1700]]},{type:2,tags:{class:'primary'},geom:[[1000,0,1100,4096]]},{type:2,tags:{class:'secondary'},geom:[[0,3000,2600,2900]]}]},
      aeroway:{extent:4096,features:[{type:2,tags:{class:'runway'},geom:[[300,2500,800,2350]]}]},
      place:{extent:4096,features:[{type:1,tags:{class:'city',name:'Testville'},geom:[[1800,2000]]},{type:1,tags:{class:'suburb',name:'Little Havana'},geom:[[1500,1200]]}]},
      aerodrome_label:{extent:4096,features:[{type:1,tags:{class:'international',name:'Test International',iata:'TST'},geom:[[550,2420]]}]}};
    for(const k of ['water','park','transportation','aeroway','place','aerodrome_label'])L[k].name=k;
    const T=O.ovParse(z,tx,ty,L);O.OV.key=O.ovKeyX();O.OV.tiles.set(z+'/'+tx+'/'+ty,T);O.OV.failT=1e9;
    O.openMap();O.BM.s=.008;O.BM.dirty=true;});
  await p.waitForTimeout(900);await shot('tw4_map');
  console.log(JSON.stringify(await E(()=>{const O=window.__oosht;return {air:O.airportList().map(a=>a.name)};})));
  await E(()=>{document.getElementById('mapStatic').click();});await p.waitForTimeout(700);await shot('tw4_static');
  console.log(JSON.stringify(await E(()=>document.getElementById('mapInfo').textContent)));
};
