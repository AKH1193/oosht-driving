/* ================= WISE CITY: never frozen. Fixes the "stuck after a fall or a stop" bug and keeps people out of walls.
   Root cause: a crash that knocked Tony's health to 0 opened the hospital, and in the same instant the thrown-off-the-bike
   (or vehicle wrecked) code put him back on foot and switched the game back to play. He was left standing, technically dead,
   with 0 health, and a dead Tony ignores the joystick. Now the hospital always wins, and several other traps are closed ================= */

/* ---------- 1. death always reaches the hospital ---------- */
{const _gfA=goFoot;goFoot=function(why,keep){const r=_gfA(why,keep);if(LIFE.dead){state='hosp';show('hospScr');}return r;};}
function aliveCheck(){
  if(!Number.isFinite(LIFE.hp))LIFE.hp=100;if(!Number.isFinite(profile.armor))profile.armor=0;
  if(state==='play'){
    if(LIFE.dead){state='hosp';try{releaseAll();}catch(e){}show('hospScr');return;}
    if(LIFE.hp<=0){LIFE.hp=0;hospital('crash');return;}}
  if(!Number.isFinite(P.x)||!Number.isFinite(P.y)){P.x=ALIVE.lx;P.y=ALIVE.ly;P.s=0;P.vx=P.vy=0;}
  else if(state==='play'&&!inBuilding(P.x,P.y)){ALIVE.lx=P.x;ALIVE.ly=P.y;}
  if(!Number.isFinite(LIFE.downT)||LIFE.downT>3)LIFE.downT=0;}
const ALIVE={lx:0,ly:0};
setInterval(()=>{try{aliveCheck();}catch(e){}},250);
{const _luA=lifeUpdate;lifeUpdate=function(dt){_luA(dt);try{aliveCheck();}catch(e){}};}

/* ---------- 2. Tony can always step out of a tree, pole, planter, bollard or parked car he ended up overlapping ---------- */
function footDepen(){
  if(!FOOT.on||FOOT.ride||INT.on||METRO.ride||(P.elev||0)>.5||LIFE.z>.3)return;
  if(typeof ROOF!=='undefined'&&ROOF.a)return;if(typeof VAULT!=='undefined'&&VAULT.on)return;
  const q=[];gQuery(W.tG,P.x,P.y,2.5,q);
  for(const t of q){if(t.pole&&PDOWN.has(t.pole.key))continue;const R=(t.r||.3)+.23;const dx=P.x-t.x,dy=P.y-t.y,d=Math.hypot(dx,dy);
    if(d<R){const nx=d>1e-3?dx/d:Math.sin(P.h+Math.PI),ny=d>1e-3?dy/d:-Math.cos(P.h+Math.PI);const x=t.x+nx*(R+.01),y=t.y+ny*(R+.01);if(!inBuilding(x,y)){P.x=x;P.y=y;}}}
  const pq=[];gQuery(W.pvG||new Map(),P.x,P.y,4,pq);for(const v of pq)if(!CITY.taken.has(v.key))vehPush(v.x,v.y,v.h,v.len,v.wid);
  if(inBuilding(P.x,P.y)){const o=pushOutOf(P.x,P.y);P.x=o[0];P.y=o[1];}}
{const _ufA=updateFoot;updateFoot=function(dt){_ufA(dt);try{footDepen();M4.model(P.M,P.x,LIFE.z+(P.elev||0),P.y,-P.h,0,0);}catch(e){}};}

/* ---------- 3. getting out puts Tony on open ground: beside the door, the other side, behind, in front, then anywhere near ---------- */
{const _exA=exitVehicle;exitVehicle=function(){const wasFoot=FOOT.on;_exA();if(wasFoot||!FOOT.on)return;
  if(footFree(P.x,P.y))return;const pk=FOOT.parked;if(!pk){unstick();return;}
  const pm=playerModel(pk.type);const L=(pm.len||4)/2,Wd=(pm.wid||1.8)/2;const fx=Math.sin(pk.h),fy=-Math.cos(pk.h),rx=Math.cos(pk.h),ry=Math.sin(pk.h);
  for(const[u,w]of[[0,-(Wd+.7)],[0,Wd+.7],[-(L+.8),0],[L+.8,0],[0,-(Wd+1.4)],[0,Wd+1.4],[-(L+1.5),-(Wd+.5)],[-(L+1.5),Wd+.5]]){
    const x=pk.x+fx*u+rx*w,y=pk.y+fy*u+ry*w;if(footFree(x,y)){P.x=x;P.y=y;M4.model(P.M,P.x,0,P.y,-P.h,0,0);return;}}
  unstick();};}
