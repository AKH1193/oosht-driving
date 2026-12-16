module.exports=async(p,E,shot)=>{
  const W=ms=>p.waitForTimeout(ms);
  const aim=async(sel,back)=>E(([sel,back])=>{const O=window.__oosht,P=O.P;const list=O.W.parkedV.filter(v=>sel==='two'?v.t.two:!v.t.two&&v.t.k!=='auto');const v=list[0];window.__v=v;window.__v0=[v.x,v.y,v.h];
    const fx=Math.sin(v.h),fy=-Math.cos(v.h);P.x=v.x-fx*back;P.y=v.y-fy*back;P.h=v.h;P.s=9;P.vx=P.vy=0;O.CAM.yaw=P.h;O.input.gas=1;O.input.brake=0;return {k:v.t.k,len:v.len};},[sel,back]);
  console.log('BIKE',JSON.stringify(await aim('two',9)));await W(2200);
  console.log('bike after',JSON.stringify(await E(()=>{const O=window.__oosht,P=O.P,v=window.__v;const r={moved:Math.hypot(v.x-window.__v0[0],v.y-window.__v0[1]).toFixed(2),roll:v.roll,pS:P.s.toFixed(1),foot:O.FOOT.on};O.input.gas=0;return r;})));
  await shot('ph_bike');
  await W(1500);
  console.log('CAR',JSON.stringify(await aim('car',9)));await W(2200);
  console.log('car after',JSON.stringify(await E(()=>{const O=window.__oosht,P=O.P,v=window.__v;const r={moved:Math.hypot(v.x-window.__v0[0],v.y-window.__v0[1]).toFixed(2),turn:(v.h-window.__v0[2]).toFixed(2),pS:P.s.toFixed(1)};O.input.gas=0;return r;})));
  await shot('ph_car');
  // tree: find a W.tG tree object (non-pier, non-col)
  console.log('TREE',JSON.stringify(await E(()=>{const O=window.__oosht,P=O.P;let t=null;for(const[,a]of O.W.tG)for(const o of a)if(!o.pier&&!o.col&&!o.pole){t=o;break;}if(!t)return 'none';window.__t=t;P.h=0;P.x=t.x+.3;P.y=t.y+9;P.s=9;O.input.gas=1;return [t.x,t.y,t.r];})));
  await W(2500);
  console.log('tree after',JSON.stringify(await E(()=>{const O=window.__oosht,P=O.P,t=window.__t;O.input.gas=0;return {gapFront:((P.y-t.y)-P.len/2).toFixed(2),len:P.len};})));
  await shot('ph_tree');
  // run over a ped
  console.log('PED',JSON.stringify(await E(()=>{const O=window.__oosht,P=O.P;const pd=O.peds().find(p=>p.state==='walk');if(!pd)return 'none';window.__p=pd;pd.state='static';pd.kind='stand';P.x=pd.x;P.y=pd.y+5;P.h=0;P.s=12;O.input.gas=1;window.__cash=O.W.pick.filter(k=>k.temp).length;return 1;})));
  await W(900);
  console.log('ped after',JSON.stringify(await E(()=>{const O=window.__oosht,p=window.__p;O.input.gas=0;O.input.brake=1;return {state:p.state,dead:p.dead,cash:O.W.pick.filter(k=>k.temp).length-window.__cash};})));
};
