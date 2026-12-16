module.exports=async(p,E,shot)=>{
  for(const [t,g] of [['noon','ultra'],['evening','ultra'],['night','ultra'],['noon','fast']]){
    await E(([t,g])=>{const o=window.__oosht;o.settings.gfx=g;o.setTod&&o.setTod(t);o.input.gas=1;for(let i=0;i<10;i++)o.update(.05);o.input.gas=0;},[t,g]);
    await p.waitForTimeout(1200);const r=await E(()=>({post:window.__oosht.POST.active,fail:window.__oosht.POST.fail,w:window.__oosht.POST.w}));console.log(t,g,JSON.stringify(r));await shot('g_'+t+'_'+g);}
};
