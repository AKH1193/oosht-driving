module.exports=async(p,E,shot)=>{
  await E(()=>document.querySelector('#pauseBtn').click());await p.waitForTimeout(200);
  await E(()=>document.querySelector('#changeBtn').click());await p.waitForTimeout(800);
  await E(()=>document.querySelectorAll('#vtabs button')[2].click());await p.waitForTimeout(500);
  console.log(await E(()=>[...document.querySelectorAll('#vlist .veh b')].map(b=>b.textContent).join('|')+' state '+window.__oosht.state+' sr '+document.querySelector('#showroom').hidden));
  await E(()=>document.querySelectorAll('#vlist .veh')[0].click());await p.waitForTimeout(400);
  console.log(await E(()=>window.__oosht.state+' sr '+document.querySelector('#showroom').hidden+' title '+document.querySelector('#title').hidden));
  await E(()=>document.querySelector('#driveBtn').click());await p.waitForTimeout(1500);
  console.log(await E(()=>window.__oosht.state+' type '+window.__oosht.P.type));await shot('chg3');
};
