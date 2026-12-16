module.exports=async(p,E,shot)=>{
  await p.waitForTimeout(3000);
  console.log(await E(()=>{const o=window.__oosht;return JSON.stringify({vice:o.VICE.on,areas:o.AREAS.map(a=>a.label).join(','),tt:o.TT.find(t=>t.k==='auto').w,looks:o.PED_LOOKS.length,
    agents:o.getAgents?o.getAgents().length:'?',hud:document.querySelector('#hud')?document.querySelector('#hud').innerText.slice(0,160).replace(/\n/g,' | '):'',areaBtns:[...document.querySelectorAll('#areas button.area')].map(b=>b.querySelector('b').textContent).join(',')});}));
  await E(()=>window.__oosht.say&&0);
  await shot('vice1');
};
