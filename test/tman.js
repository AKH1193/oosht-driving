module.exports=async(p,E,shot)=>{
  const W=ms=>p.waitForTimeout(ms);const st=()=>E(()=>{const O=window.__oosht,M=O.MAN;return {g:M.gear,eng:+M.eng.toFixed(2),rpm:Math.round(M.rpm),st:M.stalled,kmh:+(O.P.s*3.6).toFixed(1),act:M.active};});
  await E(()=>{const O=window.__oosht,P=O.P;P.type='hatch';P.s=0;O.input.gas=0;});await W(600);
  console.log('START',JSON.stringify(await st()));
  await E(()=>{window.__oosht.input.gas=1;});await W(1200);console.log('N+GAS',JSON.stringify(await st()));
  await E(()=>{const O=window.__oosht;O.input.gas=0;O.input.clutch=1;O.manShift(1);});await W(300);
  await E(()=>{const O=window.__oosht;O.input.clutch=0;});await W(1500);console.log('1st no gas',JSON.stringify(await st()));
  await E(()=>{const O=window.__oosht;O.input.clutch=1;});await W(200);await E(()=>window.__oosht.manStart());await W(300);console.log('restart',JSON.stringify(await st()));
  await E(()=>{const O=window.__oosht;O.input.gas=1;O.input.clutch=0;});await W(5000);console.log('1st with gas',JSON.stringify(await st()));
  await E(()=>{const O=window.__oosht;O.manShift(1);});await W(200);console.log('shift no clutch',JSON.stringify(await st()));
  await E(()=>{const O=window.__oosht;O.input.clutch=1;O.manShift(1);});await W(150);await E(()=>{window.__oosht.input.clutch=0;});await W(4000);console.log('2nd',JSON.stringify(await st()));
  await shot('man_drive');
  await E(()=>{const O=window.__oosht;O.input.clutch=1;O.manShift(1);O.manShift(1);O.manShift(1);});await W(150);await E(()=>{const O=window.__oosht;O.input.clutch=0;O.input.gas=0;O.input.brake=1;});await W(4000);console.log('5th braking',JSON.stringify(await st()));
  await E(()=>{const O=window.__oosht;O.input.brake=0;});
};
