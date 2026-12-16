module.exports=async(p,E,shot)=>{
  for(const sel of['two','car']){
  await E((sel)=>{const O=window.__oosht,P=O.P;const v=O.W.parkedV.filter(v=>sel==='two'?v.t.two:(!v.t.two&&v.t.k!=='auto'))[2];window.__v=v;
    const s=O.W.segs?null:null;const n=O.nearestSeg(v.x,v.y,30);const sg=n.seg;const dx=(sg.bx-sg.ax)/sg.len,dy=(sg.by-sg.ay)/sg.len;const t=(v.x-sg.ax)*dx+(v.y-sg.ay)*dy;
    v.x=sg.ax+dx*t;v.y=sg.ay+dy*t;v.h=Math.atan2(dx,-dy);window.__v0=[v.x,v.y];const fx=Math.sin(v.h),fy=-Math.cos(v.h);
    P.x=v.x-fx*8+(-fy)*0.4;P.y=v.y-fy*8+fx*0.4;P.h=v.h;P.s=11;O.CAM.yaw=P.h;O.input.gas=1;window.__log=[];window.__run=1;
    const f=()=>{window.__log.push([P.s.toFixed(1),Math.hypot(v.x-window.__v0[0],v.y-window.__v0[1]).toFixed(2),Math.hypot(v.vx||0,v.vy||0).toFixed(1),(v.h).toFixed(2)]);if(window.__run&&window.__log.length<100)requestAnimationFrame(f);};f();},sel);
  await p.waitForTimeout(2600);await shot('ph_'+sel);
  console.log(sel,JSON.stringify(await E(()=>{window.__oosht.input.gas=0;window.__run=0;return window.__log.filter((_,i)=>i%6==0);})));await p.waitForTimeout(300);}
};
