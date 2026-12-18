module.exports=async(p,E,shot)=>{
  // overlap a pole/tree with the car's front corner, then try reverse and forward
  const r=await E(()=>{window.__oosht.settings.gearbox='auto';});const r0=1;await E(()=>{const O=window.__oosht,P=O.P;let t=null;for(const[,a]of O.W.tG)for(const o of a)if(o.col&&o.r<.3&&!o.pier){t=o;break;}window.__t=t;
    P.h=0;P.x=t.x+.1;P.y=t.y+P.len*.5+3;P.s=0;return {r:t.r,len:P.len,wid:P.wid};});
  console.log('SETUP',JSON.stringify(r));
  const pos=()=>E(()=>{const P=window.__oosht.P,t=window.__t;return {dy:(P.y-t.y).toFixed(2),dx:(P.x-t.x).toFixed(2),s:P.s.toFixed(2)};});
  await E(()=>{const O=window.__oosht;O.input.brake=0;O.input.gas=1;});await p.waitForTimeout(3500);console.log('FORWARD',JSON.stringify(await pos()));
  await E(()=>{const O=window.__oosht;O.input.gas=0;O.input.brake=1;});await p.waitForTimeout(800);await E(()=>{const O=window.__oosht;O.input.brake=0;});await p.waitForTimeout(300);
  await E(()=>{const O=window.__oosht;O.P.h+=0.5;});
  await E(()=>{const O=window.__oosht;O.input.gas=0;O.input.brake=1;});await p.waitForTimeout(2500);console.log('REVERSE2',JSON.stringify(await pos()));
  await E(()=>{window.__oosht.input.brake=0;});
};
