/* ================= WISE CITY: realistic knocks and shoves, a calmer street, metro rides, interiors you can rob ================= */

/* ---------- Tony is only "stuck" when he is actually inside a wall, tree or pillar; walking into a wall is not stuck ---------- */
function tonyEmbedded(){const x=P.x,y=P.y;if(inBuilding(x,y))return true;
  const q=[];gQuery(W.tG,x,y,3,q);for(const t of q){if(t.pole&&PDOWN.has(t.pole.key))continue;if(Math.hypot(t.x-x,t.y-y)<(t.r||.3)+.12)return true;}
  /* inside any vehicle's box counts too: parked, moving, his own bike, a work-site lorry */
  const inBox=(vx,vy,h,len,wid)=>{const dx=x-vx,dy=y-vy,fx=Math.sin(h),fy=-Math.cos(h);return Math.abs(dx*fx+dy*fy)<len/2+.1&&Math.abs(dx*Math.cos(h)+dy*Math.sin(h))<wid/2+.1;};
  const pq=[];gQuery(W.pvG||new Map(),x,y,6,pq);for(const v of pq)if(!CITY.taken.has(v.key)&&inBox(v.x,v.y,v.h,v.len,v.wid))return true;
  for(const a of agents)if(Math.abs(a.x-x)<8&&Math.abs(a.y-y)<8&&inBox(a.x,a.y,a.h,a.t.len,a.t.wid))return true;
  for(const w of CITY.works||[])if(inBox(w.x,w.y,w.h,7.6,2.4))return true;
  if(FOOT.parked&&VEH[FOOT.parked.type||P.type]){const pm=playerModel(FOOT.parked.type||P.type);if(inBox(FOOT.parked.x,FOOT.parked.y,FOOT.parked.h,pm.len||4,pm.wid||1.8))return true;}
  return false;}

/* ---------- parked vehicles have mass: a bike gets dragged along, a car gets shoved, a bus barely moves ---------- */
const PV={moving:new Set(),cool:0,scrape:0,inB:v=>!!inBuilding(v.x,v.y)};
function pvMass(v){const t=v.t||{};if(t.two)return .16;if(t.k==='auto')return .35;if(t.k==='bus'||t.k==='truck'||t.k==='tanker'||(t.len||0)>6.5)return 4;if(t.k==='suv')return 1.25;return 1;}
function myMass(){const c=(VEH[P.type]||{}).cat;return c==='two'?.2:c==='three'?.4:c==='heavy'?4:c==='posh'?1.15:1;}
function pvAxis(v){const L=v.len/2,hx=Math.sin(v.h)*L,hy=-Math.cos(v.h)*L;return [v.x-hx,v.y-hy,v.x+hx,v.y+hy];}
function closestOnSeg(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1;const t=clamp(((px-ax)*dx+(py-ay)*dy)/l2,0,1);return [ax+dx*t,ay+dy*t];}
function pvMark(v){if(v.gx==null){v.gx=Math.floor(v.x/CELL);v.gy=Math.floor(v.y/CELL);}}
function pvRegrid(v){const ix=Math.floor(v.x/CELL),iy=Math.floor(v.y/CELL);if(v.gx===ix&&v.gy===iy)return;
  if(v.gx==null)return;
  const old=W.pvG.get(ck(v.gx,v.gy));if(old){const i=old.indexOf(v);if(i>=0)old.splice(i,1);}gAdd(W.pvG,ix,iy,v);v.gx=ix;v.gy=iy;}
