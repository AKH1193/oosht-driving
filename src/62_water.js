/* ================= GTA 69: water is water. Cars and bikes that drive in sink, Tony swims and can drown,
   and boats and ships are moored along the shore to take out on the water ================= */

/* ---------- fast "is this water?" lookup over the water areas ---------- */
const WQ={n:-1,cell:96,grid:new Map(),big:[],cache:new Map()};
function wqBuild(){WQ.n=W.areas.length;WQ.grid.clear();WQ.big.length=0;WQ.cache.clear();
  for(const a of W.areas){if(a.kind!=='water'||a.pts.length<6)continue;let x0=1e18,y0=1e18,x1=-1e18,y1=-1e18;const p=a.pts;
    for(let i=0;i<p.length;i+=2){if(p[i]<x0)x0=p[i];if(p[i]>x1)x1=p[i];if(p[i+1]<y0)y0=p[i+1];if(p[i+1]>y1)y1=p[i+1];}
    a._bb=[x0,y0,x1,y1];const cx0=Math.floor(x0/WQ.cell),cx1=Math.floor(x1/WQ.cell),cy0=Math.floor(y0/WQ.cell),cy1=Math.floor(y1/WQ.cell);
    if((cx1-cx0+1)*(cy1-cy0+1)>6000){WQ.big.push(a);continue;}
    for(let cx=cx0;cx<=cx1;cx++)for(let cy=cy0;cy<=cy1;cy++){const k=cx*73856093^cy*19349663;let l=WQ.grid.get(k);if(!l)WQ.grid.set(k,l=[]);l.push(a);}}}
function wet(x,y){
  if(W.areas.length!==WQ.n)wqBuild();
  const ck=Math.floor(x/2.5)*100003+Math.floor(y/2.5);const c=WQ.cache.get(ck);if(c!==undefined)return c;
  let r=false;const k=Math.floor(x/WQ.cell)*73856093^Math.floor(y/WQ.cell)*19349663;
  for(const a of WQ.grid.get(k)||[]){const b=a._bb;if(x<b[0]||x>b[2]||y<b[1]||y>b[3])continue;if(inPoly(x,y,a.pts)){r=true;break;}}
  if(!r)for(const a of WQ.big){const b=a._bb;if(x<b[0]||x>b[2]||y<b[1]||y>b[3])continue;if(inPoly(x,y,a.pts)){r=true;break;}}
  if(WQ.cache.size>30000)WQ.cache.clear();WQ.cache.set(ck,r);return r;}
/* bridges and causeways cross water: on a road or its footpath you are not in the water */
function overWater(x,y,foot){if(!wet(x,y))return false;const n=nearestSeg(x,y,14);if(n.seg&&n.edge<(foot?3.2:1.2))return false;return true;}

/* ---------- vehicles that drive into water sink, Tony comes up swimming ---------- */
const SINKS=[];
const WATERV={t:0};
{const _up=updatePlayer;updatePlayer=function(dt){_up(dt);
  if(FOOT.on||FLY.on||state!=='play'||(P.elev||0)>.5){WATERV.t=0;return;}
  if(overWater(P.x,P.y,false)){WATERV.t+=dt;P.s*=Math.exp(-dt*2.6);P.vx*=Math.exp(-dt*2.6);P.vy*=Math.exp(-dt*2.6);
    if(WATERV.t<dt*1.5){Snd.splash&&Snd.splash(1);Hap.water&&Hap.water(1);CAM.shake=Math.max(CAM.shake||0,.6);}
    if(WATERV.t>.9)sinkCar();}else WATERV.t=0;};}
function sinkCar(){
  const m=curModel();SINKS.push({m,x:P.x,y:P.y,h:P.h,t:0,pitch:0});
  Snd.stopEngine&&Snd.stopEngine();Snd.splash&&Snd.splash(1);WATERV.t=0;
  goFoot(null,true);FOOT.parked=null;LIFE.z=0;P.elev=0;
  toast('Your ride sank! Swim to the shore','bad','sink',2600);}
