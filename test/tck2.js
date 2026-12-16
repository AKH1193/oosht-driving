module.exports=async(p,E,shot)=>{
  for(const t of ['sedan','hatch','suv','veloce']){await E((t)=>{const o=window.__oosht;o.P.type=t;o.P.skin=null;o.CAM.mode='cockpit';},t);await p.waitForTimeout(900);await shot('ck2_'+t);}
  /* stall collision on foot */
  console.log(await E(()=>{const o=window.__oosht;o.goFoot();const v=o.getPeds().find(q=>q.cart!=null&&q.state==='static');if(!v)return 'no stall vendor';o.P.x=v.cx;o.P.y=v.cy;o.stallTick();return 'pushed '+Math.hypot(o.P.x-v.cx,o.P.y-v.cy).toFixed(2)+' m from stall centre';}));
};
