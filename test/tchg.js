module.exports=async(p,E,shot)=>{
  for(const [tab,idx] of [[1,0],[0,2],[2,0],[1,3]]){
  await E(()=>document.querySelector('#pauseBtn').click());await p.waitForTimeout(200);
  await E(()=>document.querySelector('#changeBtn').click());await p.waitForTimeout(800);
  await E((tab)=>document.querySelectorAll('#vtabs button')[tab].click(),tab);await p.waitForTimeout(500);
  await E((idx)=>{const v=document.querySelectorAll('#vlist .veh');v[Math.min(idx,v.length-1)].click();},idx);await p.waitForTimeout(400);
  await E(()=>document.querySelector('#driveBtn').click());
  await p.waitForTimeout(1800);await shot('chg_'+tab+idx);
  const s=await E(()=>{const o=window.__oosht;return {st:o.state,type:o.P.type,eye:[...o.CAM.eye].map(v=>+v.toFixed(1))};});
  console.log(tab,idx,JSON.stringify(s),await E(()=>[...document.querySelectorAll('.screen:not([hidden]),section:not([hidden])')].map(e=>e.id).join(',')));}};
