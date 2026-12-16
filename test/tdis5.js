module.exports=async(p,E,shot)=>{
  await E(()=>{const o=window.__oosht;const q=o.W.pois.filter(q=>/hospital/.test(q.sub))[0];o.P.x=q.x;o.P.y=q.y;o.hospital('crash');});await p.waitForTimeout(300);
  await E(()=>document.querySelector('#hsBtn').click());
  for(let k=0;k<200;k++){if(await E(()=>window.__oosht.DIS.t<0))break;await p.waitForTimeout(100);}
  await p.waitForTimeout(300);await E(()=>document.querySelector('#msList button').click());
  const info=await E(()=>{const o=window.__oosht,n=o.nearestClothes(o.P.x,o.P.y);const s=o.W.segs?null:null;o.P.x=n.q.x;o.P.y=n.q.y;return n.q.name+' wallet '+o.profile.wallet;}).catch(e=>'ERR '+e.message);
  console.log(info);
  await p.waitForTimeout(700);
  console.log(await E(()=>{const L=window.__oosht.LIFE;return L.ctx?L.ctx.label:'none';}));
  await E(()=>{const L=window.__oosht.LIFE;L.ctx.it.fn();});await p.waitForTimeout(500);
  console.log(await E(()=>{const o=window.__oosht;return JSON.stringify({gown:o.profile.gown,wallet:o.profile.wallet,shirt:o.PLOOK.shirt,ward:!document.querySelector('#wardScr').hidden,pin:o.WP?o.WP.on:'?'});}));
  await shot('d5_ward');
};