RLAYERS.push(()=>{for(let i=SINKS.length-1;i>=0;i--){const s=SINKS[i];s.t+=1/60;const d=Math.min(3.2,s.t*.55);
  if(s.t>9){SINKS.splice(i,1);continue;}M4.model(TM,s.x,-d,s.y,-s.h,Math.min(.35,s.t*.06),Math.sin(s.t*.8)*.05);
  try{drawLit(s.m.body,TM,{emiK:.3});if(s.m.glass)drawLit(s.m.glass,TM);}catch(e){}}});

/* ---------- swimming and drowning ---------- */
const SWIM={on:false,t:0,warn:0,air:100};
{const _uf=updateFoot;updateFoot=function(dt){
  if(BOAT.on){boatStep(dt);return;}
  const ox=P.x,oy=P.y;_uf(dt);
  if(!FOOT.on||INT.on||FOOT.ride||(P.elev||0)>.5||LIFE.z>.6){if(SWIM.on)swimOff();return;}
  const inW=overWater(P.x,P.y,true);
  if(inW&&!SWIM.on){SWIM.on=true;SWIM.t=0;Snd.splash&&Snd.splash(.7);toast('Swimming · get to the shore before you run out of breath','', 'swim',2600);}
  if(!inW&&SWIM.on)swimOff();
  if(!SWIM.on)return;
  SWIM.t+=dt;
  /* water is slow going */
  const dx=P.x-ox,dy=P.y-oy,d=Math.hypot(dx,dy),mx=1.7*dt;if(d>mx){P.x=ox+dx/d*mx;P.y=oy+dy/d*mx;}
  P.s=Math.min(Math.abs(P.s),1.7);LIFE.z=0;M4.model(P.M,P.x,0,P.y,-P.h,0,0);
  SWIM.air=Math.max(0,SWIM.air-(d>.001?4.2:3)*dt);FOOT.stam=Math.min(FOOT.stam||0,SWIM.air*maxStam()/100);
  if(SWIM.air<35&&SWIM.air+4.2*dt>=35)toast('Running out of breath!','bad','swim',1600);
  if(SWIM.air<=0){LIFE.hp-=11*dt;if(GT>SWIM.warn){SWIM.warn=GT+3;toast('Drowning! Get out of the water!','bad','swim',1800);Hap.tick&&Hap.tick();}
    if(LIFE.hp<=0){LIFE.hp=0;swimOff();hospital('drowned');}}};}
/* the water surface does not hide what is under it, so a patch of water is laid around Tony to cover his body below the waterline */
let SWIMRING=null;
function swimRing(x,z){if(!SWIMRING){const mb=new MB();const c=COL&&COL.water||[.12,.62,.72];mb.disc(0,0,0,2.35,36,[.5,.74,.82]);mb.disc(0,.006,0,2.22,36,c);mb.disc(0,.012,0,.95,24,[.3,.7,.8]);mb.disc(0,.018,0,.82,24,c);SWIMRING=mb.mesh();}
  const w=Math.sin(GT*3)*.08;M4.model(TM,x,.04,z,GT*.4,0,0,1+w);try{drawLit(SWIMRING,TM,{emiK:.25+TOD.night*.2});}catch(e){}}
function swimOff(){SWIM.on=false;SWIM.air=100;}
/* in the water only Tony's head and shoulders show, arms stroking */
{const _dr=drawPlayerRig;drawPlayerRig=function(M,pose,wk){
  if(SWIM.on&&FOOT.on&&!BOAT.on&&!INT.on){const m=M.slice?M.slice():Array.from(M);m[13]=(m[13]||0)-1.22;const st=Math.floor(GT*2.2)%2;const r=_dr(m,st?'swing0':'punch',null);swimRing(m[12],m[14]);return r;}
  return _dr(M,pose,wk);};}

