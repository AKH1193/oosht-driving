/* ================= WISE CITY: first-person car cockpit. A real dashboard with an instrument binnacle and live speedo and
   tacho needles, a three-spoke wheel with Tony's hands on it (watch on the left wrist), A-pillars, headliner, sun visors,
   rear-view mirror, door cards and a centre stack. From inside, only the bonnet and wing mirrors of the body are drawn ================= */
const CABC={top:[.085,.085,.095],face:[.15,.15,.16],trim:[.5,.52,.56],door:[.2,.2,.21],pillar:[.24,.24,.25],roof:[.7,.67,.61],visor:[.6,.57,.52],black:[.04,.04,.045]};
function q4(mb,a,b,c,d,col,n,e){mb.quad(a,b,c,d,col,n,null,e);}
function cabUnit(){if(cabUnit.m)return cabUnit.m;
  const L=new MB();L.cyl(0,0,.5,.5,1,'z',10,[1,1,1]);
  /* fist in hand space: x along the rim, y outward from the hub, z toward the driver */
  const H=new MB();const W=[1,1,1];H.blob(0,.012,.012,.046,.036,.04,W);
  for(let i=0;i<4;i++)H.blob(-.027+i*.018,.03,.03,.011,.012,.012,[.93,.93,.93]);
  H.blob(.03,-.012,.03,.012,.026,.012,W);H.blob(0,-.008,.045,.034,.026,.03,W);
  const N=new MB();N.box(0,.027,0,.0045,.056,.003,[1,.18,.08],.9);N.cyl(0,0,0,.007,.006,'z',10,[.15,.15,.16]);
  cabUnit.m={limb:L.mesh(),hand:H.mesh(),needle:N.mesh()};return cabUnit.m;}
