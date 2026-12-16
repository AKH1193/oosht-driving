module.exports=async(p,E,shot)=>{
  for(const t of['rocket','auto','hatch','bus']){for(const m of['hood','cockpit','far']){
    const r=await E(([t,m])=>{const o=window.__oosht,P=o.P;P.type=t;P.skin=null;o.CAM.mode=m;for(let i=0;i<6;i++)o.update(.05);return {eye:o.CAM.eye.map(v=>+(+v).toFixed(1)),fov:o.CAM.fov};},[t,m]);
    await p.waitForTimeout(300);await shot('c_'+t+'_'+m);console.log(t,m,JSON.stringify(r));}}};
