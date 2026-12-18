module.exports=async(p,E,shot)=>{await p.waitForTimeout(5000);
  console.log(JSON.stringify(await E(()=>{const O=window.__oosht;let bad=0,tot=0;for(const p of O.getPeds()){if(p.state!=='static')continue;tot++;const n=O.nearestSeg(p.cx??p.x,p.cy??p.y,30);if(n.seg&&n.edge<.4)bad++;}
    const props=O.W.props.filter(o=>{const n=O.nearestSeg(o.x,o.y,30);return n.seg&&n.edge<.3;}).length;return {statics:tot,onRoad:bad,propsOnRoad:props};})));
  // walk into a pedestrian
  const r=await E(()=>{const O=window.__oosht,P=O.P;O.goFoot();const pd=O.getPeds().find(p=>p.state==='static'&&p.kind==='sit')||O.getPeds()[0];P.x=pd.x;P.y=pd.y+.2;return 1;});
  await p.waitForTimeout(600);console.log(JSON.stringify(await E(()=>{const O=window.__oosht,P=O.P;let md=9;for(const p of O.getPeds())md=Math.min(md,Math.hypot(p.x-P.x,p.y-P.y));return {nearestPed:md.toFixed(2)};})));
};
