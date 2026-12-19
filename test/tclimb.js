module.exports=async(p,E,shot)=>{await p.waitForTimeout(3000);
  const errs=[];p.on('pageerror',e=>errs.push(e.message));
  console.log(await E(()=>{const O=window.__oosht,P=O.P;O.goFootZ(null,true);
    /* stand 0.6 m from a mid-rise wall, facing it */
    const bs=O.W.bld.filter(b=>!b.hide&&b.h>9&&b.h<20).sort((a,b)=>Math.hypot(a.cx-P.x,a.cy-P.y)-Math.hypot(b.cx-P.x,b.cy-P.y));
    for(const b of bs.slice(0,20)){for(let k=0;k<16;k++){const a=k/16*Math.PI*2;let r=1;while(r<80&&O.inBuilding?O.inBuilding(b.cx+Math.cos(a)*r,b.cy+Math.sin(a)*r)===b:false)r+=.3;
      const x=b.cx+Math.cos(a)*(r+.6),y=b.cy+Math.sin(a)*(r+.6);if(O.inBuilding(x,y))continue;P.x=x;P.y=y;P.h=Math.atan2(-Math.cos(a),Math.sin(a));window.__bld=b;
      const c=O.findContextV();if(c&&/Climb the building/.test(c.label)){c.it.fn();return 'climbing '+c.label+' h='+b.h.toFixed(1);}}}
    return 'no wall';}));
  for(let i=0;i<6;i++){await p.waitForTimeout(1200);console.log(await E(()=>{const O=window.__oosht,P=O.P;return `climb=${O.CLIMB.on} roof=${O.BR.on} fall=${O.FALL.on} elev=${(P.elev||0).toFixed(1)} hp=${O.LIFE.hp.toFixed(0)}`;}));}
  await shot('tclimb_wall');await p.waitForTimeout(2500);await shot('tclimb_roof');
  /* walk off the roof edge */
  console.log(await E(()=>{const O=window.__oosht;O.input.jy=1;O.input.jx=0;return 'walking';}));
  for(let i=0;i<14;i++){await p.waitForTimeout(600);console.log(await E(()=>{const O=window.__oosht,P=O.P;return `roof=${O.BR.on} fall=${O.FALL.on} elev=${(P.elev||0).toFixed(1)} hp=${O.LIFE.hp.toFixed(0)} state=${O.state}`;}));}
  await E(()=>{window.__oosht.input.jy=0;});await shot('tclimb_land');
  console.log('errors',JSON.stringify(errs.slice(0,4)));
};
