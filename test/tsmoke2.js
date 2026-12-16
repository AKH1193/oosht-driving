module.exports=async(p,E,shot)=>{
  await E(()=>{const O=window.__oosht;O.input.gas=1;});await p.waitForTimeout(8000);
  await shot('sm_drive');
  console.log(JSON.stringify(await E(()=>{const O=window.__oosht;O.input.gas=0;return {s:O.P.s.toFixed(1),peds:O.peds().length,cars:O.agentsL().length,state:O.state};})));
  await E(()=>window.__oosht.goFoot());await E(()=>{window.__oosht.input.jy=1;});await p.waitForTimeout(6000);await shot('sm_foot');
  console.log(JSON.stringify(await E(()=>{const O=window.__oosht;O.input.jy=0;return {foot:O.FOOT.on,inB:!!O.inBuilding(O.P.x,O.P.y)};})));
};
