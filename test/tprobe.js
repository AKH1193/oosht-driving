module.exports=async(p,E,shot)=>{
  const r=await E(()=>{const O=window.__oosht;const M=O.METRO;O.goFoot&&O.goFoot();
    const out={stations:M.stations.length,piers:(M.piers||[]).length};
    // piers on carriageway
    let onRoad=0;for(const o of M.piers||[]){const n=O.nearestSeg(o.x,o.y,40);if(n.seg&&n.edge<0)onRoad++;}out.onRoad=onRoad;
    return out;});
  console.log('METRO',JSON.stringify(r));
  // stairs walk
  const st=await E(()=>{const O=window.__oosht,M=O.METRO,P=O.P;const s=M.stations[0];if(!s)return 'nostation';const c=Math.cos(s.h),sn=Math.sin(s.h);
    const u=13.4,v=-8;P.x=s.x+c*u-sn*v;P.y=s.y+sn*u+c*v;P.elev=0;P.h=s.h+Math.PI;window.__st=s;return {h:s.h};});
  console.log('ST',JSON.stringify(st));
  for(const hh of[0,Math.PI]){await E(hh=>{const O=window.__oosht,P=O.P,s=window.__st;const c=Math.cos(s.h),sn=Math.sin(s.h);const u=13.4,v=-8;P.x=s.x+c*u-sn*v;P.y=s.y+sn*u+c*v;P.elev=0;
     // face +v direction: world dir of +v = (-sin h, cos h)
     P.h=Math.atan2(-sn,-c)+hh;O.CAM.yaw=P.h;O.input.gas=1;},hh);
    await p.waitForTimeout(6000);
    console.log('walk',hh,JSON.stringify(await E(()=>{const O=window.__oosht,P=O.P,s=window.__st;O.input.gas=0;const dx=P.x-s.x,dy=P.y-s.y,c=Math.cos(s.h),sn=Math.sin(s.h);return {u:dx*c+dy*sn,v:-dx*sn+dy*c,elev:P.elev};})));}
  await shot('probe_st');
  // interior
  const ib=await E(()=>{const O=window.__oosht,P=O.P;const b=O.W.buildings.find(b=>O.doorOf(b)&&O.kindOf(b)==='shop')||O.W.buildings.find(b=>O.doorOf(b));O.enterBuilding(b);return {k:O.INT.kind,W:O.INT.W,D:O.INT.D,x:P.x,y:P.y};});
  console.log('INT',JSON.stringify(ib));
  await E(()=>{const O=window.__oosht;O.input.jy=1;O.input.jx=0;});await p.waitForTimeout(1500);
  console.log('INT moved',JSON.stringify(await E(()=>{const O=window.__oosht,P=O.P;O.input.jy=0;return {x:P.x,y:P.y,ctl:getComputedStyle(document.querySelector('.ctl-foot')).display,joy:getComputedStyle(document.querySelector('#joyZone')).display,hud:document.querySelector('#hud').className};})));
  await shot('probe_int');
};
