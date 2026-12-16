module.exports=async(p,E,shot)=>{
  const W=ms=>p.waitForTimeout(ms);
  console.log('METRO',JSON.stringify(await E(()=>{const O=window.__oosht,M=O.METRO;let on=0;for(const o of M.piers){const n=O.nearestSeg(o.x,o.y,40,s=>!s.w.br);if(n.seg&&n.edge<0)on++;}return {piers:M.piers.length,onRoad:on,peds:O.peds().length};})));
  // stairs
  await E(()=>{const O=window.__oosht,P=O.P;O.goFoot();const s=O.METRO.stations[0];window.__st=s;const c=Math.cos(s.h),sn=Math.sin(s.h);const u=13.4,v=-8;P.x=s.x+c*u-sn*v;P.y=s.y+sn*u+c*v;P.elev=0;P.h=Math.atan2(-sn,-c);O.CAM.yaw=P.h;O.input.gas=1;});
  await W(9000);
  console.log('STAIRS',JSON.stringify(await E(()=>{const O=window.__oosht,P=O.P,s=window.__st;O.input.gas=0;const[u,v]=O.stLocal(s,P.x,P.y);return {u,v,elev:P.elev,ctx:(O.findContext()||{}).label};})));
  await shot('ph_stairs');
  // walk onto platform and take the metro? use arrival directly
  console.log('ARRIVE',JSON.stringify(await E(()=>{const O=window.__oosht,M=O.METRO,P=O.P;const a=M.stations[0],b=M.stations.find(t=>t!==a&&t.l===a.l)||a;M.ride={l:a.l,from:a,to:b,s:b.s,s1:b.s,dir:1,v:0,t:0,phase:'ride'};O.metroArriveX();return {elev:P.elev,st:!!P.metroSt};})));
  await W(1500);await shot('ph_platform');
  console.log('PLAT after',JSON.stringify(await E(()=>{const P=window.__oosht.P;return {elev:P.elev};})));
  // stuck against a wall must not teleport
  const wall=await E(()=>{const O=window.__oosht,P=O.P;P.elev=0;const b=O.W.bld.find(b=>b.maxx-b.minx>8);const cx=(b.minx+b.maxx)/2,cy=b.maxy+1.2;let y=cy;while(O.inBuilding(cx,y-.3)==null&&y>b.miny)y-=.3;P.x=cx;P.y=cy;P.h=0;O.CAM.yaw=0;O.input.gas=1;return [P.x,P.y];});
  await W(7000);
  console.log('WALL',JSON.stringify(await E(a=>{const O=window.__oosht,P=O.P;O.input.gas=0;return {moved:Math.hypot(P.x-a[0],P.y-a[1]),inB:!!O.inBuilding(P.x,P.y)};},wall)));
};
