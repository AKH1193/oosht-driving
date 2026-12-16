module.exports=async(p,E,shot)=>{
  const q=async(t)=>console.log(t,await E(()=>{const o=window.__oosht;return JSON.stringify({st:o.state,static:o.STATIC.on,mon:o.MON.map(m=>m.kind+':'+Math.round(Math.hypot(m.x-o.P.x,m.y-o.P.y))).join(','),rifts:o.RIFTS.length,built:o.STS.map(s=>s.built?1:0).join(''),hp:Math.round(o.LIFE.hp),ctx:o.LIFE.ctx&&o.LIFE.ctx.label});}));
  await E(()=>{const o=window.__oosht,P=o.P;for(const[i,dx]of[[0,60],[1,-400],[2,500]]){const ll=o.w2ll(P.x+dx,P.y+30);o.STS[i].lat=ll[0];o.STS[i].lon=ll[1];}o.siteTick();});
  await q('sites');
  await E(()=>{const o=window.__oosht;o.goFoot();const m=o.STS[0];o.P.x=m.door.x;o.P.y=m.door.y;});await p.waitForTimeout(600);await q('at door');
  await E(()=>{const o=window.__oosht;const c=o.findContext();if(c&&c.it)c.it.fn();});await p.waitForTimeout(400);await q('door opened');
  await shot('st0');
  await E(()=>{const o=window.__oosht;o.enterStatic(o.STS[0].rift);});await p.waitForTimeout(2500);await q('in static');await shot('st1');
  /* weapons: give flamer and burn the bloom */
  console.log(await E(()=>{const o=window.__oosht;const b=o.MON.find(m=>m.kind==='bloom');const h0=b.hp;o.hurtMon(b,100,'gun');const h1=b.hp;o.LIFE.cur='flamer';o.hurtMon(b,100,'gun');return 'bloom hp '+h0+' -> bullets '+h1+' -> fire '+b.hp;}));
  await E(()=>{const o=window.__oosht;o.exitStatic();});await p.waitForTimeout(500);await q('out');
};
