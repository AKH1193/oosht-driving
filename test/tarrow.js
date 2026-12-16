module.exports=async(p,E,shot)=>{
  await E(()=>{const o=window.__oosht;o.settings.steer='arrows';});await p.waitForTimeout(600);
  const info=await E(()=>{const b=document.querySelector('#arrowPad .r').getBoundingClientRect();const g=document.querySelector('#btnGas').getBoundingClientRect();
    const st=getComputedStyle(document.querySelector('#arrowPad'));return {r:[b.left+b.width/2,b.top+b.height/2],g:[g.left+g.width/2,g.top+g.height/2],disp:st.display,top:(document.elementFromPoint(b.left+b.width/2,b.top+b.height/2)||{}).className,h0:window.__oosht.P.h};});
  console.log(JSON.stringify(info));
  /* hold gas with one pointer, right arrow with the mouse */
  await E(([x,y])=>{const e=document.elementFromPoint(x,y);e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:7,clientX:x,clientY:y,isPrimary:false}));},info.g);
  await p.mouse.move(info.r[0],info.r[1]);await p.mouse.down();await p.waitForTimeout(2500);
  const r=await E(()=>({h:window.__oosht.P.h,s:window.__oosht.P.s,R:window.__oosht.input.R,gas:window.__oosht.input.gas,steer:window.__oosht.P.steer}));await shot('arrows');await p.mouse.up();
  console.log(JSON.stringify(r));};
