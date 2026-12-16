module.exports=async(p,E,shot)=>{
  await E(()=>{const O=window.__oosht,P=O.P;O.PV.dbg=[];const v=O.W.parkedV.filter(v=>v.t.two)[1];const fx=Math.sin(v.h),fy=-Math.cos(v.h);
    const n=O.nearestSeg(v.x,v.y,30);const s=n.seg;const dx=(s.bx-s.ax)/s.len,dy=(s.by-s.ay)/s.len,t=(v.x-s.ax)*dx+(v.y-s.ay)*dy;const cx=s.ax+dx*t,cy=s.ay+dy*t;const l=Math.hypot(cx-v.x,cy-v.y);const tx=(cx-v.x)/l,ty=(cy-v.y)/l;
    P.x=v.x+tx*1.0-fx*7;P.y=v.y+ty*1.0-fy*7;P.h=v.h;P.s=11;O.CAM.yaw=P.h;O.input.gas=1;});
  await p.waitForTimeout(2000);console.log(JSON.stringify(await E(()=>window.__oosht.PV.dbg.slice(0,12))));};
