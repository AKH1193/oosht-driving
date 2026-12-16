module.exports=async(p,E,shot)=>{const clean=s=>s;
  await E(()=>{window.__oosht.settings.steer='arrows';});await p.waitForTimeout(700);
  const info=await E(()=>{const b=document.querySelector('#arrowPad .r').getBoundingClientRect();const g=document.querySelector('#btnGas').getBoundingClientRect();return {r:[b.left+b.width/2,b.top+b.height/2],g:[g.left+g.width/2,g.top+g.height/2],h0:window.__oosht.P.h,top:document.elementFromPoint(b.left+b.width/2,b.top+b.height/2).className};});
  await E(([x,y])=>{const e=document.elementFromPoint(x,y);e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:7,clientX:x,clientY:y}));},info.g);
  await p.mouse.move(info.r[0],info.r[1]);await p.mouse.down();await p.waitForTimeout(2500);
  const a=await E(()=>({dh:window.__oosht.P.h,R:window.__oosht.input.R,s:window.__oosht.P.s}));await shot('ctl_arrows');await p.mouse.up();
  console.log('arrows',JSON.stringify(info.top),info.h0.toFixed(2),JSON.stringify(a));
  /* tilt: feed the native gravity hook */
  const t=await E(()=>{const o=window.__oosht;o.settings.steer='tilt';window.__tiltG(0,0,9.81,1);o.calibrateTilt&&0;const zero=o.TILT.v;window.__tiltG(0,4,9,1);const right=o.TILT.v;window.__tiltG(0,-4,9,1);const left=o.TILT.v;
    window.__tiltG(0,4,9,1);const h0=o.P.h;o.input.gas=1;for(let i=0;i<40;i++)o.update(.05);o.input.gas=0;return {zero,right,left,dh:+(o.P.h-h0).toFixed(2),steer:o.P.steer};});
  console.log('tilt',JSON.stringify(t));await p.waitForTimeout(500);await shot('ctl_tilt');
  /* settings: open, tap outside */
  const s=await E(()=>{document.querySelector('#setBtn2')?0:0;const o=window.__oosht;const st=document.querySelector('#settings');st.hidden=false;st.dispatchEvent(new MouseEvent('click',{bubbles:true}));const a=st.hidden;st.hidden=false;document.querySelector('#setSave').click();return {outside:a,save:st.hidden};});
  console.log('settings',JSON.stringify(s));
  await E(()=>{const st=document.querySelector('#settings');st.hidden=false;});await p.waitForTimeout(300);await shot('ctl_settings');};