function pvCollide(dt){
  if(FOOT.on||FLY.on||!W.pvG)return;const fx=Math.sin(P.h),fy=-Math.cos(P.h);const m1=myMass();
  const q=[];gQuery(W.pvG,P.x,P.y,12,q);
  for(const v of q){if(CITY.taken.has(v.key)||v.len==null)continue;if(Math.hypot(v.x-P.x,v.y-P.y)>(P.len+v.len)*.5+1.5)continue;
    pvMark(v);const[ax,ay,bx,by]=pvAxis(v);let best=null;
    for(const k of[-.42,-.2,0,.2,.42]){const sx=P.x+fx*P.len*k,sy=P.y+fy*P.len*k;const cp=closestOnSeg(sx,sy,ax,ay,bx,by);const d=Math.hypot(sx-cp[0],sy-cp[1]);const pen=P.wid*.5+v.wid*.5-d;
      if(pen>0&&(!best||pen>best.pen))best={pen,sx,sy,cp,d};}
    if(!best)continue;
    let nx=(best.sx-best.cp[0])/(best.d||1),ny=(best.sy-best.cp[1])/(best.d||1);if(best.d<1e-3){nx=P.x-v.x;ny=P.y-v.y;const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;}
    const m2=pvMass(v);v.vx=v.vx||0;v.vy=v.vy||0;v.w=v.w||0;
    const pvx=fx*P.s,pvy=fy*P.s;const vrel=(pvx-v.vx)*nx+(pvy-v.vy)*ny;
    /* separate the two bodies by their masses */
    const sh=Math.min(best.pen,1.2)+.02;P.x+=nx*sh*m2/(m1+m2);P.y+=ny*sh*m2/(m1+m2);v.x-=nx*sh*m1/(m1+m2);v.y-=ny*sh*m1/(m1+m2);
    if(inBuilding(v.x,v.y)){v.x+=nx*sh*m1/(m1+m2);v.y+=ny*sh*m1/(m1+m2);P.x+=nx*sh*m1/(m1+m2);P.y+=ny*sh*m1/(m1+m2);}
    if(vrel<0){const e=v.t&&v.t.two?.05:.18;const j=-(1+e)*vrel/(1/m1+1/m2);
      const nvx=pvx+j/m1*nx,nvy=pvy+j/m1*ny;P.s=nvx*fx+nvy*fy;P.vx=fx*P.s;P.vy=fy*P.s;
      v.vx-=j/m2*nx;v.vy-=j/m2*ny;
      /* off-centre hits spin the parked vehicle */
      const rx=best.cp[0]-v.x,ry=best.cp[1]-v.y;const tq=rx*(-j*ny)-ry*(-j*nx);v.w+=tq/(m2*(v.len*v.len)/12+.2)*.6;
      const hit=-vrel;PV.moving.add(v);
      if(v.t&&v.t.two){if(hit>2&&!v.roll){v.roll=(Math.random()<.5?-1:1)*1.4;Snd.burst&&Snd.burst(.18,900,1,.3,'bandpass');}
        if(hit>4){damage(Math.min(4,hit*.3));CAM.shake=Math.max(CAM.shake,3);}if(m1<=.25&&hit>5)crash(hit,'Hit a parked bike!',4);}
      else{if(hit>2.2){CITY.alarmT=4;crash(hit*(m2>=2?1:.75),m2>=2?'Hit a parked bus!':'Hit a parked car!',hit>7?10:4);}else{Hap.rumble&&Hap.rumble();}}
      if(hit>2&&(nearCop(90)||peds.some(p=>!p.dead&&Math.hypot(p.x-v.x,p.y-v.y)<18)))crime('damage',1);}
    pvRegrid(v);}}
function pvStep(dt){
  for(const v of PV.moving){if(CITY.taken.has(v.key)){PV.moving.delete(v);continue;}
    const sp=Math.hypot(v.vx,v.vy);const fr=(v.t&&v.t.two?(v.roll?7:5):6.5)*dt;
    if(sp>fr){v.vx-=v.vx/sp*fr;v.vy-=v.vy/sp*fr;}else{v.vx=v.vy=0;}
    v.w*=Math.pow(.08,dt);
    pvMark(v);const nx=v.x+v.vx*dt,ny=v.y+v.vy*dt;
    const solid=(x,y)=>pierAt(x,y)||(!PV.inB(v)&&!!inBuilding(x,y));
    if(!solid(nx,ny)){v.x=nx;v.y=ny;}
    else{/* scrape along the wall: turn the motion until it clears, keeping only the part along the wall */
      let ok=false;const sp2=Math.hypot(v.vx,v.vy)||1;for(const a of[.26,-.26,.52,-.52,.79,-.79,1.05,-1.05,1.3,-1.3]){const c=Math.cos(a),sn=Math.sin(a);const ux=(v.vx*c-v.vy*sn)/sp2,uy=(v.vx*sn+v.vy*c)/sp2;const k=sp2*Math.cos(a)*.92;
        const tx=v.x+ux*k*dt,ty=v.y+uy*k*dt;if(!solid(tx,ty)){v.x=tx;v.y=ty;v.vx=ux*k;v.vy=uy*k;v.w=v.w*.7+(a>0?1:-1)*.4;ok=true;break;}}
      if(!ok){v.vx*=-.25;v.vy*=-.25;v.w*=.5;}}
    v.h+=v.w*dt;
    /* parked neighbours get nudged in turn */
    const q=[];gQuery(W.pvG,v.x,v.y,8,q);for(const o of q){if(o===v||CITY.taken.has(o.key))continue;const d=Math.hypot(o.x-v.x,o.y-v.y),min=(Math.min(o.len,v.len)+(o.wid+v.wid))*.33;
      if(d<min&&d>.01){pvMark(o);const nx2=(o.x-v.x)/d,ny2=(o.y-v.y)/d,push=(min-d)*.5;o.x+=nx2*push;o.y+=ny2*push;pvRegrid(o);v.x-=nx2*push;v.y-=ny2*push;const vn=(v.vx-(o.vx||0))*nx2+(v.vy-(o.vy||0))*ny2;
        if(vn>0){const m1=pvMass(v),m2=pvMass(o);const j=vn*1.1/(1/m1+1/m2);o.vx=(o.vx||0)+j/m2*nx2;o.vy=(o.vy||0)+j/m2*ny2;o.w=o.w||0;v.vx-=j/m1*nx2;v.vy-=j/m1*ny2;PV.moving.add(o);if(vn>3&&!(o.t&&o.t.two))CITY.alarmT=4;if(o.t&&o.t.two&&vn>1.5&&!o.roll)o.roll=1.4;}}}
    pvRegrid(v);
    if(Math.hypot(v.vx,v.vy)<.02&&Math.abs(v.w)<.02){v.vx=v.vy=v.w=0;PV.moving.delete(v);}}}

