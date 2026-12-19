/* ================= GTA 69: real cabs for the city bus, the lorry and the truck. A big split or one-piece windscreen,
   a wide dashboard with switches and a hooded cluster, a large steering wheel laid almost flat, A-pillars, header,
   visor, roof lining, door cards and side glass frames; mirrors on arms and wipers outside ================= */
const HCAB={
  bus:  {W:2.55,yFloor:1.0,yDash:1.42,yWin:1.12,yRoof:2.98,dd:.62,tilt:-1.02,R:.25,split:true, eyeUp:0, kind:'bus'},
  lorry:{W:2.4, yFloor:1.2,yDash:1.62,yWin:1.52,yRoof:2.42,dd:.5, tilt:-.86,R:.23,split:false,eyeUp:-.12,kind:'lorry'},
  truck:{W:2.35,yFloor:1.0,yDash:1.6, yWin:1.56,yRoof:2.42,dd:.5, tilt:-.86,R:.23,split:false,eyeUp:-.08,kind:'truck'}};
function buildHeavyCab(k,m){
  const S=HCAB[k];if(!S||!m||!m.eye)return;
  const W=S.W,dw=W-.12;
  /* the glass: the bus front is the body front, cab-overs have the cab face; the driver sits a metre and more behind it */
  const zF=k==='bus'?-m.len/2+.06:(k==='lorry'?(-m.len/2+1.0)-.93:(-m.len/2+.9)-.88);
  const yR=S.yRoof,yW=S.yWin,yF=S.yFloor;
  const eye=[m.eye[0],Math.min(m.eye[1],yR-.45),zF+(k==='bus'?1.32:1.18)],dx=eye[0];
  /* what a seated driver actually sees: the dash top just under the wheel rim, the wheel in the lower third of the view */
  const zD=eye[2]-.72,yD=eye[1]-.36;
  const dash=[.17,.17,.18],dashTop=[.1,.1,.11],trim=[.42,.43,.46],panel=[.62,.62,.6],pillar=[.2,.2,.21],floor=[.12,.12,.12];
  const ck=new MB(),ex=new MB();
  /* floor */
  ck.box(0,yF-.02,(zF+eye[2]+1.4)/2,dw,.04,eye[2]+1.4-zF,floor);
  /* dashboard: body, top and the face toward the driver */
  ck.box(0,(yF+yD)/2,(zF+zD)/2,dw,yD-yF,zD-zF,dash);
  q4(ck,[-dw/2,yD-.03,zF+.02],[-dw/2,yD,zD],[dw/2,yD,zD],[dw/2,yD-.03,zF+.02],dashTop,[0,1,0]);
  ck.box(0,yD-.01,zD+.01,dw,.03,.03,trim);
  /* hooded cluster in front of the driver */
  ck.box(dx,yD+.05,zD-.05,.5,.16,.16,[.07,.07,.08]);ck.box(dx,yD+.135,zD-.02,.54,.02,.24,dashTop);
  /* switch banks and vents across the dash */
  const sx0=dx>0?-.35:.35;
  for(let i=0;i<10;i++){const x=sx0-.32+i*.07;ck.box(x,yD-.08,zD+.012,.045,.06,.02,[.08,.08,.09]);ck.box(x,yD-.07,zD+.024,.03,.02,.006,i%4===0?[.9,.3,.2]:i%4===1?[.3,.8,.35]:[.75,.75,.7],.35);}
  for(const s of[-1,1]){const vx=s*(dw/2-.2);ck.box(vx,yD-.07,zD+.01,.16,.07,.02,trim);for(let i=0;i<4;i++)ck.box(vx,yD-.09+i*.014,zD+.022,.14,.004,.004,[.25,.25,.27]);}
  ck.box(sx0,yD-.2,zD+.012,.22,.08,.01,[.05,.25,.3],.8);                                   /* radio / destination controller */
  /* steering column */
  limb(ck,[dx,yD-.25,zD-.02],[dx,eye[1]-.36,eye[2]-.5],.05,[.08,.08,.09]);
  /* cab-overs: engine hump with a tall gear lever; the bus: a gear selector pod and a fare box by the door */
  if(k!=='bus'){ck.box(0,yF+.28,(zD+eye[2]+.7)/2,.72,.56,eye[2]+.7-zD,[.24,.24,.25]);limb(ck,[0,yF+.56,eye[2]-.15],[dx*.12,yF+1.05,eye[2]-.3],.022,[.15,.15,.16]);ck.ell(dx*.12,yF+1.08,eye[2]-.3,.05,.045,.05,[.08,.08,.09],10,8);}
  else{ck.box(dx-Math.sign(dx||1)*.42,yD-.12,zD+.18,.22,.14,.26,[.2,.2,.21]);for(let i=0;i<4;i++)ck.box(dx-Math.sign(dx||1)*.42-.06+i*.04,yD-.04,zD+.18,.03,.02,.04,['#CC3333','#EEEEEE','#EEEEEE','#33AA33'].map(hexRGB)[i]);
    const fx=-Math.sign(dx||1)*(dw/2-.45);ck.cyl(fx,(yF+yD+.1)/2,zD+.35,.05,yD+.1-yF,'y',10,[.3,.3,.32]);ck.box(fx,yD+.2,zD+.35,.32,.4,.26,[.22,.24,.27]);ck.box(fx,yD+.28,zD+.48,.2,.1,.01,[.1,.6,.3],.9);
    /* yellow grab pole at the entrance */
    ck.cyl(-Math.sign(dx||1)*(dw/2-.15),(yF+yR)/2,eye[2]+.3,.022,yR-yF,'y',10,[.95,.75,.1]);}
  /* A-pillars, split pillar, header with a destination box, roof lining with lights */
  for(const s of[-1,1])ck.box(s*(dw/2-.04),(yW+yR)/2,zF+.03,.1,yR-yW,.1,pillar);
  if(S.split)ck.box(0,(yW+yR)/2,zF+.02,.06,yR-yW,.06,pillar);
  ck.box(0,yR-.11,zF+.12,dw,.22,.22,pillar);
  if(k==='bus')ck.box(0,yR-.33,zF+.28,dw-.3,.24,.3,[.1,.1,.11]);
  ck.box(0,yR+.005,(zF+eye[2]+1.4)/2,dw,.03,eye[2]+1.4-zF,panel);
  for(const z of[eye[2]-.1,eye[2]+.9])ck.box(0,yR-.02,z,.9,.02,.16,[.95,.95,.9],.6);
  /* sun visor over the driver */
  ck.box(dx,yR-.13,zF+.3,.62,.02,.28,[.35,.35,.33]);
  /* door cards and side window frames */
  for(const s of[-1,1]){const xi=s*(dw/2-.02),z0=zF+.05,z1=eye[2]+1.3;
    ck.box(xi,(yF+yW)/2,(z0+z1)/2,.06,yW-yF,z1-z0,[.22,.22,.23]);ck.box(s*(dw/2-.07),yW+.02,(z0+z1)/2,.12,.04,z1-z0,dashTop);
    ck.box(xi,yR-.06,(z0+z1)/2,.06,.12,z1-z0,pillar);ck.box(xi,(yW+yR)/2,z1,.06,yR-yW,.08,pillar);ck.box(xi,(yW+yR)/2,(eye[2]+.25),.05,yR-yW,.05,pillar);
    if(!(k==='bus'&&s===-Math.sign(dx||1)))ck.box(s*(dw/2-.12),yW-.15,eye[2]+.1,.08,.06,.36,[.28,.28,.29]);}            /* armrest */
  /* outside: mirrors on arms, wipers resting at the bottom of the glass */
  for(const s of[-1,1]){const ax=s*(W/2),ay=k==='bus'?yR-.15:yW+.35,az=zF-.02;
    if(k==='bus'){limb(ex,[ax-s*.1,ay,az],[ax+s*.08,ay+.05,az-.45],.025,[.08,.08,.09]);limb(ex,[ax+s*.08,ay+.05,az-.45],[ax+s*.15,ay-.35,az-.5],.025,[.08,.08,.09]);ex.box(ax+s*.15,ay-.62,az-.5,.24,.5,.06,[.06,.06,.07]);ex.box(ax+s*.15,ay-.62,az-.465,.2,.45,.004,[.6,.68,.76],.35);}
    else{limb(ex,[ax,ay,az+.3],[ax+s*.38,ay,az+.2],.02,[.08,.08,.09]);limb(ex,[ax,ay-.5,az+.3],[ax+s*.38,ay-.5,az+.2],.02,[.08,.08,.09]);ex.box(ax+s*.4,ay-.25,az+.2,.2,.5,.06,[.06,.06,.07]);ex.box(ax+s*.4,ay-.25,az+.235,.17,.45,.004,[.6,.68,.76],.35);}
    limb(ex,[s*.12,yW+.04,zF-.05],[s*(dw/2-.25),yW+.1,zF-.05],.016,[.04,.04,.045]);}
  /* the steering wheel: big, two spokes, padded hub */
  const sw=new MB(),R=S.R;sw.ring(0,0,0,R,.024,44,[.1,.1,.11]);sw.box(0,0,.01,.12,.1,.05,[.1,.1,.11]);sw.cyl(0,0,.04,.04,.01,'z',14,[.16,.16,.17]);
  for(const s of[-1,1])sw.box(s*R*.55,-.02,0,R*.9,.05,.024,[.09,.09,.1]);
  const wheel=[dx,eye[1]-.33,eye[2]-.45];
  const cab={ext:ex.mesh(),eye,wheel,R,tilt:S.tilt,wheelMesh:sw.mesh(),
    gauge:(()=>{const g=new MB();const x0=dx-.2,x1=dx+.2,y0=yD-.06,y1=yD+.11,z=zD+.012;g.quad([x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z],[1,1,1],[0,0,1],[0,1,1,1,1,0,0,0]);return g.mesh();})(),
    dial:[[dx-.1,yD+.025,zD+.016],[dx+.1,yD+.025,zD+.016]],
    elbows:[[dx-.37,eye[1]-.62,eye[2]-.02],[dx+.37,eye[1]-.62,eye[2]-.02]]};
  const cmesh=ck.mesh();cmesh.__ckw=cab;
  m.cockpit=cmesh;m.steer=null;m.steerPos=null;m.eye=eye;m.cab=cab;m.body.__cab=cab;
}
{const _pmH=playerModel;playerModel=function(k){const m=_pmH(k);if(HCAB[k]&&m&&!m.cab){try{buildHeavyCab(k,m);}catch(e){console.warn('heavycab',e);}}return m;};}
Object.assign(window.__oosht||{},{buildHeavyCab,playerModelX:k=>playerModel(k)});
/* a bus, lorry or truck taken from traffic carries the traffic body; for the cockpit view it borrows the full cab of its type */
{const _cmH=curModel;curModel=function(){const m=_cmH();
  if(CAM.mode==='cockpit'&&!FOOT.on&&P.skin&&m&&(HCAB[P.type]||!m.eye||!m.cockpit)){try{const own=playerModel(P.type);if(own&&own.eye&&own.cockpit)return own;}catch(e){}}
  return m;};}
