module.exports=async(p,E,shot)=>{
  const res=[];
  for(let trial=0;trial<4;trial++){
  await E(tr=>{const O=window.__oosht,P=O.P;O.goFoot();const vs=O.W.parkedV.filter(v=>v.t.two&&!O.CITY.taken.has(v.key));const v=vs[tr];P.x=v.x+Math.cos(v.h)*1.0;P.y=v.y+Math.sin(v.h)*1.0;const c=O.findContextX();O.LIFE.ctx=c;O.useContext();},trial);
  await p.waitForTimeout(500);
  await E(tr=>{const O=window.__oosht,P=O.P;const bs=O.W.bld.filter(b=>b.maxx-b.minx>8&&b.maxy-b.miny>8);const b=bs[tr*7%bs.length];const cx=(b.minx+b.maxx)/2;P.x=cx+(tr%2?-.7:.6);P.y=b.maxy+10;P.h=0;P.s=16;O.input.gas=1;},trial);
  await p.waitForTimeout(1200);
  await E(()=>{const O=window.__oosht;O.input.gas=0;});await p.waitForTimeout(2600);
  const out=[];for(const ang of[0,1.57,3.14,4.71]){const b=await E(a=>{const O=window.__oosht,P=O.P;O.CAM.yaw=a;O.input.gas=0;P.h=a;O.input.gas=1;return [P.x,P.y];},ang);await p.waitForTimeout(900);
    out.push(await E(b=>{const O=window.__oosht,P=O.P;O.input.gas=0;return +Math.hypot(P.x-b[0],P.y-b[1]).toFixed(2);},b));}
  res.push({foot:await E(()=>window.__oosht.FOOT.on),moves:out});}
  console.log('FALL',JSON.stringify(res));
};
