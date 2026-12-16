module.exports=async(p,E,shot)=>{
  const lum=async n=>{await p.waitForTimeout(500);await shot(n);const r=await E(()=>{const o=window.__oosht;return {e:o.CAM.eye.map(v=>+v.toFixed(1)),t:o.P.type,x:+o.P.x.toFixed(1),skin:!!o.P.skin,len:o.P.len};});return r;};
  await E(()=>{const o=window.__oosht;o.settings.gfx='ultra';});
  console.log('start',JSON.stringify(await lum('b0')));
  /* own -> foot -> parked bike */
  const r1=await E(()=>{const o=window.__oosht,P=o.P,W=o.W;o.exitVehicle();let best=null,bd=1e9;for(const v of W.parkedV||[]){const d=Math.hypot(v.x-P.x,v.y-P.y);if(d<bd){bd=d;best=v;}}
    if(!best)return 'no parked';P.x=best.x+1.5;P.y=best.y;o.cityUse({k:'park',v:best});for(let i=0;i<5;i++)o.update(.05);return {two:best.t.two,k:best.t.k,d:bd};});
  console.log('park',JSON.stringify(r1),JSON.stringify(await lum('b1')));
  /* jack traffic */
  const r2=await E(()=>{const o=window.__oosht,P=o.P;o.exitVehicle();const a=o.getAgents()[0];if(!a)return 'none';P.x=a.x+2;P.y=a.y;o.enterVehicle({k:'jack',a,silent:true});for(let i=0;i<5;i++)o.update(.05);return a.t.k;});
  console.log('jack',JSON.stringify(r2),JSON.stringify(await lum('b2')));
};