function gaugeTex(){return textTex('gauges',(c,w,h)=>{
  c.fillStyle='#07080A';c.fillRect(0,0,w,h);
  const dial=(cx,cy,r,max,step,lab,red)=>{
    const g=c.createRadialGradient(cx,cy,r*.2,cx,cy,r);g.addColorStop(0,'#15181D');g.addColorStop(1,'#0A0B0D');c.fillStyle=g;c.beginPath();c.arc(cx,cy,r,0,TAU);c.fill();
    c.strokeStyle='#8E949C';c.lineWidth=3;c.beginPath();c.arc(cx,cy,r-1.5,0,TAU);c.stroke();
    const A=f=>(-120+240*f)*Math.PI/180;
    if(red){c.strokeStyle='#E53935';c.lineWidth=7;c.beginPath();c.arc(cx,cy,r-9,A(red)-Math.PI/2,A(1)-Math.PI/2);c.stroke();}
    const n=Math.round(max/step);
    for(let i=0;i<=n*2;i++){const f=i/(n*2),a=A(f),big=i%2===0;const r0=r-(big?20:13),r1=r-5;
      c.strokeStyle=red&&f>=red?'#FF5A4F':'#F2F4F6';c.lineWidth=big?3.5:2;c.beginPath();c.moveTo(cx+Math.sin(a)*r0,cy-Math.cos(a)*r0);c.lineTo(cx+Math.sin(a)*r1,cy-Math.cos(a)*r1);c.stroke();
      if(big){c.fillStyle=red&&f>=red?'#FF5A4F':'#F2F4F6';c.font='bold 17px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';const rt=r-34;c.fillText(String(i/2*step/(max>20?1:1)),cx+Math.sin(a)*rt,cy-Math.cos(a)*rt);}}
    c.fillStyle='#9AA3AD';c.font='bold 13px Arial, sans-serif';c.textAlign='center';c.fillText(lab,cx,cy+r*.45);};
  dial(128,112,100,200,20,'km/h',0);dial(384,112,100,8,1,'x1000 rpm',.8);
  c.fillStyle='#4CAF50';c.beginPath();c.moveTo(250,40);c.lineTo(240,48);c.lineTo(250,56);c.fill();
  c.fillStyle='#4CAF50';c.beginPath();c.moveTo(262,40);c.lineTo(272,48);c.lineTo(262,56);c.fill();
  c.fillStyle='#D9A441';c.fillRect(244,168,24,6);c.fillStyle='#F2F4F6';c.font='bold 11px Arial';c.textAlign='center';c.fillText('FUEL',256,190);
},512,224);}
function buildCabin(type,colHex,o){
  const d=CARDIM[type==='police'?'suv':type];if(!d)return null;
  const L=d.L,W=d.W,H=d.H,b=d.belt,dx=d.dx,fz=d.cf+.12,col=hexRGB(colHex),dk=col.map(v=>v*.55);
  const ey=H-.33,ez=fz+1.08,zf=ez-.64,yt=Math.max(ey-.24,b-.04),z0=d.cf-.02,yw=yt-.04,dw=W-.16;
  /* ---- exterior seen through the glass: bonnet, wings, front bumper, wing mirrors, wipers ---- */
  const ex=new MB();const Lf=d.cf+.05+L/2,zc=(d.cf+.05-L/2)/2;
  ex.tbox(0,.26,zc,W,Lf,W-.06,Lf-.06,b-.26,col);
  ex.box(0,.4,-L/2+.02,W-.02,.2,.08,dk);
  for(const s of[-1,1]){ex.box(s*(W/2+.06),b+.14,d.cf+.18,.12,.1,.06,col);ex.box(s*(W/2+.06),b+.14,d.cf+.213,.1,.08,.004,[.55,.62,.7],.3);
    ex.box(s*(W/2-.02),b+.05,d.cf+.2,.04,.1,.06,dk);
    limb(ex,[s*.05-.05,b+.015,d.cf-.06],[s*.05-.05-.55,b+.03,d.cf-.12],.018,C.black);}
  /* ---- interior ---- */
  const ck=new MB();
  /* dashboard: lower body, near-flat top running to the windscreen, face toward the driver */
  ck.box(0,(b-.42+yw)/2,(z0+zf)/2,dw,yw-(b-.42),zf-z0,CABC.face);
  q4(ck,[-dw/2,yw,z0],[-dw/2,yt,zf],[dw/2,yt,zf],[dw/2,yw,z0],CABC.top,[0,1,0]);
  q4(ck,[-dw/2,b-.42,zf],[dw/2,b-.42,zf],[dw/2,yt,zf],[-dw/2,yt,zf],CABC.face,[0,0,1]);
  for(const s of[-1,1])q4(ck,[s*dw/2,yw,z0],[s*dw/2,yt,zf],[s*dw/2,b-.42,zf],[s*dw/2,b-.42,z0],CABC.face,[s,0,0]);
  ck.box(0,yt-.012,zf+.012,dw,.024,.024,CABC.top);
  ck.box(0,yt-.06,zf+.004,dw-.04,.012,.006,CABC.trim,.15);
  /* instrument binnacle over the gauges */
  ck.box(dx,yt-.01,zf-.03,.38,.15,.08,CABC.black);
  ck.box(dx,yt+.075,zf+.015,.4,.02,.15,CABC.top);
  for(const s of[-1,1])ck.box(dx+s*.19,yt-.005,zf+.03,.02,.16,.1,CABC.top);
  /* side air vents and the centre stack with the radio */
  for(const s of[-1,1]){const vx=s*(dw/2-.12);ck.box(vx,yt-.1,zf+.008,.13,.06,.012,CABC.trim,.1);ck.box(vx,yt-.1,zf+.015,.11,.045,.004,CABC.black);
    for(let i=0;i<4;i++)ck.box(vx,yt-.117+i*.011,zf+.019,.105,.003,.003,[.3,.3,.32]);}
  const sx0=dx>0?-.02:.02;
  ck.box(sx0,(b-.42+yt-.03)/2,zf+.05,.3,yt-.03-(b-.42),.1,CABC.face);
  for(const s of[-1,1]){ck.box(sx0+s*.07,yt-.08,zf+.102,.11,.05,.006,CABC.trim,.1);ck.box(sx0+s*.07,yt-.08,zf+.106,.095,.036,.004,CABC.black);}
  ck.box(sx0,yt-.16,zf+.103,.17,.055,.004,[.08,.55,.62],.95);
  for(let i=0;i<5;i++)ck.box(sx0-.08+i*.04,yt-.215,zf+.104,.028,.016,.004,[.62,.64,.68],.25);
  ck.box(sx0,yt-.27,zf+.103,.2,.05,.004,[.2,.2,.22]);
  for(let i=0;i<3;i++)ck.cyl(sx0-.06+i*.06,yt-.27,zf+.108,.016,.008,'z',10,[.6,.62,.66],[.75,.77,.8],.2);
  /* glovebox on the passenger side */
  const gx=-Math.sign(dx||1)*(dw/2-.26);ck.box(gx,b-.2,zf+.006,.38,.16,.008,[.17,.17,.18]);ck.box(gx,b-.14,zf+.012,.08,.018,.006,CABC.trim,.15);
  /* steering column shroud */
  ck.box(dx,b-.06,zf+.12,.12,.12,.22,CABC.black);
  /* A-pillars, windscreen header, headliner, visors, mirror */
  for(const s of[-1,1])limb(ck,[s*(dw/2-.04),yw,z0+.04],[s*((W-.3)/2-.04),H-.08,d.rf+.02],.085,CABC.pillar);
  ck.box(0,H-.115,d.rf+.03,W-.3,.07,.07,CABC.pillar);
  ck.box(0,H-.085,(d.rf+d.rb)/2,W-.34,.03,d.rb-d.rf,CABC.roof);
  for(const s of[-1,1]){ck.box(s*Math.abs(dx),H-.105,d.rf+.19,.38,.016,.16,CABC.visor);ck.box(s*Math.abs(dx),H-.112,d.rf+.13,.06,.03,.03,CABC.pillar);}
  limb(ck,[0,H-.1,d.rf+.12],[0,H-.16,d.rf+.15],.018,CABC.black);
  ck.box(0,H-.19,d.rf+.16,.22,.064,.032,CABC.black);ck.box(0,H-.19,d.rf+.177,.205,.05,.004,[.62,.7,.78],.45);
  /* door cards with window sill, armrest and handle */
  for(const s of[-1,1]){const xi=s*(W/2-.07),zl=zf-.05,zr=ez+.7;
    ck.box(xi,b-.13,(zl+zr)/2,.08,.56,zr-zl,CABC.door);ck.box(s*(W/2-.1),b+.16,(zl+zr)/2,.12,.035,zr-zl,CABC.top);
    ck.box(s*(W/2-.14),b-.12,ez+.1,.1,.06,.42,[.24,.24,.25]);ck.box(s*(W/2-.115),b+.03,ez-.22,.02,.03,.12,CABC.trim,.2);
    ck.box(s*(W/2-.115),b-.32,ez-.05,.012,.14,.18,[.1,.1,.11]);}
  /* steering wheel: leather rim, three spokes, padded hub */
  const sw=new MB(),R=.185;
  sw.ring(0,0,0,R,.021,40,[.12,.12,.13]);sw.ring(0,0,.012,R,.006,40,[.2,.2,.21]);
  sw.box(0,0,.005,.12,.1,.045,[.1,.1,.11]);sw.box(0,0,.03,.08,.06,.008,[.16,.16,.17]);sw.cyl(0,.005,.036,.011,.004,'z',12,CABC.trim,CABC.trim,.15);
  for(const s of[-1,1])sw.box(s*.11,-.012,0,.13,.045,.022,[.09,.09,.1]);
  sw.box(0,-.11,0,.05,.13,.022,[.09,.09,.1]);
  sw.cyl(0,0,-.13,.03,.22,'z',10,CABC.black);
  const steer=sw.mesh();
  const cab={ext:ex.mesh(),eye:[dx,ey,ez],wheel:[dx,ey-.31,ez-.42],R,
    gauge:(()=>{const g=new MB();const x0=dx-.15,x1=dx+.15,y0=yt-.075,y1=yt+.056,z=zf+.012;g.quad([x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z],[1,1,1],[0,0,1],[0,1,1,1,1,0,0,0]);return g.mesh();})(),
    dial:[[dx-.075,yt-.0095,zf+.016],[dx+.075,yt-.0095,zf+.016]],
    elbows:[[dx-.36,ey-.62,ez-.02],[dx+.36,ey-.62,ez-.02]]};
  steer.__ckw=cab;
  return {cockpit:ck.mesh(),steer,steerPos:cab.wheel,eye:cab.eye,cab};
}
{const _bc=buildCar;buildCar=function(type,colHex,o){const m=_bc(type,colHex,o);
  try{const c=buildCabin(type,colHex,o||{});if(c){m.cockpit=c.cockpit;m.steer=c.steer;m.steerPos=c.steerPos;m.eye=c.eye;m.cab=c.cab;m.body.__cab=c.cab;}}catch(e){console.warn('cabin',e);}
  return m;};}

