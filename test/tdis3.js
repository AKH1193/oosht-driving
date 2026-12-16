module.exports=async(p,E,shot)=>{
  await E(()=>{const o=window.__oosht;const q=o.W.pois.filter(q=>/hospital|clinic/.test(q.sub))[3];o.P.x=q.x+20;o.P.y=q.y+20;o.hospital('crash');});await p.waitForTimeout(300);
  await E(()=>document.querySelector('#hsBtn').click());
  const want=[1.1,2.0,2.8];let w=0;
  for(let k=0;k<300&&w<3;k++){const t=await E(()=>window.__oosht.DIS.t);if(t>=want[w]){await E(()=>{document.querySelector('#disFade').style.visibility='hidden';});await shot('d3_'+w);await E(()=>{document.querySelector('#disFade').style.visibility='';});w++;}await p.waitForTimeout(40);}
};