/* ---------- boats and ships ---------- */
const BOAT_T={
  speedboat:{ck:[0,1.75,.5],name:'speedboat',len:6.4,wid:2.3,top:26,acc:7,turn:1.25,helm:[.0,.55,.6],deck:.5,w:.6},
  fishing:{ck:[0,2.3,-2.8],name:'fishing boat',len:9,wid:3,top:12,acc:3.2,turn:.75,helm:[.5,1.05,-1.2],deck:.75,w:.25},
  yacht:{ck:[0,3.4,-4.7],name:'yacht',len:15,wid:4.4,top:16,acc:2.6,turn:.55,helm:[.9,2.6,-1.8],deck:1.1,w:.15},
  ship:{ck:[0,16,20.6],name:'cargo ship',len:62,wid:11,top:9,acc:.7,turn:.16,helm:[3,10.8,22],deck:3,w:.04}};
const BOAT_MESH={};
function boatMesh(kind,v){const key=kind+v;if(BOAT_MESH[key])return BOAT_MESH[key];const mb=new MB();const T=BOAT_T[kind];
  const pal=[[.95,.95,.93],[.12,.3,.6],[.75,.12,.12],[.1,.1,.12],[.9,.75,.2]];const hc=kind==='ship'?[[.55,.1,.08],[.08,.2,.38],[.12,.12,.14]][v%3]:pal[v%pal.length];
  const trim=kind==='yacht'?[.12,.14,.18]:[.95,.95,.93];
  /* hull: a box tapering to the bow in steps, with a keel under the waterline */
  const L=T.len,Wd=T.wid,H=kind==='ship'?6:kind==='yacht'?1.8:kind==='fishing'?1.5:1.1,base=-H*.45;
  const body=L*.62;mb.box(0,base+H/2,L/2-body/2,Wd,H,body,hc);
  const steps=6;for(let i=0;i<steps;i++){const f=1-(i+1)/(steps+1);const len=(L-body)/steps;mb.box(0,base+H/2+i*.02*H,L/2-body-len*(i+.5),Wd*Math.max(.12,f),H*(1-i*.04),len,hc);}
  mb.box(0,base+H-.02,L/2-body/2,Wd*1.02,.08,body,trim);
  mb.box(0,base+.05,0,Wd*.85,.1,L*.92,[.6,.12,.1]);
  if(kind==='speedboat'){mb.box(0,base+H+.02,.2,Wd*.9,.05,L*.6,[.82,.78,.7]);mb.box(0,base+H+.35,-.6,Wd*.8,.5,.06,[.35,.5,.6],.2);
    for(const x of[-.5,.5])mb.box(x,base+H+.25,.6,.6,.4,.6,[.2,.2,.22]);mb.box(0,base+H+.25,L/2-.05,.5,.9,.5,[.08,.08,.09]);mb.box(0,base+H-.2,L/2+.2,.25,.9,.3,[.08,.08,.09]);}
  else if(kind==='fishing'){mb.box(0,base+H+.95,-1.2,Wd*.7,1.9,2.6,[.95,.95,.92]);mb.box(0,base+H+1.4,-2.5,Wd*.66,.6,.05,[.3,.45,.55],.3);mb.box(0,base+H+1.95,-1.2,Wd*.76,.1,2.8,[.8,.15,.12]);
    mb.cyl(0,base+H+2.5,1.6,.08,5,'y',8,[.6,.6,.6]);mb.box(0,base+H+.3,2.6,Wd*.8,.6,1.4,[.55,.45,.3]);}
  else if(kind==='yacht'){mb.box(0,base+H+.8,-.5,Wd*.86,1.6,L*.5,[.97,.97,.96]);mb.box(0,base+H+.85,-.5,Wd*.88,.55,L*.48,[.1,.14,.2],.35);
    mb.box(0,base+H+2.1,-1.5,Wd*.7,1.1,L*.3,[.97,.97,.96]);mb.box(0,base+H+2.15,-1.5,Wd*.72,.4,L*.28,[.1,.14,.2],.35);mb.cyl(0,base+H+3.4,-1.5,.06,1.6,'y',6,[.8,.8,.8]);}
  else if(kind==='ship'){mb.box(0,base+H+5,L/2-6,Wd*.95,10,9,[.95,.95,.92]);for(let r=0;r<4;r++)mb.box(0,base+H+1.6+r*2.2,L/2-10.6,Wd*.9,.7,.1,[.15,.2,.3],.4);
    mb.box(0,base+H+11,L/2-6,Wd*.5,2,3,[.2,.2,.22]);mb.cyl(0,base+H+13,L/2-3,1,3,'y',10,[.15,.15,.15]);
    const cc=[[.75,.2,.15],[.15,.35,.6],[.2,.5,.3],[.85,.6,.15],[.5,.5,.55]];let n=0;
    for(let z=-L/2+8;z<L/2-12;z+=6.4)for(let x=-1;x<=1;x++)for(let y=0;y<2+((n*7)%2);y++){mb.box(x*3.3,base+H+1.3+y*2.6,z,3.1,2.5,6,cc[(n++*5+y)%cc.length]);}}
  return BOAT_MESH[key]=mb.mesh();}
