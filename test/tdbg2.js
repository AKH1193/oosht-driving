module.exports=async(p,E,shot)=>{
  for(const sel of['two','car']){
  await E((sel)=>{const O=window.__oosht,P=O.P;const v=O.W.parkedV.filter(v=>sel==='two'?v.t.two:(!v.t.two&&v.t.k!=='auto'))[1];window.__v=v;window.__v0=[v.x,v.y];const fx=Math.sin(v.h),fy=-Math.cos(v.h);
    const n=O.nearestSeg(v.x,v.y,30);const s=n.seg;const dx=(s.bx-s.ax)/s.len,dy=(s.by-s.ay)/s.len,t=(v.x-s.ax)*dx+(v.y-s.ay)*dy;const cx=s.ax+dx*t,cy=s.ay+dy*t;const l=Math.hypot(cx-v.x,cy-v.y);const tx=(cx-v.x)/l,ty=(cy-v.y)/l;
    P.x=v.x+tx*1.7-fx*7;P.y=v.y+ty*1.7-fy*7;P.h=v.h;P.s=11;O.CAM.yaw=P.h;O.input.gas=1;window.__log=[];
    const f=()=>{window.__log.push([P.s.toFixed(1),Math.hypot(v.x-window.__v0[0],v.y-window.__v0[1]).toFixed(2),Math.hypot(v.vx||0,v.vy||0).toFixed(1),(v.h).toFixed(2),O.FOOT.on?1:0]);if(window.__log.length<100)requestAnimationFrame(f);};f();},sel);
  await p.waitForTimeout(2600);await shot('ph_'+sel);
  console.log(sel,JSON.stringify(await E(()=>{window.__oosht.input.gas=0;return window.__log.filter((_,i)=>i%5==0);})));}
};
