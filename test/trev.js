module.exports=async(p,E,shot)=>{const r=await E(()=>{const o=window.__oosht,P=o.P,I=o.input,out={};
  for(const st of['arrows','tilt','buttons']){o.settings.steer=st;P.s=0;I.gas=1;for(let i=0;i<30;i++)o.update(.05);I.gas=0;const f=P.s;I.brake=1;const tr=[];for(let i=0;i<60;i++){o.update(.05);if(i%10==9)tr.push(+(P.s*3.6).toFixed(1));}I.brake=0;
    /* steer while reversing with the right arrow */
    I.brake=1;I.R=1;const h=P.h;for(let i=0;i<20;i++)o.update(.05);I.R=0;I.brake=0;out[st]={fwd:+(f*3.6).toFixed(0),kmh:tr,turn:+(P.h-h).toFixed(2)};for(let i=0;i<40;i++)o.update(.05);}
  return out;});console.log(JSON.stringify(r));};