const BOATS=[];const BOAT={on:false,b:null,s:0,steer:0,spawnT:0};
function boatSpot(){
  /* walk out along rays from Tony until land turns into water; moor the boat just off that shore */
  for(let tries=0;tries<10;tries++){const a=Math.random()*TAU;let land=false,prev=null;
    for(let r=50;r<900;r+=7){const x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;const w=wet(x,y);
      if(!w){land=!inBuilding(x,y);prev=[x,y];continue;}
      if(land&&prev){const kindR=Math.random();let kind=kindR<.5?'speedboat':kindR<.75?'fishing':kindR<.92?'yacht':'ship';
        const T=BOAT_T[kind];const off=T.wid/2+3;const bx=x+Math.cos(a)*off,by=y+Math.sin(a)*off;
        const h=a+Math.PI/2;const fx=Math.sin(h),fy=-Math.cos(h);
        let ok=wet(bx,by)&&wet(bx+fx*T.len/2,by+fy*T.len/2)&&wet(bx-fx*T.len/2,by-fy*T.len/2)&&wet(bx+Math.cos(a)*T.wid,by+Math.sin(a)*T.wid);
        if(!ok&&kind!=='speedboat'){kind='speedboat';}
        const T2=BOAT_T[kind];ok=wet(bx,by)&&wet(bx+fx*T2.len/2,by+fy*T2.len/2)&&wet(bx-fx*T2.len/2,by-fy*T2.len/2);
        if(ok&&!BOATS.some(b=>Math.hypot(b.x-bx,b.y-by)<(b.T.len+T2.len)/2+8))return {kind,x:bx,y:by,h};}
      land=false;prev=null;if(r>500)break;}}
  return null;}
function boatsTick(dt){
  if((BOAT.spawnT-=dt)>0)return;BOAT.spawnT=2.5;
  for(let i=BOATS.length-1;i>=0;i--){const b=BOATS[i];if(b!==BOAT.b&&Math.hypot(b.x-P.x,b.y-P.y)>1600)BOATS.splice(i,1);}
  const near=BOATS.filter(b=>Math.hypot(b.x-P.x,b.y-P.y)<900).length;
  if(near<6){const s=boatSpot();if(s){const v=Math.floor(Math.random()*5);const b={kind:s.kind,T:BOAT_T[s.kind],x:s.x,y:s.y,h:s.h,s:0,v,bob:Math.random()*TAU};BOATS.push(b);}}}
function boatSolidAt(b,x,y){const T=b.T,fx=Math.sin(b.h),fy=-Math.cos(b.h);
  for(const k of[0,.5,-.5,.32,-.32])if(!wet(x+fx*T.len*k,y+fy*T.len*k))return false;
  const rx=Math.cos(b.h),ry=Math.sin(b.h);if(T.wid>3&&(!wet(x+rx*T.wid*.5,y+ry*T.wid*.5)||!wet(x-rx*T.wid*.5,y-ry*T.wid*.5)))return false;return true;}