/* ---------- per-frame: gauges, needles, Tony's arms and hands ---------- */
const CABM={a:new Float32Array(16),b:new Float32Array(16),c:new Float32Array(16),w:new Float32Array(16)};
function limbMat(out,a,b,r){const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.hypot(dx,dy,dz)||1e-3;const z=[dx/L,dy/L,dz/L];
  const ref=Math.abs(z[1])<.9?[0,1,0]:[1,0,0];let x=[ref[1]*z[2]-ref[2]*z[1],ref[2]*z[0]-ref[0]*z[2],ref[0]*z[1]-ref[1]*z[0]];const xl=Math.hypot(...x)||1;x=x.map(v=>v/xl);
  const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];const s=r*2;
  out[0]=x[0]*s;out[1]=x[1]*s;out[2]=x[2]*s;out[3]=0;out[4]=y[0]*s;out[5]=y[1]*s;out[6]=y[2]*s;out[7]=0;out[8]=z[0]*L;out[9]=z[1]*L;out[10]=z[2]*L;out[11]=0;out[12]=a[0];out[13]=a[1];out[14]=a[2];out[15]=1;return out;}
function hexTint(h){try{return hexRGB(h);}catch(_){return [.5,.5,.5];}}
function cabRpm(kmh){if(P.type&&VEH[P.type]&&VEH[P.type].ev)return 0;const G=[0,22,42,66,96,135,999];let g=0;while(kmh>G[g+1])g++;const f=(kmh-G[g])/Math.max(1,(G[g+1]>500?200:G[g+1])-G[g]);
  return clamp(.9+f*4.6+(input.gas?.5:0)+(g===0?f*.8:0)+Math.sin(GT*30)*.03,0,8);}
