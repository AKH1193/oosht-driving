module.exports=async(p,E,shot)=>{await p.waitForTimeout(1500);await shot('hud_drive');await E(()=>window.__oosht.goFoot());await p.waitForTimeout(1200);await shot('hud_foot');};
