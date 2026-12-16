module.exports=async(p,E,shot)=>{
  await E(()=>{const o=window.__oosht,P=o.P;o.AIR.runways=[{ax:P.x-1500,ay:P.y-600,bx:P.x+1500,by:P.y-600}];o.buildAirfield();});
  const s=async t=>console.log(t,await E(()=>{const o=window.__oosht;return JSON.stringify({st:o.state,foot:o.FOOT.on,fly:o.FLY.on,para:o.PARA.on,pz:o.PARA.z|0,t:+o.PARA.t.toFixed(2),err:window.__lastErr||''});}));
  await E(()=>{window.addEventListener('error',e=>window.__lastErr=e.message);});
  await E(()=>{const o=window.__oosht;const sk=o.AIR.planes.find(p=>p.type==='skylark');o.startFlight(sk);o.FLY.ground=false;o.FLY.z=200;o.FLY.v=50;});
  await p.waitForTimeout(500);await s('flying');
  await E(()=>window.__oosht.bailOut());await p.waitForTimeout(1500);await s('bailed');
};
