module.exports=async(p,E,shot)=>{
  await p.waitForTimeout(2500);
  const r=await E(()=>{const o=window.__oosht;const pk=o.PED_LOOKS;const ps=(o.getPeds?o.getPeds():[]);const arch={};for(const q of ps){const a=pk[q.v]&&pk[q.v].arch||'other';arch[a]=(arch[a]||0)+1;}return JSON.stringify(arch)+' lines '+o.LINES2.hijack[0][1];});
  console.log(r);
  await E(()=>{document.querySelector('#pauseBtn').click();});await p.waitForTimeout(200);await E(()=>document.querySelector('#setBtn2').click());await p.waitForTimeout(500);
  await shot('vset');
  console.log(await E(()=>[...document.querySelectorAll('#setOpts .opt span')].slice(0,3).map(s=>s.textContent).join(' / ')));
};
