module.exports=async(p,E,shot)=>{
  const R=await E(()=>{const o=window.__oosht,P=o.P;const out={};
    o.AIR.runways=[{ax:P.x-1500,ay:P.y-600,bx:P.x+1500,by:P.y-600}];o.buildAirfield();
    out.af=o.AF.on;out.roster=o.AIR.planes.map(p=>p.type+(p.locked?'(L)':'')+(p.z?'@'+p.z.toFixed(0):'')).join(',');
    /* fence: walk from outside to inside */
    const [gx,gy]=[o.AF.gate.x,o.AF.gate.y];out.gate=[gx|0,gy|0];
    return out;});
  console.log(JSON.stringify(R));
  // fly skylark
  const r2=await E(()=>{const o=window.__oosht;const sk=o.AIR.planes.find(p=>p.type==='skylark');o.startFlight(sk);return o.FLY.on+' '+o.FLY.spec.name;});console.log('start',r2);
  await E(()=>{const o=window.__oosht;window.__in=setInterval(()=>{const I=o.input||window.__oosht.input;},100);});
  // simulate: full throttle and pull up after a while via direct state
  for(let i=0;i<60;i++){await E(()=>{const o=window.__oosht;o.FLY.thr=1;o.FLY.h=o.FLY.h;});await p.waitForTimeout(100);}
  console.log('after roll',await E(()=>{const F=window.__oosht.FLY;return [F.v.toFixed(1),F.ground,F.z.toFixed(1)].join(' ');}));
  await shot('air1');
  // bail out test: put in air
  console.log(await E(()=>{const o=window.__oosht,F=o.FLY;F.ground=false;F.z=200;F.v=50;o.bailOut();return 'para '+o.PARA.on+' fly '+F.on;}));
  await p.waitForTimeout(2500);await shot('air2');
  console.log(await E(()=>{const o=window.__oosht;return 'para z '+o.PARA.z.toFixed(1)+' open '+o.PARA.open;}));
  // heli
  console.log(await E(()=>{const o=window.__oosht;o.PARA.on=false;o.P.elev=0;const h=o.AIR.planes.find(p=>p.type==='maverick');o.startFlight(h);return 'heli '+o.FLY.spec.name+' z '+o.FLY.z;}));
  for(let i=0;i<30;i++){await E(()=>{window.__oosht.input.gas=true;});await p.waitForTimeout(100);}
  console.log(await E(()=>{const F=window.__oosht.FLY;window.__oosht.input.gas=false;return 'heli z '+F.z.toFixed(1)+' spool '+F.spool.toFixed(2)+' ground '+F.ground;}));
  await shot('air3');
};
