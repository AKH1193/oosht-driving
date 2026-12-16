module.exports=async(p,E,shot)=>{
  await E(()=>document.querySelector('#pauseBtn').click());await p.waitForTimeout(200);
  await E(()=>document.querySelector('#changeBtn').click());await p.waitForTimeout(800);
  await E(()=>{document.querySelectorAll('#vtabs button')[0].click();});await p.waitForTimeout(300);
  await E(()=>{document.querySelectorAll('#vlist .veh')[2].click();});await p.waitForTimeout(300);
  const before=await E(()=>{const P=window.__oosht.P;const o={};for(const k in P){const v=P[k];if(typeof v==='number')o[k]=v;}return o;});
  await E(()=>document.querySelector('#driveBtn').click());await p.waitForTimeout(300);
  const after=await E(()=>{const o=window.__oosht,P=o.P;const bad={};for(const k in P){const v=P[k];if(typeof v==='number'&&!isFinite(v))bad[k]=v;if(v&&v.length===16&&[...v].some(x=>!isFinite(x)))bad[k]='mat';}
    const V=o.VEH?o.VEH[P.type]:null;return {bad,type:P.type,V:V&&Object.fromEntries(Object.entries(V).filter(([k,v])=>typeof v!=='object'))};});
  console.log(JSON.stringify(after));
};
