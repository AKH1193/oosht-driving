module.exports=async(p,E,shot)=>{
  await E(()=>{const O=window.__oosht;O.setTod('noon');O.STORM.chk=1e9;O.STORM.on=false;});await p.waitForTimeout(2500);await shot('lk_drive');
  await E(()=>{const O=window.__oosht,P=O.P;O.goFoot();const b=O.W.bld.filter(b=>b.h>=10).sort((a,b)=>b.h-a.h)[0];const s=O.nearestSeg(b.cx,b.cy,80).seg;const t=((b.cx-s.ax)*(s.bx-s.ax)+(b.cy-s.ay)*(s.by-s.ay))/s.len/s.len;const qx=s.ax+(s.bx-s.ax)*t,qy=s.ay+(s.by-s.ay)*t;
    const dx=qx-b.cx,dy=qy-b.cy,l=Math.hypot(dx,dy);P.x=qx+dx/l*6;P.y=qy+dy/l*6;P.h=Math.atan2(-dx,dy);O.CAM.yaw=P.h;window.__b=b;});
  await p.waitForTimeout(2500);await shot('lk_foot');
  await E(()=>{const O=window.__oosht;O.setTod('evening');});await p.waitForTimeout(2000);await shot('lk_eve');
};
