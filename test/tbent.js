module.exports=async(p,E,shot)=>{
  const r=await E(()=>{const O=window.__oosht,P=O.P;const legs=O.METRO.piers.filter(o=>o.r===.62);if(!legs.length)return 'none';const o=legs[3];
    const n=O.nearestSeg(o.x,o.y,40);const s=n.seg;const dx=(s.bx-s.ax)/s.len,dy=(s.by-s.ay)/s.len;P.x=o.x+dx*22;P.y=o.y+dy*22;P.h=Math.atan2(-dx,dy);O.CAM.yaw=P.h;return legs.length;});
  console.log('legs',r);await p.waitForTimeout(2500);await shot('ph_bent');};
