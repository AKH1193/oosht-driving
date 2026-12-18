module.exports=async(p,E,shot)=>{
  await E(()=>{const O=window.__oosht,P=O.P;O.goFoot();const s=O.METRO.stations[0];window.__st=s;const c=Math.cos(s.h),sn=Math.sin(s.h);const u=13.4,v=-12;P.x=s.x+c*u-sn*v;P.y=s.y+sn*u+c*v;P.elev=0;P.h=Math.atan2(-sn,-c);O.CAM.yaw=P.h+.5;O.input.gas=1;window.__t0=performance.now();window.__log=[];
    const f=()=>{const[u2,v2]=O.stLocal(s,P.x,P.y);window.__log.push([((performance.now()-window.__t0)/1000).toFixed(1),v2.toFixed(1),P.elev.toFixed(2)]);if(P.elev<12&&window.__log.length<900)requestAnimationFrame(f);};f();});
  await p.waitForTimeout(3500);await shot('st_mid');await p.waitForTimeout(6000);
  const L=await E(()=>{window.__oosht.input.gas=0;return window.__log.filter((_,i)=>i%25==0).concat([window.__log[window.__log.length-1]]);});console.log('CLIMB',JSON.stringify(L));
  await shot('st_top');
  // lorry: walk into a works lorry
  const r=await E(()=>{const O=window.__oosht,P=O.P;P.elev=0;const w=O.CITY.works[0];if(!w)return 'none';const fx=Math.sin(w.h),fy=-Math.cos(w.h),rx=Math.cos(w.h),ry=Math.sin(w.h);P.x=w.x+rx*3;P.y=w.y+ry*3;P.h=Math.atan2(-rx,ry);window.__w=w;O.input.jy=0;O.input.gas=1;return 1;});
  await p.waitForTimeout(2500);
  console.log('LORRY',JSON.stringify(await E(()=>{const O=window.__oosht,P=O.P,w=window.__w;O.input.gas=0;const dx=P.x-w.x,dy=P.y-w.y;return {lateral:(dx*Math.cos(w.h)+dy*Math.sin(w.h)).toFixed(2)};})));
};
