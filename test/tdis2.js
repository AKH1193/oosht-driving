module.exports=async(p,E,shot)=>{
  for(let i=0;i<3;i++){
  await E((i)=>{const o=window.__oosht;const hs=o.W.pois.filter(q=>/hospital|clinic/.test(q.sub));const q=hs[i*5%hs.length];o.P.x=q.x+20;o.P.y=q.y+20;o.hospital('crash');},i);await p.waitForTimeout(300);
  await E(()=>document.querySelector('#hsBtn').click());await p.waitForTimeout(500);
  await E(()=>{window.__dbg=[];});
  for(let k=0;k<200;k++){const r=await E(()=>window.__oosht.DIS.t);if(r<0)break;await p.waitForTimeout(100);if(k===14)await shot('d2_mid'+i);}
  await shot('d2_end'+i);
  console.log(i,await E(()=>{const o=window.__oosht,q=o.LIFE.hospAt;return JSON.stringify({hosp:q.name,dq:Math.hypot(q.x-o.P.x,q.y-o.P.y).toFixed(1),st:o.state,title:document.querySelector('#msTitle').textContent,text:document.querySelector('#msText').innerText,btns:[...document.querySelectorAll('#msList button')].map(b=>b.textContent)});}));
  await E((i)=>{const b=[...document.querySelectorAll("#msList button")];(i===0?b[0]:b[b.length-1]).click();},i);await p.waitForTimeout(400);}
  console.log(await E(()=>document.querySelector('#wpChip').textContent));
};