/* ---------- metro staircases and station footprints stop vehicles (they are concrete, not scenery) ---------- */
function carVsStations(){
  if(FOOT.on||FLY.on||!METRO.stations)return;
  for(const st of METRO.stations){if(Math.abs(st.x-P.x)>40||Math.abs(st.y-P.y)>40)continue;
    const fx=Math.sin(P.h),fy=-Math.cos(P.h);
    for(const k of[-.45,0,.45]){const sx=P.x+fx*P.len*k,sy=P.y+fy*P.len*k;const[u,v]=stLocal(st,sx,sy);const au=Math.abs(u),r=P.wid*.4;
      if(au>12.1-r&&au<14.8+r&&v>STAIR.z0-.1-r&&v<STAIR.z0+18.1+r){/* inside a staircase: push out the short way */
        const c=Math.cos(st.h),s=Math.sin(st.h);const outs=[[Math.sign(u)*(14.8+r-au),0],[-Math.sign(u)*(au-(12.1-r)),0],[0,-(v-(STAIR.z0-.1-r))],[0,STAIR.z0+18.1+r-v]];
        let bo=outs[0];for(const o of outs)if(Math.hypot(o[0],o[1])<Math.hypot(bo[0],bo[1]))bo=o;
        P.x+=bo[0]*c-bo[1]*s;P.y+=bo[0]*s+bo[1]*c;const rel=Math.abs(P.s);P.s*=-.15;P.vx=P.vy=0;P.bumped=true;if(rel>2.5)crash(rel,'Hit the metro stairs!',rel>8?20:0);else Hap.rumble&&Hap.rumble();return;}}}}

{const _upPh=updatePlayer;updatePlayer=function(dt){_upPh(dt);try{pvCollide(dt);carVsStations();}catch(e){console.error(e);}};}
{const _luPh=lifeUpdate;lifeUpdate=function(dt){_luPh(dt);try{if(state==='play')pvStep(dt);}catch(e){}};}

