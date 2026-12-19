module.exports=async(p,E,shot)=>{await p.waitForTimeout(3000);
  await E(()=>{const o=window.__oosht,P=o.P;o.AIR.runways=[{ax:P.x-1500,ay:P.y-600,bx:P.x+1500,by:P.y-600}];o.buildAirfield();});
  await E(()=>{const o=window.__oosht;const sk=o.AIR.planes.find(p=>p.type==='valkyrie')||o.AIR.planes[0];o.startFlight(sk);});
  await p.waitForTimeout(1500);await shot('tw5_ground');
  console.log(await E(()=>document.getElementById('flyHud').textContent+' | '+document.getElementById('flyTip').textContent));
};
