module.exports=async(p,E,shot)=>{await E(()=>{const o=window.__oosht;o.exitVehicle();for(let i=0;i<20;i++)o.update(.05);});await p.waitForTimeout(800);await shot('view');};
