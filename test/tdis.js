module.exports=async(p,E,shot)=>{
  const hosp=await E(()=>{const o=window.__oosht;return (o.W.pois||[]).filter(q=>/hospital|clinic/.test(q.sub)).length+' hosp, clothes '+(o.W.pois||[]).filter(q=>/clothes/.test(q.sub)).length;});console.log(hosp);
  await E(()=>{const o=window.__oosht;o.P.x+=0;o.hospital('crash');});await p.waitForTimeout(400);await shot('dis0');
  await E(()=>document.querySelector('#hsBtn').click());
  for(const t of [300,1200,2200,3200]){await p.waitForTimeout(t===300?300:1000);await shot('dis_'+t);}
  await p.waitForTimeout(1200);await shot('dis_end');
  console.log(await E(()=>{const o=window.__oosht;return JSON.stringify({st:o.state,DIS:o.DIS.t,gown:o.PLOOK.shirt,modal:document.querySelector('#misScr')&&!document.querySelector('#misScr').hidden,title:document.querySelector('#msTitle').textContent,text:document.querySelector('#msText').innerText,btns:[...document.querySelectorAll('#msList button')].map(b=>b.textContent)});}));
  await E(()=>document.querySelector('#msList button').click());await p.waitForTimeout(600);
  console.log(await E(()=>{const o=window.__oosht;return JSON.stringify({st:o.state,pin:document.querySelector('#wpChip').textContent});}));
  const n=await E(()=>{const o=window.__oosht,q=o.nearestClothes(o.P.x,o.P.y);if(!q)return null;o.P.x=q.q.x;o.P.y=q.q.y+6;return q.q.name;});
  await p.waitForTimeout(800);console.log('near shop',n,await E(()=>{const L=window.__oosht.LIFE;return L.ctx?L.ctx.label:'none';}));
  await shot('dis_shop');
};