function cabDynamic(cab,MW){
  const U=cabUnit(),n=TOD.night,lit={emiK:.5+n*.6,noHL:true};
  /* instrument cluster */
  const gt=gaugeTex();drawLit(cab.gauge,P.M,{tex:gt.tex,emTex:gt.tex,emiK:.55+n*.6,noHL:true});
  const kmh=Math.abs(P.s)*3.6,rp=cabRpm(kmh);
  const ang=[(120-240*clamp(kmh/200,0,1))*Math.PI/180,(120-240*clamp(rp/8,0,1))*Math.PI/180];
  for(let i=0;i<2;i++){const c=cab.dial[i];M4.model(CABM.a,c[0],c[1],c[2],0,0,ang[i]);M4.mul(CABM.b,P.M,CABM.a);drawLit(U.needle,CABM.b,{emiK:.8+n*.6,noHL:true});}
  /* hands follow the wheel up to a point, then hold on */
  const w=cab.wheel,roll=-P.steer*1.9,hr=clamp(roll,-1.05,1.05);
  M4.model(CABM.w,w[0],w[1],w[2],0,cab.tilt??-.42,hr);M4.mul(CABM.w,P.M,CABM.w);if(cab.wheelMesh)drawLit(cab.wheelMesh,CABM.w,{noHL:true,emiK:.3+n*.4});
  const skin=(SKINS[2]||[.55,.38,.26]).map(v=>v*.82),sleeve=hexTint(PLOOK.jacket||PLOOK.shirt||'#2F6FB2'),longS=!PLOOK.tee||!!PLOOK.jacket||!!PLOOK.hoodie;
  const tint=k=>k.map(v=>v*(1+n*1.2));
  for(let i=0;i<2;i++){const s=i?1:-1,phi=s*1.05;
    const hx=Math.sin(phi)*cab.R,hy=Math.cos(phi)*cab.R;
    M4.model(CABM.a,hx,hy,0,0,0,-phi);M4.mul(CABM.b,CABM.w,CABM.a);drawLit(U.hand,CABM.b,{...lit,tint:tint(skin)});
    const wr=M4.xform(CABM.b,0,-.025,.055),el=M4.xform(P.M,cab.elbows[i][0],cab.elbows[i][1],cab.elbows[i][2]);
    const dirv=[el[0]-wr[0],el[1]-wr[1],el[2]-wr[2]],dl=Math.hypot(...dirv)||1;const at=f=>[wr[0]+dirv[0]/dl*f,wr[1]+dirv[1]/dl*f,wr[2]+dirv[2]/dl*f];
    drawLit(U.limb,limbMat(CABM.c,wr,el,.025),{...lit,tint:tint(skin)});
    if(longS)drawLit(U.limb,limbMat(CABM.c,at(.06),el,.036),{...lit,tint:tint(sleeve)});
    else drawLit(U.limb,limbMat(CABM.c,at(.2),el,.033),{...lit,tint:tint(sleeve)});
    if(!i)drawLit(U.limb,limbMat(CABM.c,at(longS?.035:.03),at(longS?.06:.055),.029),{emiK:.6+n*.6,noHL:true,tint:[.86,.68,.3]});}
}
{const _d=drawLit;drawLit=function(mesh,M,o){
  if(mesh&&mesh.__cab&&M===P.M&&CAM.mode==='cockpit'&&!FOOT.on)return _d(mesh.__cab.ext,M,o);
  const r=_d(mesh,M,o);
  if(mesh&&mesh.__ckw&&CAM.mode==='cockpit'){try{cabDynamic(mesh.__ckw,M);}catch(e){if(!cabDynamic.w){cabDynamic.w=1;console.warn('cab',e);}}}
  return r;};}
Object.assign(window.__oosht||{},{buildCabin:(t,c)=>buildCabin(t,c,{})});