/* thrown off a bike: land on open ground, never inside a tree, pole or wall */
{const _crA=crash;crash=function(rel,what,ra){const wasFoot=FOOT.on;_crA(rel,what,ra);if(!wasFoot&&FOOT.on&&!footFree(P.x,P.y))unstick();};}

/* ---------- 4. the stuck rescue reacts sooner and always ends with Tony able to walk ---------- */
const STK2={t:0,x:0,y:0,n:0};
{const _ufB=updateFoot;updateFoot=function(dt){_ufB(dt);
  if(!FOOT.on||FOOT.ride||INT.on||LIFE.dead||METRO.ride||state!=='play'||(typeof SIT!=='undefined'&&SIT.on)||LIFE.downT>0||(typeof VAULT!=='undefined'&&VAULT.on)){STK2.t=0;return;}
  const push=Math.hypot(input.jx||0,input.jy||0)>.3||input.gas;if(!push){STK2.t=0;return;}
  if(STK2.t===0){STK2.x=P.x;STK2.y=P.y;}STK2.t+=dt;
  if(STK2.t>1.2){const net=Math.hypot(P.x-STK2.x,P.y-STK2.y);STK2.t=0;if(net<.4&&tonyEmbedded()){STK2.n++;LIFE.z=0;LIFE.vz=0;P.elev=0;try{if(ROOF.a)roofDown(false);}catch(e){}
      if(STK2.n>=2){getUnstuck();STK2.n=0;}else unstick();}else STK2.n=0;}};}

/* ---------- 5. pedestrians never walk inside buildings ---------- */
{const _upA=updatePeds;updatePeds=function(dt){_upA(dt);
  for(let k=peds.length-1;k>=0;k--){const p=peds[k];if(p.state==='down'||!Number.isFinite(p.x))continue;if(!inBuilding(p.x,p.y))continue;
    if(p.state==='walk'&&p.s){/* the footpath here runs into a building: walk closer to the kerb */
      let off=(p.off||p.s.w.hw+1.2);let ok=false;for(let i=0;i<5;i++){off=Math.max(p.s.w.hw+.25,off-.4);const[x,y]=segPt(p.s,p.st,off*p.side);if(!inBuilding(x,y)){p.off=off;p.x=x;p.y=y;ok=true;break;}}
      if(!ok){p.dir*=-1;const o=pushOutOf(p.x,p.y);p.x=o[0];p.y=o[1];p.inB=(p.inB||0)+1;if(p.inB>20)peds.splice(k,1);}}
    else if(p.state==='static'||p.state==='idle'){peds.splice(k,1);}
    else{const o=pushOutOf(p.x,p.y);p.x=o[0];p.y=o[1];}}
  for(const c of LIFE.copPeds||[])if(c&&Number.isFinite(c.x)&&inBuilding(c.x,c.y)){const o=pushOutOf(c.x,c.y);c.x=o[0];c.y=o[1];}};}

/* ---------- 6. tidy roads: no potholes, speed breakers or water logging ---------- */
genHazards=function(){};

Object.assign(window.__oosht||{},{settings,LIFE,FOOT,STK2,footDepen,aliveCheck,crash:(a,b,c)=>crash(a,b,c),lfDamage:(a,b)=>lfDamage(a,b),goFoot:(a,b)=>goFoot(a,b),exitVehicle:()=>exitVehicle(),footFree:(x,y)=>footFree(x,y),inBuilding:(x,y)=>inBuilding(x,y),updateFoot:dt=>updateFoot(dt)});