function boatStep(dt){const b=BOAT.b;if(!b){BOAT.on=false;return;}const T=b.T;
  const thr=clamp((input.jy||0)+(input.gas?1:0)-(input.brake?1:0),-1,1),st=clamp(input.jx||0,-1,1);
  const tgt=thr>=0?thr*T.top:thr*T.top*.3;b.s+=clamp(tgt-b.s,-T.acc*1.4*dt,T.acc*dt);b.s*=Math.exp(-dt*.08);
  BOAT.steer+=(st-BOAT.steer)*Math.min(1,dt*4);
  b.h+=BOAT.steer*T.turn*dt*clamp(Math.abs(b.s)/4,.25,1)*(b.s<0?-1:1)+(Math.abs(b.s)<.3?BOAT.steer*T.turn*.3*dt:0);
  const fx=Math.sin(b.h),fy=-Math.cos(b.h);const nx=b.x+fx*b.s*dt,ny=b.y+fy*b.s*dt;
  if(boatSolidAt(b,nx,ny)&&!BOATS.some(o=>o!==b&&Math.hypot(o.x-nx,o.y-ny)<(o.T.len+T.len)*.35)){b.x=nx;b.y=ny;}
  else{if(Math.abs(b.s)>3){Snd.thud&&Snd.thud(.6);CAM.shake=Math.max(CAM.shake||0,Math.abs(b.s)*.05);Hap.pothole&&Hap.pothole(.6);}b.s*=-.25;}
  P.x=b.x;P.y=b.y;P.h=b.h;P.s=b.s;P.vx=fx*b.s;P.vy=fy*b.s;P.elev=0;LIFE.z=0;SWIM.on=false;
  const sp=Math.abs(b.s)/T.top;try{Snd.engine(.25+sp*.75,Math.abs(thr));}catch(e){}
  M4.model(P.M,P.x,0,P.y,-P.h,0,0);
  CAM.yaw+=angDiff(CAM.yaw,b.h)*Math.min(1,dt*3);}
function boardBoat(b){
  if(BOAT.on)return;BOAT.on=true;BOAT.b=b;BOAT.steer=0;b.s=0;SWIM.on=false;
  CAM.mode=settings.cam==='hood'?'chase':(settings.cam||'chase');CAM.yaw=b.h;
  try{Snd.startEngine({base:55,range:110,wave:'sawtooth',putt:.3,gears:1,vol:.8},'bus');}catch(e){}
  toast(`You took the ${b.T.name}. Joystick up = throttle, down = reverse, left/right = steer`,'gold','boat',3800);
  if(Math.random()<.3&&nearCop(80))crime('theft',1);}
function leaveBoat(){
  const b=BOAT.b;if(!b)return;BOAT.on=false;BOAT.b=null;b.s=0;Snd.stopEngine&&Snd.stopEngine();
  /* step onto the nearest dry ground beside the boat, or slip into the water */
  let best=null,bd=1e9;const T=b.T;
  for(let r=T.wid/2+.8;r<T.wid/2+9&&!best;r+=.8)for(let k=0;k<24;k++){const a=k/24*TAU;const x=b.x+Math.cos(a)*r,y=b.y+Math.sin(a)*r;if(!wet(x,y)&&!inBuilding(x,y)){const d=r;if(d<bd){bd=d;best=[x,y];}}}
  if(best){P.x=best[0];P.y=best[1];}else{const rx=Math.cos(b.h),ry=Math.sin(b.h);P.x=b.x+rx*(T.wid/2+1);P.y=b.y+ry*(T.wid/2+1);}
  P.s=0;P.vx=P.vy=0;M4.model(P.M,P.x,0,P.y,-P.h,0,0);camApply();}
