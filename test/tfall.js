module.exports=async(p,E,shot)=>{
  const r=await E(()=>{const O=window.__oosht,P=O.P;O.goFoot();const v=O.W.parkedV.find(v=>v.t.two);const fx=Math.sin(v.h),fy=-Math.cos(v.h);P.x=v.x+Math.cos(v.h)*1.0;P.y=v.y+Math.sin(v.h)*1.0;const c=O.findContextX();O.LIFE.ctx=c;O.useContext();return {ctx:c&&c.label,type:P.type,foot:O.FOOT.on};});
  console.log('ENTER',JSON.stringify(r));await p.waitForTimeout(800);
  const s=await E(()=>{const O=window.__oosht,P=O.P;const b=O.W.bld.find(b=>b.maxx-b.minx>10&&b.maxy-b.miny>10);const cx=(b.minx+b.maxx)/2;let y=b.maxy+12;P.x=cx;P.y=y;P.h=0;P.s=16;O.input.gas=1;return {foot:O.FOOT.on,type:P.type};});
  console.log('RIDE',JSON.stringify(s));await p.waitForTimeout(1500);
  const a=await E(()=>{const O=window.__oosht,P=O.P;return {foot:O.FOOT.on,down:O.LIFE.downT,x:P.x,y:P.y,elev:P.elev,z:O.LIFE.z,inp:[O.input.gas,O.input.brake,O.input.jx,O.input.jy]};});
  console.log('AFTER',JSON.stringify(a));await p.waitForTimeout(2500);await shot('fall_a');
  // try to walk away: backwards (south) then sideways
  for(const [jx,jy] of [[0,-1],[1,0],[-1,0],[0,1]]){const b=await E(([jx,jy])=>{const O=window.__oosht,P=O.P;O.input.gas=0;O.input.jx=jx;O.input.jy=jy;return [P.x,P.y];},[jx,jy]);await p.waitForTimeout(1500);
    console.log('MOVE',jx,jy,JSON.stringify(await E(b=>{const O=window.__oosht,P=O.P;return {d:Math.hypot(P.x-b[0],P.y-b[1]).toFixed(2),down:O.LIFE.downT,foot:O.FOOT.on,ride:!!O.FOOT.ride,inB:!!O.inBuilding(P.x,P.y),elev:P.elev,z:O.LIFE.z};},b)));}
};
