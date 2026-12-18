module.exports=async(p,E,shot)=>{
  const r=await E(()=>{const O=window.__oosht;const bad=O.PED_LOOKS.filter(l=>l.saree||l.kurta||l.dhoti||l.lungi||l.salwar||l.bindi).length;
    return {bad,veh:O.P.type,txt:O.vbTextX('Pay your challan of ₹500 at the chai stall near the temple, saar'),cats:document.querySelectorAll('#vtabs button').length};});
  console.log('AM',JSON.stringify(r));
  await E(()=>{const O=window.__oosht,P=O.P;O.goFoot();const v=O.getPeds().find(p=>p.kind==='vendor');if(v){P.x=v.x+1.5;P.y=v.y;P.h=Math.atan2(-(v.x-P.x)*-1,0);window.__v=v;}O.setTod('noon');});
  await p.waitForTimeout(2000);
  console.log('CTX',JSON.stringify(await E(()=>{const c=window.__oosht.findContextX();return c&&c.label;})));
  await shot('am_vendor');
};
