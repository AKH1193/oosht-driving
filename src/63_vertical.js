/* ================= GTA 69: up and down. Tony climbs any building wall, walks the rooftops, jumps or falls off
   and gets hurt or killed by the fall. Apartment and office blocks have stairs and a working lift to every floor
   and up to the roof ================= */

/* ---------- poses for climbing and falling ---------- */
{const _rp=rigPose;rigPose=function(n){
  if(n==='climb0')return{lL:.75,kL:1.1,lR:-.05,kR:.3,aL:2.95,aR:2.25,bend:-.05};
  if(n==='climb1')return{lL:-.05,kL:.3,lR:.75,kR:1.1,aL:2.25,aR:2.95,bend:-.05};
  if(n==='fall')return{lL:.45,kL:.5,lR:-.3,kR:.7,aL:2.5,aR:2.1,bend:-.25};
  return _rp(n);};}

const CLIMB={on:false,b:null,y:0,dir:1,t:0,fx:0,fy:0};
const BR={on:false,b:null};
const FALL={on:false,y:0,vy:0,peak:0,vx:0,vy2:0};
function vBusy(){return CLIMB.on||BR.on||FALL.on;}
function roofH(b){return Math.max(2.6,b.h||3);}
function placeTony(y){P.elev=y;LIFE.z=0;LIFE.vz=0;M4.model(P.M,P.x,y,P.y,-P.h,0,0);}

/* ---------- climbing a wall ---------- */
function wallAhead(){const fx=Math.sin(P.h),fy=-Math.cos(P.h);for(let d=.2;d<=1.15;d+=.05){const b=inBuilding(P.x+fx*d,P.y+fy*d);if(b&&!b.hide)return {b,d,fx,fy};}return null;}
function startClimb(w){CLIMB.on=true;CLIMB.b=w.b;CLIMB.y=P.elev||0;CLIMB.dir=1;CLIMB.t=0;CLIMB.fx=w.fx;CLIMB.fy=w.fy;BR.on=false;FALL.on=false;
  P.x+=w.fx*(w.d-.34);P.y+=w.fy*(w.d-.34);P.s=0;CAM.yaw=hAng(w.fx,w.fy);CAM.pitch=.35;P.vx=P.vy=0;placeTony(CLIMB.y);Snd.thud&&Snd.thud(.2);
  toast('Climbing · push the joystick down to climb down, JUMP to let go','', 'climb',2600);}
function climbStep(dt){const b=CLIMB.b,top=roofH(b);const jy=input.jy||0;
  if(input.jump){input.jump=0;CLIMB.on=false;P.x-=CLIMB.fx*.7;P.y-=CLIMB.fy*.7;startFall(CLIMB.y,1.5,-CLIMB.fx*2,-CLIMB.fy*2);return;}
  let v=CLIMB.dir>0?(jy<-.35?-2.4:jy>.35?3.2:2.2):(jy>.35?2.2:-2.6);
  CLIMB.y=clamp(CLIMB.y+v*dt,0,top);CLIMB.t+=Math.abs(v)*dt;P.s=0;
  if(CLIMB.y>=top-.02&&v>0){/* pull up over the edge onto the roof */
    CLIMB.on=false;let x=P.x+CLIMB.fx*1.0,y=P.y+CLIMB.fy*1.0;if(inBuilding(x,y)!==b){x=P.x+CLIMB.fx*.6;y=P.y+CLIMB.fy*.6;}
    P.x=x;P.y=y;BR.on=true;BR.b=b;placeTony(top);Snd.thud&&Snd.thud(.3);toast(`On the roof · ${Math.round(top)} m up`,'', 'climb',1800);return;}
  if(CLIMB.y<=0&&v<0){CLIMB.on=false;P.x-=CLIMB.fx*.2;P.y-=CLIMB.fy*.2;placeTony(0);P.elev=0;return;}
  P.h=hAng(CLIMB.fx,CLIMB.fy);placeTony(CLIMB.y);CAM.yaw+=angDiff(CAM.yaw,P.h)*Math.min(1,dt*1.5);
  const sp=Math.floor(CLIMB.t*2.2)%2;FOOT.pose=sp;}

