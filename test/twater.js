module.exports=async(p,E,shot)=>{await p.waitForTimeout(3000);
  const errs=[];p.on('pageerror',e=>errs.push(e.message));
  /* find a pond with a road next to it */
  console.log(await E(()=>{const O=window.__oosht,P=O.P;const ws=O.W.areas.filter(a=>a.kind==='water');let best=null;
    for(const a of ws){const p=a.pts;let cx=0,cy=0;for(let i=0;i<p.length;i+=2){cx+=p[i];cy+=p[i+1];}cx/=p.length/2;cy/=p.length/2;const d=Math.hypot(cx-P.x,cy-P.y);if(!best||d<best.d)best={d,cx,cy,a};}
    if(!best)return 'no water';window.__pond=best;
    /* drive the car toward the pond centre from 12 m out */
    let ang=0;for(let k=0;k<16;k++){const a=k/16*Math.PI*2;const x=best.cx+Math.cos(a)*30,y=best.cy+Math.sin(a)*30;if(!O.wet(x,y)){ang=a;break;}}
    let r=6;while(r<80&&O.wet(best.cx+Math.cos(ang)*r,best.cy+Math.sin(ang)*r))r+=2;
    P.x=best.cx+Math.cos(ang)*(r+6);P.y=best.cy+Math.sin(ang)*(r+6);P.h=Math.atan2(-Math.cos(ang),Math.sin(ang));
    const fx=Math.sin(P.h),fy=-Math.cos(P.h);P.s=12;P.vx=fx*12;P.vy=fy*12;O.input.gas=true;
    return 'pond '+best.d.toFixed(0)+' wetEdge r='+r+' wetCentre='+O.wet(best.cx,best.cy);}));
  for(let i=0;i<8;i++){await p.waitForTimeout(500);console.log(await E(()=>{const O=window.__oosht,P=O.P;return `foot=${O.FOOT.on} swim=${O.SWIM.on} wet=${O.wet(P.x,P.y)} s=${P.s.toFixed(1)} sinks=${O.SINKS.length} stam=${(O.FOOT.stam||0).toFixed(0)}`;}));}
  await E(()=>{window.__oosht.input.gas=false;});await shot('twater_swim');
  /* boats */
  console.log(await E(()=>{const O=window.__oosht;for(let i=0;i<12;i++){O.BOAT.spawnT=0;O.boatsTick(1);}return 'boats '+O.BOATS.map(b=>b.kind+'@'+Math.hypot(b.x-O.P.x,b.y-O.P.y).toFixed(0)).join(',');}));
  console.log(await E(()=>{const O=window.__oosht,P=O.P;const b=O.BOATS[0];if(!b)return 'none';if(!O.FOOT.on)O.goFootZ(null,true);O.SWIM.on=false;P.x=b.x+b.T.wid/2+1;P.y=b.y;const c=O.findContext();return c&&c.label;}));
  console.log(await E(()=>{const O=window.__oosht;const c=O.findContext();if(c&&c.it)c.it.fn();O.input.jy=1;return 'boat on='+O.BOAT.on;}));
  await p.waitForTimeout(2500);await shot('twater_boat');
  console.log(await E(()=>{const O=window.__oosht,b=O.BOAT.b;O.input.jy=0;return b?`s=${b.s.toFixed(1)} wet=${O.wet(b.x,b.y)}`:'no boat';}));
  console.log(await E(()=>{const O=window.__oosht;const c=O.findContext();const l=c&&c.label;if(c&&c.it)c.it.fn();return l+' -> boat='+O.BOAT.on+' foot='+O.FOOT.on+' swim='+O.SWIM.on+' cam='+O.CAM.mode;}));
  await p.waitForTimeout(500);console.log('errors',JSON.stringify(errs.slice(0,4)));
};
