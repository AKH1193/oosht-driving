module.exports=async(p,E,shot)=>{
  const vis=()=>E(()=>window.__oosht.state+':'+[...document.querySelectorAll('section:not([hidden]),.screen:not([hidden])')].map(e=>e.id).join(','));
  for(const [tab,idx] of [[1,0],[0,2],[2,0]]){
  await E(()=>document.querySelector('#pauseBtn').click());await p.waitForTimeout(200);console.log('A',await vis());
  await E(()=>document.querySelector('#changeBtn').click());await p.waitForTimeout(800);console.log('B',await vis());
  await E((tab)=>document.querySelectorAll('#vtabs button')[tab].click(),tab);await p.waitForTimeout(500);
  await E((idx)=>{const v=document.querySelectorAll('#vlist .veh');v[Math.min(idx,v.length-1)].click();},idx);await p.waitForTimeout(400);console.log('C',await vis());
  await E(()=>document.querySelector('#driveBtn').click());
  await p.waitForTimeout(1800);console.log('D',await vis());}};