/* ---------- walking on rooftops ---------- */
function roofStep(dt){const b=BR.b,h=P.elev;
  if(input.jump&&FOOT.stam>4){input.jump=0;FOOT.stam-=4;startFall(h,5.4,P.vx||0,P.vy||0,true);return;}
  const jx=input.jx||0,jy=input.jy||0,jm=Math.hypot(jx,jy);let sp=0;
  if(jm>.15){const tgt=(CAM.free?CAM.yaw:P.h)+Math.atan2(jx,jy);P.h+=angDiff(P.h,tgt)*Math.min(1,dt*10);sp=jm>.92?5.2:jm*2.6;}
  P.s+=clamp(sp-P.s,-10*dt,8*dt);const fx=Math.sin(P.h),fy=-Math.cos(P.h);P.vx=fx*P.s;P.vy=fy*P.s;
  const nx=P.x+fx*P.s*dt,ny=P.y+fy*P.s*dt;const b2=inBuilding(nx,ny);
  if(b2&&Math.abs(roofH(b2)-h)<.9){P.x=nx;P.y=ny;if(b2!==b){BR.b=b2;}placeTony(roofH(b2));}
  else if(b2&&roofH(b2)>h){P.s=0;}/* a taller block: climb it from here */
  else{P.x=nx;P.y=ny;BR.on=false;startFall(h,0,P.vx,P.vy,true);toast('Falling!','bad','climb',900);return;}
  FOOT.pt=(FOOT.pt||0)+dt*(P.s>.3?Math.min(P.s,5)/1.2:0);if(FOOT.pt>.33){FOOT.pt=0;FOOT.pose^=1;}}
function roofEdge(){/* the nearest point where the roof ends, for climbing back down */
  const b=BR.b,h=P.elev;let best=null;for(let k=0;k<16;k++){const a=k/16*TAU,fx=Math.sin(a),fy=-Math.cos(a);
    for(let d=.4;d<=2;d+=.2){const x=P.x+fx*d,y=P.y+fy*d,b2=inBuilding(x,y);if(!b2||roofH(b2)<h-.9){if(!best||d<best.d)best={d,fx,fy,x,y};break;}}}
  return best;}
function climbDown(){const e=roofEdge();if(!e)return;const b=BR.b;BR.on=false;
  P.x=e.x+e.fx*.36;P.y=e.y+e.fy*.36;CLIMB.on=true;CLIMB.b=b;CLIMB.y=P.elev;CLIMB.dir=-1;CLIMB.t=0;CLIMB.fx=-e.fx;CLIMB.fy=-e.fy;P.h=hAng(-e.fx,-e.fy);placeTony(CLIMB.y);}

/* ---------- falling: the longer the drop, the worse the landing ---------- */
function startFall(y,vy,vx,vz,fromRoof){FALL.on=true;FALL.y=y;FALL.vy=vy;FALL.peak=y;FALL.vx=vx||0;FALL.vy2=vz||0;BR.on=false;CLIMB.on=false;FALL.t=0;}
function groundUnder(x,y){const b=inBuilding(x,y);return b?roofH(b):0;}
function fallStep(dt){FALL.t+=dt;
  const ox=P.x,oy=P.y;let nx=P.x+FALL.vx*dt,ny=P.y+FALL.vy2*dt;
  /* walls stop sideways drift */
  const bn=inBuilding(nx,ny);if(bn&&roofH(bn)>FALL.y+.2){nx=ox;ny=oy;FALL.vx*=-.2;FALL.vy2*=-.2;}
  /* a little air control */
  const jx=input.jx||0,jy=input.jy||0;if(Math.hypot(jx,jy)>.2){const a=(CAM.free?CAM.yaw:P.h)+Math.atan2(jx,jy);FALL.vx+=Math.sin(a)*3*dt;FALL.vy2+=-Math.cos(a)*3*dt;}
  P.x=nx;P.y=ny;FALL.vy-=13*dt;FALL.y+=FALL.vy*dt;FALL.peak=Math.max(FALL.peak,FALL.y);
  const g=groundUnder(P.x,P.y);
  if(FALL.y<=g){FALL.on=false;const drop=FALL.peak-g;landFall(drop,g);return;}
  placeTony(FALL.y);P.s=Math.hypot(FALL.vx,FALL.vy2);FOOT.pose=0;}
function landFall(drop,g){
  const b=g>0?inBuilding(P.x,P.y):null;
  if(b){BR.on=true;BR.b=b;placeTony(g);}else{placeTony(0);P.elev=0;}
  P.s=0;P.vx=P.vy=0;
  if(!b&&typeof overWater==='function'&&overWater(P.x,P.y,true)){Snd.splash&&Snd.splash(Math.min(1,drop/10));if(drop>25){lfDamage(40,'fall');}return;}
  if(drop<3.2){if(drop>1)Snd.thud&&Snd.thud(.25);return;}
  Snd.thud&&Snd.thud(Math.min(1,.3+drop/15));CAM.shake=Math.max(CAM.shake||0,Math.min(2.5,drop*.12));Hap.crash&&Hap.crash();
  if(drop>=17){bleed&&bleed(P.x,P.y,1.4);toast(`Fell ${Math.round(drop)} m`,'bad','climb',1500);lfDamage(999,'fall');return;}
  const dmg=Math.round((drop-3)*8.5);bleed&&drop>7&&bleed(P.x,P.y,.8);
  LIFE.downT=Math.max(LIFE.downT||0,drop>6?2.2:drop>4.5?1.2:0);
  toast(drop>9?`Bad fall · ${Math.round(drop)} m`:`Hard landing · ${Math.round(drop)} m`,'bad','climb',1500);lfDamage(dmg,'fall');}