/* boarding and leaving through the action button */
{const _fc=findContext;findContext=function(){
  if(BOAT.on&&FOOT.on)return {k:'item',it:{fn:leaveBoat},label:'Get off the '+BOAT.b.T.name};
  if(FOOT.on&&!INT.on&&!FOOT.ride&&state==='play'){let best=null,bd=1e9;for(const b of BOATS){const d=Math.hypot(b.x-P.x,b.y-P.y);if(d<b.T.len/2+3.5&&d<bd){bd=d;best=b;}}
    if(best)return {k:'item',it:{fn:()=>boardBoat(best)},label:'Take the '+best.T.name};}
  return _fc.apply(this,arguments);};}
/* Tony is drawn at the helm instead of standing on the water */
{const _dfp=drawFootPlayer;drawFootPlayer=function(fv,A,night){if(BOAT.on)return;return _dfp(fv,A,night);};}
/* the camera treats a boat like a vehicle: it follows the heading and sits back by the hull length */
{const _sc=setupCamera;setupCamera=function(dt,p,V,model){
  if(BOAT.on&&BOAT.b){const T=BOAT.b.T;const fr=FOOT.ride;FOOT.ride=FOOT.ride||{boat:1};
    const mdl={len:T.len,wid:T.wid,eye:T.ck,cab:0};const v={top:T.top*3.6,cat:'car'};
    try{return _sc(dt,p,v,mdl);}finally{FOOT.ride=fr;}}
  return _sc(dt,p,V,model);};}
RLAYERS.push(()=>{const ex=CAM.eye[0],ez=CAM.eye[2];
  for(const b of BOATS){if(Math.hypot(b.x-ex,b.y-ez)>(b.kind==='ship'?900:450))continue;const T=b.T;
    const bob=Math.sin(GT*1.3+b.bob)*.06*(1+T.w),roll=Math.sin(GT*1.1+b.bob)*.03*(1+T.w*2)-(b===BOAT.b?BOAT.steer*Math.min(1,Math.abs(b.s)/T.top)*.12:0);
    const pitch=(b===BOAT.b?-Math.min(1,Math.abs(b.s)/T.top)*.07:0)+Math.sin(GT*.9+b.bob)*.015;
    M4.model(TM,b.x,bob,b.y,-b.h,pitch,roll);drawLit(boatMesh(b.kind,b.v),TM,{emiK:.35+TOD.night*.4});
    if(b===BOAT.b&&CAM.mode!=='cockpit'){const lx=T.helm[0],lz=T.helm[2];const wx=b.x+Math.cos(b.h)*lx-Math.sin(b.h)*lz,wy=b.y+Math.sin(b.h)*lx+Math.cos(b.h)*lz;
      const PM2=new Float32Array(16);M4.model(PM2,wx,bob+T.helm[1]-.45,wy,-b.h,pitch,roll);drawPlayerRig(PM2,'seat',null);}}});
{const _lu=lifeUpdate;lifeUpdate=function(dt){_lu(dt);try{if(state==='play'&&!INT.on)boatsTick(dt);}catch(e){}};}
/* the map shows moored boats when zoomed in */
{const _me=mapExtras;mapExtras=function(m,dot,k,s,lab){_me(m,dot,k,s,lab);if(s>.12)for(const b of BOATS)dot(b.x,b.y,b===BOAT.b?'#FFC72C':'#1565C0',b.kind==='ship'?8:6,'⛵');};}
/* dying or being arrested on a boat puts Tony back on land */
{const _hs=hospital;hospital=function(){if(BOAT.on){BOAT.on=false;BOAT.b=null;}SWIM.on=false;return _hs.apply(this,arguments);};}

Object.assign(window.__oosht||{},{wet,overWater,BOATS,BOAT,SWIM,SINKS,boardBoat,leaveBoat,boatSpot,boatsTick,updateFootW:dt=>updateFoot(dt),updatePlayerW:dt=>updatePlayer(dt)});
