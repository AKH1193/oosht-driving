module.exports=async(p,E,shot)=>{
  await E(()=>{const o=window.__oosht,P=o.P;o.AIR.runways=[{ax:P.x-1500,ay:P.y-600,bx:P.x+1500,by:P.y-600}];o.buildAirfield();});
  const s=async t=>console.log(t,await E(()=>{const o=window.__oosht,F=o.FLY;return JSON.stringify({st:o.state,fly:F.on,z:+F.z.toFixed(1),spool:+(F.spool||0).toFixed(2),g:F.ground,v:+F.v.toFixed(1),hud:document.querySelector('#flyHud').textContent});}));
  await E(()=>{const o=window.__oosht;const h=o.AIR.planes.find(p=>p.type==='maverick');o.startFlight(h);});
  for(let i=0;i<40;i++){await E(()=>{window.__oosht.input.gas=true;});await p.waitForTimeout(100);}await s('heli up');
  await E(()=>{window.__oosht.input.gas=false;window.__oosht.CAM.mode='chase';});await p.waitForTimeout(800);await shot('heli');
  /* airfield overview from a parked Titan */
  await E(()=>{const o=window.__oosht;o.FLY.on=false;const t=o.AIR.planes.find(p=>p.type==='titan');o.startFlight(t,{free:true});});await p.waitForTimeout(1200);await shot('titan');await s('titan');
  /* school + smuggler start */
  console.log(await E(()=>{const o=window.__oosht;o.FLY.on=false;o.profile.wallet=99999;o.schoolStart();return 'school '+o.SCH.on+' rings '+o.SCH.rings.length+' plane '+o.FLY.spec.name;}));
  await p.waitForTimeout(1200);await shot('school');
};
