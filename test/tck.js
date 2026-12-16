module.exports=async(p,E,shot)=>{
  for(const [t,st] of [['hatch',0],['hatch',.5],['sedan',-.6],['suv',0],['veloce',0]].slice(0,4)){
    await E(([t,st])=>{const o=window.__oosht,P=o.P;P.type=t;P.skin=null;o.CAM.mode='cockpit';P.s=12;window.__st=st;},[t,st]);
    for(let i=0;i<10;i++){await E(()=>{const o=window.__oosht;o.P.steer=window.__st;});await p.waitForTimeout(60);}
    await shot('ck_'+t+'_'+st);}
};
