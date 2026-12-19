module.exports=async(p,E,shot)=>{await p.waitForTimeout(5000);
  const errs=[];p.on('pageerror',e=>errs.push(e.message));
  console.log('bins',JSON.stringify(await E(()=>{const O=window.__oosht;const b=O.W.props.filter(q=>q.kind==='wbin'||q.kind==='wbinB');return {bins:b.length,kinds:[...new Set(O.W.props.map(q=>q.kind))]};})));
  /* drive straight into a bin */
  const r1=await E(()=>{const O=window.__oosht,P=O.P;let b=O.W.props.find(q=>q.kind==='wbin')||O.W.props[0];if(!b)return 'none';
    P.x=b.x-Math.sin(P.h)*5;P.y=b.y+Math.cos(P.h)*5;P.s=14;P.vx=Math.sin(P.h)*14;P.vy=-Math.cos(P.h)*14;O.LIFE.nearT=0;window.__bin=b;return {kind:b.kind,x:b.x.toFixed(1)};});
  console.log('aim',JSON.stringify(r1));
  await p.waitForTimeout(250);
  const r2=await E(()=>{const b=window.__bin;return b?{moving:b.moving,z:+(b.z||0).toFixed(2),vz:+(b.vz||0).toFixed(2)}:null;});
  console.log('afterHit',JSON.stringify(r2));
  await shot('tw2_bin');
  /* run a pedestrian over */
  const r3=await E(()=>{const O=window.__oosht,P=O.P;const pd=O.getPeds().find(q=>!q.dead&&q.state!=='down');if(!pd)return 'noped';P.s=18;P.vx=Math.sin(P.h)*18;P.vy=-Math.cos(P.h)*18;pd.x=P.x+Math.sin(P.h)*1.5;pd.y=P.y-Math.cos(P.h)*1.5;
    const x0=pd.x,y0=pd.y;O.hitPedY(pd);window.__pd=pd;window.__p0=[x0,y0];return {fly:!!pd.fly,vz:pd.fly&&pd.fly.vz.toFixed(1)};});
  console.log('pedHit',JSON.stringify(r3));
  await p.waitForTimeout(400);await shot('tw2_fly');
  await p.waitForTimeout(3500);
  console.log('landed',JSON.stringify(await E(()=>{const pd=window.__pd;return pd?{fly:!!pd.fly,dist:Math.hypot(pd.x-window.__p0[0],pd.y-window.__p0[1]).toFixed(1),dead:pd.dead,state:pd.state}:null;})));
  /* voices: no subtitles, Tony answers */
  console.log('say',JSON.stringify(await E(()=>{const O=window.__oosht;const spoken=[];window.speechSynthesis.speak=u=>spoken.push(u.lang+':'+u.text);
    O.VOX.last=0;O.sayX('argue','man',true);O.VOX.last=0;O.sayX('vendor','vendor',true);O.VOX.last=0;O.sayX('honk','man',true);
    const langs=new Set();for(const p of O.getPeds())langs.add(O.pedLang(p)+'/'+O.pedEth(p));return {spoken,langs:[...langs].slice(0,12)};})));
  await p.waitForTimeout(4500);
  console.log('tony',JSON.stringify(await E(()=>({x:1}))));
  /* kick a bin on foot */
  console.log('kick',JSON.stringify(await E(()=>{const O=window.__oosht,P=O.P;O.goFoot();const b=O.W.props.find(q=>!q.moving&&q!==window.__bin);if(!b)return 'none';P.x=b.x-Math.sin(P.h)*.9;P.y=b.y+Math.cos(P.h)*.9;O.LIFE.near=[b];O.LIFE.cur='fist';O.LIFE.atkT=0;O.doAttackY();window.__kb=b;return b.kind;})));
  await p.waitForTimeout(300);console.log('kicked',JSON.stringify(await E(()=>({moving:window.__kb&&window.__kb.moving}))));
  /* the map */
  await E(()=>{const O=window.__oosht;O.openMap();});await p.waitForTimeout(800);await shot('tw2_map');
  console.log('airports',JSON.stringify(await E(()=>window.__oosht.airportList().length)));
  await E(()=>{document.getElementById('mapStatic').click();});await p.waitForTimeout(600);await shot('tw2_map2');
  await E(()=>window.__oosht.closeMap());
  console.log('errors',JSON.stringify(errs.slice(0,5)));
};
