module.exports=async(p,E,shot)=>{
  await E(()=>{const o=window.__oosht;const q=o.W.pois.filter(q=>/hospital|clinic/.test(q.sub))[3];o.P.x=q.x+20;o.P.y=q.y+20;o.hospital('crash');});await p.waitForTimeout(300);
  await E(()=>document.querySelector('#hsBtn').click());
  for(let k=0;k<40;k++){const r=await E(()=>{const o=window.__oosht;return [o.DIS.t.toFixed(2),o.P.x.toFixed(1),o.P.y.toFixed(1),o.P.h.toFixed(2),o.CAM.eye.map(v=>v.toFixed(1)).join(','),o.CAM.tgt.map(v=>v.toFixed(1)).join(','),o.CAM.mode].join(' | ');});console.log(r);if(r.startsWith('-1'))break;await p.waitForTimeout(150);}
};
