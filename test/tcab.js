module.exports=async(p,E,shot)=>{
  for(const k of['bus','lorry','truck','hatch']){
    await E(k=>{const O=window.__oosht,P=O.P;P.type=k;const m=O.playerModelX(k);O.CAM.mode='cockpit';O.settings&&(O.settings.cam='cockpit');P.len=m.len;P.wid=m.wid;P.s=0;},k);
    await p.waitForTimeout(1800);await shot('cab_'+k);}
};
