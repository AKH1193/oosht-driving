module.exports=async(p,E,shot)=>{
  await E(()=>{const O=window.__oosht;O.setTod('night');O.STORM.chk=1e9;O.STORM.on=false;});await p.waitForTimeout(3000);await shot('look_c_night');
  await E(()=>{const O=window.__oosht;O.setTod('dawn');});await p.waitForTimeout(2500);await shot('look_c_dawn');
};
