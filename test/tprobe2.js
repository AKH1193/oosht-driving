module.exports=async(p,E,shot)=>{
  await E(()=>{window.__oosht.goFoot();});await p.waitForTimeout(500);
  for(const kind of['shop','house','bar']){
  const ib=await E(kind=>{const O=window.__oosht,P=O.P;const b=O.W.bld.find(b=>O.doorOf(b)&&O.kindOf(b)===kind);if(!b)return 'none';O.enterBuilding(b);return {k:O.INT.kind,W:O.INT.W,D:O.INT.D,items:O.INT.items.map(i=>i.label),npcs:O.INT.npcs.length};},kind);
  console.log('INT',JSON.stringify(ib));if(ib==='none')continue;
  await p.waitForTimeout(400);
  const a=await E(()=>{const P=window.__oosht.P;return [P.x,P.y];});
  await E(()=>{const O=window.__oosht;O.JOY&&0;O.input.jy=1;O.input.jx=.2;});await p.waitForTimeout(2500);
  console.log('moved',JSON.stringify(await E(a=>{const O=window.__oosht,P=O.P;O.input.jy=0;O.input.jx=0;return {d:Math.hypot(P.x-a[0],P.y-a[1]),ctl:getComputedStyle(document.querySelector('.ctl-foot')).display,joy:getComputedStyle(document.querySelector('#joyZone')).display,hud:document.querySelector('#hud').className,ctx:(O.findContext()||{}).label};},a)));
  await shot('probe_int_'+kind);await E(()=>window.__oosht.leaveBuilding());}
};
