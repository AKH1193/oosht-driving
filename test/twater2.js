module.exports=async(p,E,shot)=>{await p.waitForTimeout(3000);
  const errs=[];p.on('pageerror',e=>errs.push(e.message));
  console.log(await E(()=>{const O=window.__oosht,P=O.P;let best=null;for(const a of O.W.areas.filter(a=>a.kind==='water')){const p=a.pts;let cx=0,cy=0;for(let i=0;i<p.length;i+=2){cx+=p[i];cy+=p[i+1];}cx/=p.length/2;cy/=p.length/2;const d=Math.hypot(cx-P.x,cy-P.y);if(!best||d<best.d)best={d,cx,cy};}
    for(let r=0;r<200;r+=2){if(!O.wet(best.cx+r,best.cy)){P.x=best.cx+r+70;P.y=best.cy;break;}}O.goFootZ(null,true);for(let i=0;i<14;i++){O.BOAT.spawnT=0;O.boatsTick(1);}return 'boats '+O.BOATS.map(b=>b.kind+'@'+Math.hypot(b.x-O.P.x,b.y-O.P.y).toFixed(0)).join(',');}));
  console.log(await E(()=>{const O=window.__oosht,P=O.P;const b=O.BOATS.find(b=>b.kind!=='speedboat')||O.BOATS[0];if(!b)return 'none';O.goFootZ(null,true);P.x=b.x+Math.cos(b.h)*(b.T.wid/2+1.5);P.y=b.y+Math.sin(b.h)*(b.T.wid/2+1.5);const c=O.findContext();window.__b=b;return (c&&c.label)+' kind='+b.kind;}));
  console.log(await E(()=>{const O=window.__oosht;const c=O.findContext();if(c&&c.it)c.it.fn();O.input.jy=1;O.input.jx=.3;return 'boat on='+O.BOAT.on+' cam='+O.CAM.mode;}));
  await p.waitForTimeout(3000);await shot('twater_boat');
  console.log(await E(()=>{const O=window.__oosht,b=O.BOAT.b;return b?`s=${b.s.toFixed(1)} wet=${O.wet(b.x,b.y)} moved=${Math.hypot(b.x-O.P.x,b.y-O.P.y).toFixed(1)}`:'no boat';}));
  await E(()=>{const O=window.__oosht;O.input.jy=0;O.input.jx=0;O.CAM.mode='cockpit';});await p.waitForTimeout(1000);await shot('twater_boatck');
  console.log(await E(()=>{const O=window.__oosht;O.CAM.mode='chase';const c=O.findContext();const l=c&&c.label;if(c&&c.it)c.it.fn();return l+' -> boat='+O.BOAT.on+' foot='+O.FOOT.on+' wetTony='+O.wet(O.P.x,O.P.y)+' cam='+O.CAM.mode;}));
  await p.waitForTimeout(1200);await shot('twater_off');
  console.log('errors',JSON.stringify(errs.slice(0,4)));
};