/* ---------- wiring: movement, contexts, drawing, and the anti-stuck rescues stand down while Tony is up high ---------- */
{const _uf=updateFoot;updateFoot=function(dt){
  if(INT.on||!FOOT.on||FOOT.ride){CLIMB.on=BR.on=FALL.on=false;return _uf(dt);}
  if(CLIMB.on){climbStep(dt);return;}
  if(FALL.on){fallStep(dt);return;}
  if(BR.on){roofStep(dt);return;}
  /* a jump from a vehicle roof, a metro deck or a stair that ends higher than 3 m still hurts */
  const e0=(P.elev||0)+(LIFE.z||0);_uf(dt);const e1=(P.elev||0)+(LIFE.z||0);
  if(e0>3.5&&e1<.3&&!(typeof METRO!=='undefined'&&METRO.ride)&&!(typeof ROOF!=='undefined'&&ROOF.a))landFall(e0,0);};}
{const _te=tonyEmbedded;tonyEmbedded=function(){if(vBusy())return false;return _te();};}
{const _fc=findContext;findContext=function(){
  if(FOOT.on&&!INT.on){
    if(FALL.on)return null;
    if(CLIMB.on)return {k:'item',it:{fn:()=>{CLIMB.on=false;P.x-=CLIMB.fx*.7;P.y-=CLIMB.fy*.7;startFall(CLIMB.y,1.5,-CLIMB.fx*2,-CLIMB.fy*2);}},label:'Let go'};
    if(BR.on){const b=BR.b;
      if(b&&doorOf(b)&&/apartment|office/.test(kindOf(b))&&Math.hypot(P.x-b.cx,P.y-b.cy)<Math.max(4,Math.sqrt(b.area||40)*.35))return {k:'item',it:{fn:()=>roofToStairs(b)},label:'Take the stairs down'};
      const e=roofEdge();if(e&&e.d<1.3)return {k:'item',it:{fn:climbDown},label:'Climb down'};
      return null;}
    const c=_fc.apply(this,arguments);if(c)return c;
    if(!(typeof SWIM!=='undefined'&&SWIM.on)&&!(typeof BOAT!=='undefined'&&BOAT.on)&&(P.elev||0)<.5&&LIFE.z<.1&&!(LIFE.downT>0)){const w=wallAhead();
      if(w&&roofH(w.b)>2.4)return {k:'item',it:{fn:()=>startClimb(w)},label:`Climb the building · ${Math.round(roofH(w.b))} m`};}
    return null;}
  return _fc.apply(this,arguments);};}
{const _dr=drawPlayerRig;drawPlayerRig=function(M,pose,wk){
  if(FOOT.on&&!INT.on){if(CLIMB.on)return _dr(M,FOOT.pose?'climb1':'climb0',null);if(FALL.on)return _dr(M,'fall',null);}
  return _dr(M,pose,wk);};}
/* the camera keeps clear of the wall Tony is climbing and looks up the building */
/* respawn or arrest resets everything */
{const _hs=hospital;hospital=function(){CLIMB.on=BR.on=FALL.on=false;P.elev=0;return _hs.apply(this,arguments);};}

/* ---------- apartment and office floors, the lift, and the roof ---------- */
function floorsOf(b){return Math.max(1,Math.min(40,Math.floor(roofH(b)/3.2)-1));}
function stairsMesh(){const mb=new MB();const Wd=INT.W,D=INT.D;const sx=Wd/2-.75,sz=D-2.2;const a=-hAng(INT.f[0],INT.f[1]);
  const at=(ix,iz,fn)=>{const p=IL(ix,iz);mb.save();mb.tr(p[0],0,p[1]);mb.rotY(a);fn(mb);mb.restore();};
  for(let i=0;i<8;i++)at(sx,sz+i*.26,m=>m.box(0,.11+i*.22,0,1.2,.22+i*.44,.26,[.7,.7,.72]));
  at(sx-.62,sz+1,m=>{m.box(0,1.75,0,.05,.05,2.3,[.4,.4,.45]);for(let i=0;i<5;i++)m.box(0,1.2+i*.12,-1+i*.5,.04,1,.04,[.4,.4,.45]);});
  at(sx,D-.08,m=>m.box(0,2.45,0,.8,.25,.03,[.15,.7,.3],1.2));
  if(INT.kind==='apartment'||INT.kind==='office')at(-1.2,D-.06,m=>{m.box(0,1.1,0,1.3,2.2,.04,[.72,.74,.78],.1);m.box(.4,1.2,-.03,.04,.4,.04,[.9,.5,.1],.8);});
  INT.obst.push([sx,sz+1,.85]);return mb.mesh();}
