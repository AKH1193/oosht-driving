module.exports=async(p,E,shot)=>{
  await E(()=>{const O=window.__oosht,P=O.P;O.goFoot();const vs=O.W.parkedV.filter(v=>v.t.two);const v=vs[0];P.x=v.x+Math.cos(v.h)*1.0;P.y=v.y+Math.sin(v.h)*1.0;const c=O.findContextX();O.LIFE.ctx=c;O.useContext();});
  await p.waitForTimeout(500);
  await E(()=>{const O=window.__oosht,P=O.P;const bs=O.W.bld.filter(b=>b.maxx-b.minx>8&&b.maxy-b.miny>8);const b=bs[0];const cx=(b.minx+b.maxx)/2;P.x=cx+.6;P.y=b.maxy+10;P.h=0;P.s=16;O.input.gas=1;});
  await p.waitForTimeout(1200);await E(()=>{window.__oosht.input.gas=0;});await p.waitForTimeout(2600);
  const info=await E(()=>{const O=window.__oosht,P=O.P;const o={P:[P.x.toFixed(2),P.y.toFixed(2),P.h.toFixed(2)],s:P.s,elev:P.elev,z:O.LIFE.z,down:O.LIFE.downT,parked:O.FOOT.parked&&[O.FOOT.parked.x.toFixed(2),O.FOOT.parked.y.toFixed(2),O.FOOT.parked.type],ride:!!O.FOOT.ride,job:!!O.FOOT.job,metro:!!O.METRO.ride,int:O.INT.on,dead:O.LIFE.dead,state:O.state,roof:!!(window.__oosht.ROOF&&window.__oosht.ROOF.a)};
    o.inB=[0,1,2,3].map(k=>{const a=k*Math.PI/2;return !!O.inBuilding(P.x+Math.sin(a)*.5,P.y-Math.cos(a)*.5);});return o;});
  console.log('INFO',JSON.stringify(info));
  for(const ang of[3.14,1.57]){await E(a=>{const O=window.__oosht,P=O.P;P.h=a;O.input.gas=1;window.__s=[];const f=()=>{window.__s.push([P.x.toFixed(2),P.y.toFixed(2),P.s.toFixed(2),O.LIFE.downT.toFixed(2)]);if(window.__s.length<12)requestAnimationFrame(f);};f();},ang);await p.waitForTimeout(900);
    console.log('TRACE',ang,JSON.stringify(await E(()=>{window.__oosht.input.gas=0;return window.__s;})));}
};
