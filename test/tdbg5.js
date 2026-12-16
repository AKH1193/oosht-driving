module.exports=async(p,E,shot)=>{
  await E(()=>{window.__oosht.goFoot();});await p.waitForTimeout(600);
  const r=await E(()=>{const O=window.__oosht,P=O.P;const b=O.W.bld.find(b=>O.doorOf(b)&&O.kindOf(b)==='bar');O.enterBuildingX(b);const it=O.INT.items.find(i=>/bar till/.test(i.label));const w0=O.profile.wallet;
    // stand next to it
    const IL=(ix,iz)=>[O.INT.door.x+O.INT.f[0]*iz+O.INT.r[0]*ix,O.INT.door.y+O.INT.f[1]*iz+O.INT.r[1]*ix];const w=IL(it.ix,it.iz+.5);P.x=w[0];P.y=w[1];
    const ctx=O.findContextX();const lbl=ctx&&ctx.label;O.LIFE.ctx=ctx;O.useContext();return {lbl,gain:O.profile.wallet-w0,fighters:O.INT.npcs.filter(n=>n.anim==='fight').length,hp:O.LIFE.hp};});
  console.log('BAR',JSON.stringify(r));await p.waitForTimeout(4000);
  console.log('BAR after',JSON.stringify(await E(()=>{const O=window.__oosht;return {hp:O.LIFE.hp,fighters:O.INT.npcs.filter(n=>n.anim==='fight').length};})));
  await shot('ph_bar');
  // punch the bouncer a few times
  for(let i=0;i<8;i++){await E(()=>window.__oosht.doAttackX());await p.waitForTimeout(450);}
  console.log('BAR fight',JSON.stringify(await E(()=>{const O=window.__oosht;return {hp:O.LIFE.hp,down:O.INT.npcs.filter(n=>n.down).length};})));
  await E(()=>{window.__oosht.leaveBuildingX();});await p.waitForTimeout(400);
  console.log('LEFT',JSON.stringify(await E(()=>{const O=window.__oosht;return {cop:O.COP.level};})));
  // traffic hits Tony
  const t=await E(()=>{const O=window.__oosht,P=O.P;O.LIFE.hp=100;const a=O.agentsL().find(a=>!a.t.two&&a.t.len<6);if(!a)return 'none';const fx=Math.sin(a.h),fy=-Math.cos(a.h);P.x=a.x+fx*1.5;P.y=a.y+fy*1.5;a.v=11;window.__a=a;return {v:a.v};});
  await p.waitForTimeout(300);
  console.log('HIT',JSON.stringify(t),JSON.stringify(await E(()=>{const O=window.__oosht,P=O.P,a=window.__a;return {hp:O.LIFE.hp,down:O.LIFE.downT,inB:!!O.inBuilding(P.x,P.y),d:Math.hypot(P.x-a.x,P.y-a.y).toFixed(2)};})));
};