/* ---------- on foot: a moving car knocks Tony down instead of sweeping him along; a roof ride ends when the car moves off ---------- */
const TH={cool:0};
function trafficHitsTony(dt){
  TH.cool=Math.max(0,TH.cool-dt);
  if(!FOOT.on||FOOT.ride||INT.on||METRO.ride||(P.elev||0)>1.5||LIFE.z>.45||LIFE.dead||TH.cool>0||LIFE.downT>0)return;
  if(typeof ROOF!=='undefined'&&ROOF.a)return;
  const list=[];for(const a of agents)list.push([a,a.t.len,a.t.wid,a.v||0]);for(const c of COP.list)list.push([c,4.55,1.86,c.v||0]);
  for(const[a,len,wid,sp]of list){if(sp<3.2)continue;const dx=P.x-a.x,dy=P.y-a.y;if(dx*dx+dy*dy>(len*len+wid*wid)*.35+4)continue;
    const fx=Math.sin(a.h),fy=-Math.cos(a.h),rx=Math.cos(a.h),ry=Math.sin(a.h);const u=dx*fx+dy*fy,w=dx*rx+dy*ry;
    if(Math.abs(u)>len/2+.35||Math.abs(w)>wid/2+.35)continue;
    TH.cool=2.5;const side=w<0?-1:1;let ox=P.x,oy=P.y;
    for(const s of[side,-side]){const tx=a.x+fx*clamp(u+1.2,-len/2,len/2+1.5)+rx*s*(wid/2+1.1),ty=a.y+fy*clamp(u+1.2,-len/2,len/2+1.5)+ry*s*(wid/2+1.1);if(!inBuilding(tx,ty)){ox=tx;oy=ty;break;}}
    P.x=ox;P.y=oy;P.s=0;P.h=hAng(fx,fy)+Math.PI;LIFE.downT=Math.max(LIFE.downT||0,1.9);lfDamage(Math.min(60,6+sp*2.2),'hit');
    a.stop=Math.max(a.stop||0,3);a.v=Math.min(a.v,2);CAM.shake=Math.max(CAM.shake,8);try{Snd.thud(.7);bleed(P.x,P.y,.6);}catch(e){}
    toast('Hit by a car!','bad','tonyhit',1800);return;}}
function roofSafety(){
  if(typeof ROOF==='undefined'||!ROOF.a)return;const d=vehDims(ROOF.a);if((d.v||0)<5)return;
  const a=ROOF.a,rx=Math.cos(a.h),ry=Math.sin(a.h);roofRelease();LIFE.z=0;LIFE.vz=0;P.elev=0;
  for(const s of[1,-1]){const x=a.x+rx*s*(d.wid/2+1),y=a.y+ry*s*(d.wid/2+1);if(!inBuilding(x,y)){P.x=x;P.y=y;break;}}
  LIFE.downT=Math.max(LIFE.downT||0,1.6);lfDamage(8,'crash');toast('Thrown off the roof','bad','roofoff',1600);}
{const _ufPh=updateFoot;updateFoot=function(dt){_ufPh(dt);try{roofSafety();trafficHitsTony(dt);}catch(e){}};}

/* ---------- metro: the ride ends on the destination platform, so you walk down the stairs to the street ---------- */
metroArrive=function(){
  const R=METRO.ride;if(!R)return;const st=R.to;const c=Math.cos(st.h),s=Math.sin(st.h);const u=R.dir>0?-6.2:6.2,v=0;
  P.x=st.x+u*c-v*s;P.y=st.y+u*s+v*c;P.h=R.dir>0?st.h:st.h+Math.PI;P.s=0;P.elev=12.05;P.metroSt=st;LIFE.z=0;
  M4.model(P.M,P.x,P.elev,P.y,-P.h,0,0);
  METRO.ride=null;$('#rideBar').hidden=true;$('#footBar').hidden=false;toast(`Arrived at ${st.name} · take the stairs down to the street`,'good','marr',3200);Snd.chime();};

