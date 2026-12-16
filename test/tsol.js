module.exports=async(p,E,shot)=>{
  await p.waitForTimeout(2000);
  console.log(await E(()=>{const o=window.__oosht,P=o.P;
    o.DISTRICTS.unshift({id:'t',name:'Barrio Del Sol',tag:'test',col:'#D32F2F',rgb:[1,0,0],faction:'diablos',ped:['M','H'],car:['M','H'],c:[],w:[{x:P.x,y:P.y,r:900}]});
    let g=0,a=0,n=0;for(let i=0;i<300;i++){const q=o.spawnPed();if(!q)continue;n++;if(q.gang){g++;if(q.armed)a++;}}
    o.DISTRICTS[0].faction='vanguard';o.COP.level=0;o.offence('assault',1);const lvl=o.COP.level;
    return `spawned ${n} gang ${g} armed ${a} | vanguard offence -> level ${lvl} | start ${JSON.stringify(o.AREAS.slice(0,3).map(a=>a.label))}`;}));
  await p.waitForTimeout(1500);await shot('sol');
};
