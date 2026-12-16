module.exports=async(p,E,shot)=>{
  const res=[];
  const walk=async(label)=>{const jz=await E(()=>{const r=document.querySelector('#joyZone').getBoundingClientRect();const j=document.querySelector('#joy').getBoundingClientRect();return {x:j.left+j.width/2,y:j.top+j.height/2,zr:[r.left,r.top,r.width,r.height]};});
    const s0=await E(()=>{const o=window.__oosht;return [o.P.x,o.P.y];});
    await p.mouse.move(jz.x,jz.y);await p.mouse.down();await p.mouse.move(jz.x,jz.y-60,{steps:4});await p.waitForTimeout(1500);
    const mid=await E(()=>({jx:window.__oosht.input.jx,jy:window.__oosht.input.jy}));
    await p.mouse.up();
    const s1=await E(()=>{const o=window.__oosht;return [o.P.x,o.P.y];});
    const d=Math.hypot(s1[0]-s0[0],s1[1]-s0[1]);
    const el=await E(([x,y])=>{const e=document.elementFromPoint(x,y);return e?(e.id||e.className||e.tagName):'none';},[jz.x,jz.y]);
    res.push({label,d:+d.toFixed(2),inp:mid,top:el});};
  /* 1: drive, stop, exit with the button */
  await E(()=>{const o=window.__oosht;o.input.gas=1;for(let i=0;i<40;i++)o.update(.05);o.input.gas=0;o.input.brake=1;for(let i=0;i<60;i++)o.update(.05);o.input.brake=0;});
  await E(()=>{const b=document.querySelector('#btnExit');b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));b.dispatchEvent(new PointerEvent('pointerup',{bubbles:true}));b.click();});
  await p.waitForTimeout(400);const st=await E(()=>({foot:window.__oosht.state, f:document.querySelector('#hud').className}));res.push(st);
  await walk('after exit');await shot('exit1');
  console.log(JSON.stringify(res));};
