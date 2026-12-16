module.exports=async(p,E,shot)=>{await E(()=>{window.__oosht.go?window.__oosht.go('where'):0;});
  await E(()=>{document.querySelectorAll('section,.screen').forEach(s=>{if(s.id==='where')s.hidden=false;else if(s.id!=='hud')s.hidden=true;});});await p.waitForTimeout(500);await shot('where');
  console.log(await E(()=>document.querySelector('#where')?document.querySelector('#where').innerText.slice(0,300).replace(/\n/g,' | '):'none'));};
