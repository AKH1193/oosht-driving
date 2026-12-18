module.exports=async(p,E,shot)=>{
  await E(()=>{const O=window.__oosht,P=O.P;P.type='hatch';P.s=0;O.input.gas=0;});await p.waitForTimeout(500);
  await E(()=>{const O=window.__oosht;O.input.clutch=1;O.manShift(1);});await p.waitForTimeout(300);
  await E(()=>{const O=window.__oosht;O.input.clutch=0;window.__L=[];const f=()=>{const M=O.MAN;window.__L.push([M.gear,M.eng.toFixed(2),Math.round(M.rpm),M.stalled,M.warnT.toFixed(2),M.active,O.state]);if(window.__L.length<40)requestAnimationFrame(f);};f();});
  await p.waitForTimeout(2500);console.log(JSON.stringify(await E(()=>window.__L.filter((_,i)=>i%3==0))));};
