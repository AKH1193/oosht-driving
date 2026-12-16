module.exports=async(p,E,shot)=>{
  await E(()=>{const o=window.__oosht,P=o.P;o.AIR.runways=[{ax:P.x-1500,ay:P.y-600,bx:P.x+1500,by:P.y-600}];o.buildAirfield();});
  await E(()=>{const o=window.__oosht;const sk=o.AIR.planes.find(p=>p.type==='skylark');o.startFlight(sk);o.FLY.ground=false;o.FLY.z=120;o.FLY.v=50;});
  await p.waitForTimeout(300);await E(()=>window.__oosht.bailOut());
  for(let i=0;i<16;i++){await p.waitForTimeout(700);console.log(await E(()=>{const o=window.__oosht;return [o.state,o.PARA.on,o.PARA.z.toFixed(0),o.LIFE.hp.toFixed(0),o.P.elev&&o.P.elev.toFixed(0)].join(' ');}));}
};