/* ---------- interiors: things worth stealing, and staff who fight back ---------- */
function intWitness(){return INT.npcs.some(n=>!n.down&&n.anim!=='flee');}
function stealItem(label,ix,iz,lo,hi,extra){
  INT.items.push({ix,iz,label,steal:true,fn:()=>{const amt=Math.round(lo+Math.random()*(hi-lo))*(INT.posh?2:1);profile.wallet+=amt;saveProfile();
    INT.items=INT.items.filter(i=>i.label!==label);Snd.coin&&Snd.coin();toast(`${label.replace(/^(Steal|Grab|Swipe|Pocket|Rob) (the |a )?/i,'')} · +₹${fmtINR(amt)}`,'gold','steal',1800);
    if(extra)extra();INT.stole=(INT.stole||0)+1;
    if(intWitness()){say('thief','man',true);INT.alarm=true;for(const n of INT.npcs)if(!n.down&&n.staff&&INT.fightback)n.anim='fight';else if(!n.down&&!n.staff)n.anim='flee';}}});}
{const _eb=enterBuilding;enterBuilding=function(b){_eb(b);if(!INT.on)return;const k=INT.kind,Wd=INT.W,D=INT.D;INT.stole=0;INT.alarm=false;
  INT.fightback=k==='bar'||k==='restaurant'||k==='cafe'||k==='shop';
  /* the first npc placed in shops, bars, cafes and restaurants is the staff member */
  const staff=INT.npcs.find(n=>n.anim!=='dance'&&n.anim!=='eat'&&n.anim!=='walk');if(staff)staff.staff=true;
  if(k==='bar'){for(const n of INT.npcs)if(n.anim!=='dance')n.staff=true;
    stealItem('Rob the bar till',-Wd/2+2,3,3000,9000,()=>crime('robbery',3));stealItem('Swipe a bottle of rum',-Wd/2+2,8,60,180,()=>{LIFE.drunk=Math.min(100,(LIFE.drunk||0)+20);});}
  else if(k==='shop'){stealItem('Shoplift from the shelves',-Wd/2+1.2,5,40,160);stealItem('Grab goods from the back shelf',0,D-1.3,60,220);}
  else if(k==='house'){stealItem('Steal the TV',-2.6,1.6,300,900);stealItem('Grab the jewellery box',Wd/2-.9,D-1.5,800,4000);stealItem('Pocket the laptop',2,5.5,400,1200);}
  else if(k==='restaurant'||k==='cafe'){stealItem('Pocket the tip jar',1,D-1.8,40,200);}
  else if(k==='apartment'){stealItem('Rifle through the mailboxes',-Wd/2+1,4,20,300);}
  else if(k==='office'){stealItem('Grab a laptop off a desk',0,5,500,1500);}
  else if(k==='mall'){stealItem('Shoplift from a boutique',Wd/2-4.3,7,100,500);}};}
/* staff who saw a theft or an assault come at Tony; everyone else flees */
{const _ui2=updateInterior;updateInterior=function(dt){_ui2(dt);if(!INT.on)return;const[ix,iz]=toLocal(P.x,P.y);
  for(const n of INT.npcs){if(n.down||n.anim!=='fight')continue;const dx=ix-n.ix,dz=iz-n.iz,d=Math.hypot(dx,dz)||1;n.t=(n.t||0)+dt;n.h=Math.atan2(dx,dz);
    if(d>1){n.ix=clamp(n.ix+dx/d*2.6*dt,-INT.W/2+.4,INT.W/2-.4);n.iz=clamp(n.iz+dz/d*2.6*dt,.6,INT.D-.4);n.pose=Math.floor(n.t*5)%2?'run1':'run0';}
    else{n.pose=Math.floor(n.t*2.5)%2?'punch':'pose';n.hitT=(n.hitT||0)-dt;if(n.hitT<=0){n.hitT=1.1;lfDamage(INT.kind==='bar'?9:6,'beaten');Snd.thud&&Snd.thud(.3);CAM.shake=Math.max(CAM.shake,3);}}}};}
{const _daI=doAttack;doAttack=function(){const before=INT.on?INT.npcs.filter(n=>!n.down).length:0;_daI();
  if(!INT.on)return;setTimeout(()=>{if(!INT.on)return;INT.alarm=true;for(const n of INT.npcs){if(n.down)continue;if(n.staff&&INT.fightback)n.anim='fight';}},140);};}
{const _lbI=leaveBuilding;leaveBuilding=function(){const stole=INT.stole,alarm=INT.alarm,kind=INT.kind;_lbI();INT.stole=0;INT.alarm=false;
  if(stole&&alarm&&kind!=='police'&&COP.level<2&&Math.random()<.7){forceChase(stole>1?2:1,'theft');toast('Someone called the police about the theft!','bad');}};}
/* the interior helper shows "Steal" first when you stand next to something worth taking */
{const _icS=interiorContext;interiorContext=function(){const c=_icS();if(!INT.on||LIFE.eat||(c&&c.k==='exitb'))return c;const[ix,iz]=toLocal(P.x,P.y);
  let best=null,bd=1.5;for(const it of INT.items){if(!it.steal)continue;const d=Math.hypot(it.ix-ix,it.iz-iz);if(d<bd){bd=d;best={k:'item',it,label:it.label};}}return best||c;};}

Object.assign(window.__oosht||{},{enterBuildingX:b=>enterBuilding(b),leaveBuildingX:()=>leaveBuilding(),doAttackX:()=>doAttack(),findContextX:()=>findContext(),PV,pvCollide,pvStep,tonyEmbedded,trafficHitsTony,carVsStations,metroArriveX:()=>metroArrive(),stLocal:(s,x,y)=>stLocal(s,x,y)});
