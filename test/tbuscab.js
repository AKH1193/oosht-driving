module.exports=async(p,E,shot)=>{await p.waitForTimeout(2500);
  console.log(await E(()=>{const O=window.__oosht,P=O.P;P.type='bus';P.skin={model:O.trafficModel({k:'bus'},[.8,.2,.2]),k:'bus'};O.CAM.mode='cockpit';P.s=0;return 'ok '+!!P.skin.model.eye;}));
  await p.waitForTimeout(1500);await shot('tbuscab');};
