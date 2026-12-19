module.exports=async(p,E,shot)=>{
  await E(()=>{const O=window.__oosht,P=O.P;O.settings.gearbox='auto';const pd=O.getPeds().find(p=>p.state==='walk');window.__p=pd;pd.state='static';pd.kind='stand';P.x=pd.x;P.y=pd.y+6;P.h=0;P.s=14;O.input.gas=1;
    window.__L=[];const f=()=>{window.__L.push([pd.state,pd.x.toFixed(1),pd.y.toFixed(1),pd.dead,O.getPeds().includes(pd)]);if(window.__L.length<60)requestAnimationFrame(f);};f();});
  await p.waitForTimeout(700);await E(()=>{window.__oosht.input.gas=0;window.__oosht.input.brake=1;});await p.waitForTimeout(2500);
  console.log(JSON.stringify(await E(()=>window.__L.filter((_,i)=>i%4==0))));await shot('pedhit');};
