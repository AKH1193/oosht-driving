module.exports=async(p,E,shot)=>{await E(()=>{const o=window.__oosht,P=o.P;o.setTod('evening');o.settings.gfx='ultra';P.type='veloce';P.skin=null;document.querySelector('#hud').style.opacity=0;for(let i=0;i<5;i++)o.update(.05);
 const fx=Math.sin(P.h),fy=-Math.cos(P.h),rx=Math.cos(P.h),ry=Math.sin(P.h);o.DBGCAM&&0;});await p.waitForTimeout(800);await shot('car_gloss');};