function addFloorItems(){const b=INT.b,top=floorsOf(b),n=INT.floor||0,Wd=INT.W,D=INT.D;const sx=Wd/2-.75,sz=D-2.2;
  INT.items=INT.items.filter(i=>!/Call the lift|Take the lift|stairs|the roof/.test(i.label));
  INT.items.push({ix:sx,iz:sz-.6,label:n<top?`Take the stairs up · floor ${n+1}`:'Take the stairs up to the roof',fn:()=>{if(n<top)goFloor(n+1);else interiorToRoof();}});
  if(n>0)INT.items.push({ix:sx-1.5,iz:sz-.2,label:`Take the stairs down · ${n===1?'lobby':'floor '+(n-1)}`,fn:()=>goFloor(n-1)});
  INT.items.push({ix:-1.2,iz:D-.8,label:n===0?`Take the lift · top floor (${top})`:'Take the lift · lobby',fn:()=>{Snd.tone([660,880],.1,'sine',.04);goFloor(n===0?top:0);}});
  if(INT.stairM)freeMesh(INT.stairM);INT.stairM=stairsMesh();}
function goFloor(n){const b=INT.b,k=INT.kind;if(!b)return;
  freeMesh(INT.mesh);freeMesh(INT.fan);INT.mesh=INT.fan=null;LIFE.seated=null;
  INT.floor=n;INT.obst=[];INT.npcs=[];INT.items=[];INT.lights=[];INT.tables=[];INT.fanAt=null;
  const r=mulberry32((hash2(Math.round(b.cx),Math.round(b.cy))+n*7919)>>>0);
  if(n===0){[INT.W,INT.D,INT.H]=k==='office'?[14,12,3.2]:[11,9,4];buildInterior(k,r,INT.posh);}
  else if(k==='apartment'){[INT.W,INT.D,INT.H]=[9,10,3];buildInterior('house',r,INT.posh);}
  else{[INT.W,INT.D,INT.H]=[14,12,3.2];buildInterior('office',r,INT.posh);}
  for(const i of INT.items)if(/almirah/i.test(i.label))i.label='Search the closet';
  addFloorItems();
  const p=IL(INT.W/2-2.2,INT.D-2.6);P.x=p[0];P.y=p[1];P.h=hAng(-INT.f[0],-INT.f[1]);P.s=0;M4.model(P.M,P.x,0,P.y,-P.h,0,0);CAM.yaw=P.h;
  Snd.tone([520,620],.08,'triangle',.03);toast(n===0?'Lobby':`Floor ${n}${n===floorsOf(b)?' · top floor':''}${k==='apartment'&&n>0?' · a flat':''}`,'',null,1400);}
function interiorToRoof(){const b=INT.b;leaveBuilding();
  let x=b.cx,y=b.cy;if(inBuilding(x,y)!==b){const p=b.pts;x=(p[0]+p[4%p.length])/2;y=(p[1]+p[5%p.length])/2;if(inBuilding(x,y)!==b){x=p[0]*.9+b.cx*.1;y=p[1]*.9+b.cy*.1;}}
  P.x=x;P.y=y;BR.on=true;BR.b=b;placeTony(roofH(b));CAM.yaw=P.h;toast(`On the roof · ${Math.round(roofH(b))} m up`,'', 'climb',1800);}
function roofToStairs(b){BR.on=false;P.elev=0;enterBuilding(b);if(INT.on)goFloor(floorsOf(b));}
{const _eb=enterBuilding;enterBuilding=function(b){_eb(b);if(!INT.on)return;INT.floor=0;if(/apartment|office/.test(INT.kind))addFloorItems();else{if(INT.stairM)freeMesh(INT.stairM);INT.stairM=null;}};}
{const _ri=renderInterior;renderInterior=function(dt){const r=_ri(dt);if(INT.stairM){try{drawLit(INT.stairM,null,{emiK:1});}catch(e){}}return r;};}
{const _ic=interiorContext;interiorContext=function(){const c=_ic.apply(this,arguments);
  if(c&&c.k==='exitb'&&(INT.floor||0)>0)return {k:'item',it:{fn:()=>goFloor(0)},label:'Leave the flat · down to the lobby'};return c;};}
{const _lb=leaveBuilding;leaveBuilding=function(){if(INT.stairM){freeMesh(INT.stairM);INT.stairM=null;}INT.floor=0;return _lb.apply(this,arguments);};}

Object.assign(window.__oosht||{},{CLIMB,BR,FALL,startClimb,wallAhead,climbDown,roofEdge,startFall,landFall,goFloor,floorsOf,interiorToRoof,roofToStairs,findContextV:()=>findContext(),updateFootV:dt=>updateFoot(dt),interiorContextV:()=>interiorContext(),enterBuildingV:b=>enterBuilding(b)});
