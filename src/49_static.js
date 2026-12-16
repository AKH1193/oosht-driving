/* ================= WISE CITY: THE STATIC. Supernatural sites (Sunken Mall Sub-Level B3, Blackwood Research Facility, the Dead-Zone
   Trailer Park, Site 69), glowing Rifts into The Static (cold fog, ash spores, black vines, no traffic, dead engines except the
   Nandi dirt bike, a low industrial hum), monsters (The Bloom, Tunnel Hounds, the Flayed hive-mind, the Sky-Shadow), Crimson
   Storms from 1 to 4 AM, radio/dashboard/GPS interference near Rifts, the Frequency Scanner and new weapons
   (shotgun, flare gun, flamethrower) ================= */
const STS=[
  {id:'mall',name:'The Sunken Mall · Sub-Level B3',lat:34.0300,lon:-118.1900,kind:'mall'},
  {id:'lab',name:'Blackwood Research Facility',lat:34.2400,lon:-118.1800,kind:'lab'},
  {id:'trailer',name:'The Dead-Zone Trailer Park',lat:34.3300,lon:-118.3600,kind:'trailer'},
  {id:'site69',name:'Site 69 · Radar Array',lat:36.2360,lon:-115.0340,kind:'radar'},
];
if(!profile.flags)profile.flags={};if(!profile.rifts)profile.rifts={};
const RIFTS=[],MON=[],FLARES=[],PICKS=[];
const STATIC={on:false,cx:0,cy:0,r:340,rift:null,leftRift:false,t:0,vines:null};
const STORM={on:false,chk:0,light:6,node:null,buzz:0,bark:0};
/* ---------- new weapons ---------- */
Object.assign(WPN,{shotgun:{name:'Shotgun',dmg:58,range:16,rate:.85,gun:'shotgun'},flare:{name:'Flare gun',dmg:14,range:32,rate:1.1,gun:'flare',fire:true},
  flamer:{name:'Flamethrower',dmg:10,range:9,rate:.08,gun:'fuel',auto:true,fire:true}});
for(const k of['shotgun','flare','flamer'])if(!WORDER.includes(k))WORDER.push(k);
for(const k of['shotgun','flare','fuel'])if(profile.inv.ammo[k]==null)profile.inv.ammo[k]=0;
{const _cw=cycleWeapon;cycleWeapon=function(back){let i=WORDER.indexOf(LIFE.cur);const n=WORDER.length;for(let k=0;k<n;k++){i=(i+(back?n-1:1))%n;const w=WORDER[i];if(hasW(w)&&(!WPN[w].gun||profile.inv.ammo[WPN[w].gun]>0||w===LIFE.cur)){LIFE.cur=w;toast(WPN[w].name,'','wpn',900);return;}}};}
const HAZ={kind:'walk',shirt:'#E8D21D',pants:'#E8D21D',cap:'#E8D21D',hoodie:true};
/* ---------- the game clock ---------- */
function gameHour(){if(settings.tod&&settings.tod!=='auto')return {dawn:6,noon:12,evening:18,night:1}[settings.tod]??12;
  try{const s=new Intl.DateTimeFormat('en-US',{hour:'numeric',hour12:false,timeZone:(currentLoc&&currentLoc.tz)||undefined}).format(new Date());return parseInt(s,10)%24;}catch(e){return new Date().getHours();}}
function stormNight(){const d=new Date();const k=d.getFullYear()*400+d.getMonth()*31+d.getDate();return ((k*2654435761)>>>0)%100<35;}

/* ---------- meshes ---------- */
function riftMesh(){if(riftMesh.m)return riftMesh.m;const mb=new MB();const n=20;
  for(let i=0;i<n;i++){const t=i/n,a=t*Math.PI;const y=1.6+Math.cos(a)*1.6,w=Math.sin(a)*(.55+((i*7)%5)*.08);mb.box(0,y,0,w*2,3.2/n+.05,.08,[1,.35,.15],1.4);mb.box(0,y,0,w*1.2,3.2/n+.05,.1,[1,.85,.6],2);}
  riftMesh.m=mb.mesh();return riftMesh.m;}
function bloomMesh(open,step){const key='b'+(open?1:0)+step;bloomMesh.c=bloomMesh.c||{};if(bloomMesh.c[key])return bloomMesh.c[key];const mb=new MB(),S=[.32,.24,.24],D=[.12,.08,.08];
  const sw=step?.35:-.35;for(const s of[-1,1]){limb(mb,[s*.16,1.25,0],[s*.2,.62,s*sw*.6],.12,S);limb(mb,[s*.2,.62,s*sw*.6],[s*.18,0,s*sw*.3],.1,S);}
  mb.tbox(0,1.2,0,.42,.26,.5,.3,.95,S);limb(mb,[0,2.1,0],[0,2.45,-.05],.12,S);
  for(const s of[-1,1]){limb(mb,[s*.26,2.05,0],[s*.5,1.3,-.35],.08,S);limb(mb,[s*.5,1.3,-.35],[s*.42,.55,-.6],.07,S);for(let f=0;f<3;f++)limb(mb,[s*.42,.55,-.6],[s*(.38+f*.05),.25,-.75],.025,D);}
  if(open){for(let i=0;i<5;i++){const a=i/5*TAU;mb.save();mb.tr(0,2.55,-.05);mb.rotY(a);mb.rotX(-1.1);mb.box(0,.32,0,.22,.65,.04,[.55,.12,.1]);mb.restore();}mb.blob(0,2.55,-.05,.16,.16,.16,[.9,.2,.1],.8);}
  else mb.blob(0,2.6,-.03,.2,.32,.2,S);
  return bloomMesh.c[key]=mb.mesh();}
function houndMesh(step){houndMesh.c=houndMesh.c||{};if(houndMesh.c[step])return houndMesh.c[step];const mb=new MB(),S=[.2,.16,.15];const sw=step?.3:-.3;
  mb.blob(0,.62,0,.28,.25,.75,S);mb.blob(0,.7,-.85,.2,.18,.28,S);for(let i=0;i<4;i++){const a=i/4*TAU;mb.save();mb.tr(0,.7,-1.08);mb.rotZ(a);mb.rotX(.9);mb.box(0,.14,0,.1,.28,.03,[.6,.15,.1]);mb.restore();}
  for(const[x,z,ph]of[[-.18,-.45,1],[.18,-.45,-1],[-.18,.5,-1],[.18,.5,1]]){limb(mb,[x,.6,z],[x,.02,z+sw*ph],.07,S);}limb(mb,[0,.62,.7],[0,.4,1.3],.05,S);
  return houndMesh.c[step]=mb.mesh();}
function trailerMesh(){if(trailerMesh.m)return trailerMesh.m;const mb=new MB();mb.box(0,1.45,0,3,2.3,9,[.82,.8,.72]);mb.box(0,1.0,0,3.02,.3,9.02,[.55,.25,.2]);mb.box(0,2.65,0,3.1,.12,9.1,[.4,.4,.42]);
  mb.box(1.52,1.6,-1.5,.04,1.0,1.2,[.25,.3,.35],.3);mb.box(1.52,1.2,2,.04,2,.9,[.45,.35,.25]);for(const z of[-3,3])mb.cyl(0,.3,z,.3,3,'x',10,[.1,.1,.1]);trailerMesh.m=mb.mesh();return trailerMesh.m;}
function dishMesh(){if(dishMesh.m)return dishMesh.m;const mb=new MB();mb.box(0,4,0,1.2,8,1.2,[.6,.6,.62]);for(let i=0;i<10;i++){const a=i/10*TAU;mb.save();mb.tr(0,9,0);mb.rotY(a);mb.rotX(-.9);mb.box(0,0,2.2,1.6,.15,4.2,[.9,.9,.92]);mb.restore();}mb.box(0,9.5,-.8,.2,.2,3,[.3,.3,.3]);dishMesh.m=mb.mesh();return dishMesh.m;}

/* ---------- building each site when Tony gets close ---------- */
function siteTick(){
  for(const s of STS){const p=ll2wSafe(s.lat,s.lon);if(!p)continue;s.wx=p[0];s.wy=p[1];
    const d=Math.hypot(p[0]-P.x,p[1]-P.y);if(s.built||d>1600)continue;
    const n=nearestSeg(p[0],p[1],700,q=>!q.w.br);if(!n.seg&&s.kind!=='radar')continue;
    let ax=p[0],ay=p[1],ox=1,oy=0;if(n.seg){const q=n.seg,dx=(q.bx-q.ax)/q.len,dy=(q.by-q.ay)/q.len,t=clamp((p[0]-q.ax)*dx+(p[1]-q.ay)*dy,0,q.len);const cx=q.ax+dx*t,cy=q.ay+dy*t;ox=-dy;oy=dx;ax=cx+ox*(q.w.hw+6);ay=cy+oy*(q.w.hw+6);if(inBuilding(ax,ay)){ox=-ox;oy=-oy;ax=cx+ox*(q.w.hw+6);ay=cy+oy*(q.w.hw+6);}}
    s.built=true;s.x=ax;s.y=ay;s.ox=ox;s.oy=oy;s.h=hAng(ox,oy);
    const mb=new MB();
    if(s.kind==='mall'){mb.save();mb.tr(ax,0,ay);mb.rotY(-s.h);mb.box(0,1.3,0,2.2,2.6,.3,[.45,.22,.12]);mb.box(0,2.85,0,2.8,.3,.4,[.3,.3,.3]);mb.box(.7,1.3,-.2,.12,.12,.1,[.7,.7,.7]);mb.restore();
      s.door={x:ax-ox*.6,y:ay-oy*.6};const rx=ax+ox*14,ry=ay+oy*14;RIFTS.push({x:rx,y:ry,site:s,big:true,active:()=>!!profile.flags.b3open});s.rift=RIFTS[RIFTS.length-1];}
    if(s.kind==='lab'){const bx=ax+ox*40,by=ay+oy*40;s.bx=bx;s.by=by;
      for(const[u,w,ww,dd,hh]of[[0,0,34,22,11],[-30,12,16,26,8],[26,-14,18,14,14]]){const cx=bx+ox*u-oy*w,cy=by+oy*u+ox*w;addBlock(cx,cy,ww,dd,hh,s.h,[.62,.62,.6]);}
      const R=70;for(let i=0;i<48;i++){const a=i/48*TAU,x=bx+Math.cos(a)*R,y=by+Math.sin(a)*R;if(Math.hypot(x-ax,y-ay)<10)continue;mb.box(x,1.6,y,.12,3.2,.12,[.5,.52,.55]);mb.box(x,3.25,y,.6,.08,.6,[.35,.35,.36]);}
      for(let i=0;i<6;i++){const a=i/6*TAU,x=bx+Math.cos(a)*55,y=by+Math.sin(a)*55;mb.box(x,3,y,.15,6,.15,[.3,.3,.32]);s.lamps=(s.lamps||[]).concat([[x,6,y]]);}
      const nx=bx+ox*-22,ny=by+oy*-22;RIFTS.push({x:nx,y:ny,site:s,big:true,active:()=>true});s.rift=RIFTS[RIFTS.length-1];s.R=R;
      s.grid={x:bx-oy*20+ox*-6,y:by+ox*20+oy*-6};mb.box(s.grid.x,1,s.grid.y,1.6,2,.8,[.3,.35,.3]);mb.box(s.grid.x,1.6,s.grid.y-.41,.6,.4,.04,[.9,.2,.1],.8);
      PICKS.push({x:bx-oy*-18,y:by+ox*-18,w:'shotgun',label:'Take the shotgun',ammo:24,site:s});
      for(let k=0;k<3;k++)spawnGuard(bx+Math.cos(k*2.1)*30,by+Math.sin(k*2.1)*30,bx,by,30);}
    if(s.kind==='trailer'){for(let i=0;i<7;i++){const a=i/7*TAU,r=18+(i%2)*10;s.tr=(s.tr||[]).concat([{x:ax+ox*30+Math.cos(a)*r,y:ay+oy*30+Math.sin(a)*r,h:a+1}]);}
      s.lamps=[];for(let i=0;i<4;i++){const x=ax+ox*(8+i*14)-oy*6,y=ay+oy*(8+i*14)+ox*6;mb.box(x,3,y,.14,6,.14,[.35,.35,.36]);s.lamps.push([x,6,y]);}
      RIFTS.push({x:ax+ox*95,y:ay+oy*95,site:s,big:true,active:()=>{const h=gameHour();return h===0||STORM.on;}});s.rift=RIFTS[RIFTS.length-1];
      PICKS.push({x:s.tr[0].x+2,y:s.tr[0].y,w:'scanner',label:'Take the Frequency Scanner',site:s});PICKS.push({x:s.tr[1].x+2,y:s.tr[1].y,w:'flare',label:'Take the flare gun',ammo:10,site:s});}
    if(s.kind==='radar'){s.dishes=[];for(let i=0;i<3;i++)s.dishes.push({x:ax+ox*(40+i*22)-oy*10,y:ay+oy*(40+i*22)+ox*10,a:i});addBlock(ax+ox*30+oy*24,ay+oy*30-ox*24,20,12,5,s.h,[.55,.55,.5]);
      PICKS.push({x:ax+ox*24+oy*14,y:ay+oy*24-ox*14,w:'flamer',label:'Take the experimental flamethrower',ammo:400,site:s});
      for(let k=0;k<2;k++)spawnGuard(ax+ox*40,ay+oy*40,ax+ox*40,ay+oy*40,25);}
    s.mesh=mb.mesh();toast(`${s.name}`,'gold','site',3000);}
}
function addBlock(cx,cy,w,d,h,ang,col){const c=Math.cos(-ang),sn=Math.sin(-ang),pts=[];for(const[u,v]of[[-1,-1],[1,-1],[1,1],[-1,1]])pts.push(cx+u*w/2*c+v*d/2*sn,cy-u*w/2*sn+v*d/2*c);
  let a=1e9,b=1e9,e=-1e9,f=-1e9;for(let i=0;i<8;i+=2){a=Math.min(a,pts[i]);e=Math.max(e,pts[i]);b=Math.min(b,pts[i+1]);f=Math.max(f,pts[i+1]);}
  const kb={pts,minx:a,miny:b,maxx:e,maxy:f,cx,cy,h,area:w*d,col,tank:false,_q:0,kiosk:true};W.bld.push(kb);gAddBox(W.bG,a,b,e,f,kb);try{clearChunks();}catch(_){}}
function spawnGuard(x,y,cx,cy,r){const p=misPed(HAZ,x,y,{state:'mis',armed:true,guard:{cx,cy,r,a:Math.atan2(y-cy,x-cx),dir:1},hazmat:true,hp:120});return p;}

/* ---------- hidden rifts (anomalies to seal with the scanner) ---------- */
let HIDDEN=[];
function buildHidden(){HIDDEN=[];const cand=W.segs.filter(s=>s.len>40&&!s.w.br&&((Math.round(s.ax)*73856093^Math.round(s.ay)*19349663)>>>0)%61===0).slice(0,400);
  for(const s of cand){const[x,y]=segPt(s,s.len*.5,s.w.hw+4);if(inBuilding(x,y))continue;if(HIDDEN.some(h=>Math.hypot(h.x-x,h.y-y)<700))continue;HIDDEN.push({x,y,key:Math.round(x/5)+','+Math.round(y/5)});if(HIDDEN.length>=8)break;}}

/* ---------- The Static ---------- */
function enterStatic(r){Object.assign(STATIC,{on:true,cx:r.x,cy:r.y,rift:r,leftRift:false,t:0});staticFx(true);staticAudio(true);
  agents.length=0;for(let i=peds.length-1;i>=0;i--)if(!peds[i].hazmat)peds.splice(i,1);
  buildVines();toast('You stepped into The Static. Find the Rift to get back. Engines won\'t start here, except the Nandi dirt bike','bad','static',6000);try{Snd.burst(.8,300,1.5,.5);}catch(e){}
  for(let k=0;k<4;k++)spawnMon('hound',r.x+Math.cos(k)*90,r.y+Math.sin(k)*90);spawnMon('bloom',r.x-120,r.y+60);}
function exitStatic(){STATIC.on=false;staticFx(false);staticAudio(false);for(let i=MON.length-1;i>=0;i--)if(MON[i].st)MON.splice(i,1);STATIC.vines=null;toast('Back in the real world','good','static',2500);try{Snd.burst(.6,500,1.2,.4);}catch(e){}}
function buildVines(){const mb=new MB(),g=mulberry32(Math.round(STATIC.cx*3+STATIC.cy));const V=[.05,.04,.05];
  for(let i=0;i<140;i++){const a=g()*TAU,r=8+g()*STATIC.r;let x=STATIC.cx+Math.cos(a)*r,y=STATIC.cy+Math.sin(a)*r;let h=g()*TAU;
    for(let k=0;k<7;k++){const nx=x+Math.sin(h)*2.4,ny=y-Math.cos(h)*2.4;limb(mb,[x,.06,y],[nx,.06+g()*.1,ny],.14+g()*.12,V);x=nx;y=ny;h+=(g()-.5)*1.4;}}
  const tmp=[];gQuery(W.bG,STATIC.cx,STATIC.cy,STATIC.r,tmp);for(const b of tmp.slice(0,60)){if(b.hide)continue;const p=b.pts;for(let i=0;i<p.length&&i<8;i+=2){const x=p[i],y=p[i+1];let z=0;let xx=x,yy=y;
    for(let k=0;k<5;k++){const nz=z+(b.h||8)/5;limb(mb,[xx,z,yy],[xx+(g()-.5)*.8,nz,yy+(g()-.5)*.8],.18,V);z=nz;}}}
  STATIC.vines=mb.mesh();}
function staticFx(on){let e=$('#staticFx');if(!e){e=document.createElement('div');e.id='staticFx';e.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:4;opacity:0;transition:opacity 1.2s;mix-blend-mode:multiply';
    const c=document.createElement('canvas');c.id='sporeC';c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:5;opacity:0;transition:opacity 1.2s';document.body.appendChild(e);document.body.appendChild(c);}
  e.style.background='radial-gradient(ellipse at center, rgba(150,170,195,.55) 0%, rgba(70,85,110,.85) 100%)';e.style.opacity=on?1:0;$('#sporeC').style.opacity=on?1:0;}
const SPORE={p:[]};
function sporeTick(dt){const c=$('#sporeC');if(!c||!STATIC.on)return;if(c.width!==innerWidth){c.width=innerWidth;c.height=innerHeight;}const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);
  if(SPORE.p.length<90)SPORE.p.push({x:Math.random()*c.width,y:Math.random()*c.height,r:1+Math.random()*2.5,v:6+Math.random()*16,w:Math.random()*6});
  x.fillStyle='rgba(225,230,240,.7)';for(const s of SPORE.p){s.y-=s.v*dt*.4;s.x+=Math.sin((s.w+=dt))*10*dt;if(s.y<-5){s.y=c.height+5;s.x=Math.random()*c.width;}x.beginPath();x.arc(s.x,s.y,s.r,0,TAU);x.fill();}}
const SAUD={nodes:null,click:0};
function staticAudio(on){const c=Snd.ctx;if(!c)return;
  if(on&&!SAUD.nodes){const g=c.createGain();g.gain.value=0;g.connect(c.destination);const o=c.createOscillator();o.type='sawtooth';o.frequency.value=46;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=180;o.connect(f);f.connect(g);o.start();
    const o2=c.createOscillator();o2.type='sine';o2.frequency.value=55.3;o2.connect(g);o2.start();SAUD.nodes={g,o,o2};}
  if(SAUD.nodes)SAUD.nodes.g.gain.setTargetAtTime(on?.09*(settings.sound?1:0):0,c.currentTime,.8);
  try{if(typeof MUS!=='undefined'&&MUS.bus){if(on)MUS.bus.gain.setTargetAtTime(0,c.currentTime,.3);else if(typeof RADIO!=='undefined'&&RADIO.on>=0)MUS.bus.gain.setTargetAtTime(RADIO.vol||.3,c.currentTime,.5);}}catch(e){}}
function staticSounds(dt){if(!STATIC.on&&!STORM.on)return;SAUD.click-=dt;if(SAUD.click<=0){SAUD.click=1.5+Math.random()*4;if(!settings.sound)return;
  const r=Math.random();if(r<.5){for(let i=0;i<3;i++)setTimeout(()=>Snd.tone([140+Math.random()*60],.025,'square',.06),i*90);}else if(r<.8){Snd.tone([220*Math.pow(2,Math.floor(Math.random()*7)/12)],.6,'sawtooth',.03,.97);}else Snd.burst&&Snd.burst(.5,200,1,.06);}}
{const _wf=wxFrame;wxFrame=function(){_wf();if(STATIC.on){FU.fogCol=[.42,.47,.55].map(v=>v*(1-TOD.night*.6));FU.sky=[.35,.4,.48].map(v=>v*(1-TOD.night*.6));FU.fog=[18,140];FU.sunCol=FU.sunCol.map(v=>v*.35);}
  else if(STORM.on){FU.fogCol=mixv(FU.fogCol,[.22,.03,.04],.7);FU.sky=mixv(FU.sky,[.3,.03,.05],.75);FU.fog=[FU.fog[0]*.6,FU.fog[1]*.6];}
  if(WX.flash>0&&(STATIC.on||STORM.on)){const f=WX.flash;FU.sky=FU.sky.map((v,i)=>v+f*(i===0?.9:.15));}};}
{const _ws=wxSky;wxSky=function(){const r=_ws();if(STATIC.on)return [[.3,.34,.42],[.42,.46,.54],[.3,.32,.36]];if(STORM.on){const f=WX.flash;return [[.18+f,.02,.04],[.35+f,.05,.06],[.15,.04,.05]];}return r;};}

/* ---------- monsters ---------- */
function spawnMon(kind,x,y,o){let q=[x,y];for(let k=0;k<8&&inBuilding(q[0],q[1]);k++)q=[x+(Math.random()-.5)*20,y+(Math.random()-.5)*20];
  const m=Object.assign({kind,x:q[0],y:q[1],h:Math.random()*TAU,hp:kind==='bloom'?600:70,t:0,atk:0,pose:0,pt:0,st:STATIC.on,down:0,flee:0},o||{});MON.push(m);return m;}
function monTick(dt){
  for(let i=MON.length-1;i>=0;i--){const m=MON[i];m.t+=dt;if(m.dead){m.dt=(m.dt||0)+dt;if(m.dt>8)MON.splice(i,1);continue;}
    const dx=P.x-m.x,dy=P.y-m.y,d=Math.hypot(dx,dy);if(d>(STATIC.on?STATIC.r*2:450)){MON.splice(i,1);continue;}
    let tx=P.x,ty=P.y,sp=m.kind==='bloom'?(d<14?9:5):8.5;
    const fl=FLARES.find(f=>Math.hypot(f.x-m.x,f.y-m.y)<14);if(m.kind==='hound'&&(fl||m.flee>0)){m.flee-=dt;const fx=fl?fl.x:P.x,fy=fl?fl.y:P.y;tx=m.x+(m.x-fx);ty=m.y+(m.y-fy);sp=7;}
    if(m.cling){if(FOOT.on){m.cling=false;}else{m.x=P.x;m.y=P.y;P.cond=Math.max(0,P.cond-dt*4);if(Math.abs(P.steer||0)>.5&&Math.abs(P.s)>12){m.shake=(m.shake||0)+dt;if(m.shake>1){m.cling=false;m.hp-=30;m.x+=Math.cos(P.h)*3;m.y+=Math.sin(P.h)*3;toast('Shook it off!','good','hound',1500);}}continue;}}
    const tdx=tx-m.x,tdy=ty-m.y,td=Math.hypot(tdx,tdy)||1;const reach=m.kind==='bloom'?2.2:1.5;
    if(d>reach||m.flee>0||fl){const nx=m.x+tdx/td*sp*dt,ny=m.y+tdy/td*sp*dt;if(!inBuilding(nx,ny)){m.x=nx;m.y=ny;}else{const a=Math.atan2(tdy,tdx)+(i%2?1.2:-1.2);const ax=m.x+Math.cos(a)*sp*dt,ay=m.y+Math.sin(a)*sp*dt;if(!inBuilding(ax,ay)){m.x=ax;m.y=ay;}}m.h=hAng(tdx,tdy);m.pt+=dt;if(m.pt>(m.kind==='bloom'?.35:.14)){m.pt=0;m.pose^=1;}}
    m.atk-=dt;
    if(d<=reach+.2&&m.atk<=0&&state==='play'){m.atk=m.kind==='bloom'?1.4:.8;
      if(FOOT.on)lfDamage(m.kind==='bloom'?24:9,'monster');else if(m.kind==='hound'){m.cling=true;toast('A hound leapt onto your car! Swerve hard to shake it off','bad','hound',2500);}else{P.cond=Math.max(0,P.cond-12);CAM.shake=4;}
      try{Snd.tone([m.kind==='bloom'?80:300],.15,'sawtooth',.1,.6);}catch(e){}}
    /* run them over */
    if(!FOOT.on&&Math.abs(P.s)>8&&d<2.2&&!m.cling){hurtMon(m,Math.abs(P.s)*(m.kind==='bloom'?2:6),'ram');}}
  for(let i=FLARES.length-1;i>=0;i--){FLARES[i].t-=dt;if(FLARES[i].t<=0)FLARES.splice(i,1);}}
function hurtMon(m,dmg,how){const w=WPN[LIFE.cur]||{};const fire=how!=='ram'&&w.fire;
  let k=1;if(m.kind==='bloom')k=fire?3:how==='gun'?.15:how==='ram'?.5:.3;if(m.kind==='hound'&&LIFE.cur==='shotgun'&&how==='gun')k=2;
  if(m.kind==='hound'&&LIFE.cur==='flare')m.flee=6;
  m.hp-=dmg*k;spark(m.x,1.2,m.y,fire?[1,.5,.1]:[.6,.1,.1]);
  if(m.hp<=0&&!m.dead){m.dead=true;profile.wallet+=m.kind==='bloom'?5000:300;saveProfile();toast(m.kind==='bloom'?'The Bloom is down! +$5,000':'Hound down · +$300','gold','mon',2200);}
  else if(m.kind==='bloom'&&how==='gun'&&!fire&&Math.random()<.25)toast('Bullets barely hurt it. Use fire','bad','bloomtip',3000);}
{const _lt=lfTargets;lfTargets=function(){const out=_lt();for(const m of MON)if(!m.dead)out.push({k:'mon',o:m,x:m.x,y:m.y,r:m.kind==='bloom'?.5:.4,h:m.kind==='bloom'?1.8:.6});
  if(STORM.node&&!STORM.node.dead)out.push({k:'node',o:STORM.node,x:STORM.node.x,y:STORM.node.y,r:.8,h:1.5});return out;};}
{const _dh=dealHit;dealHit=function(t,dmg,how){if(t.k==='mon'){hurtMon(t.o,dmg,how);return;}if(t.k==='node'){hitNode(dmg);return;}return _dh(t,dmg,how);};}
{const _da=doAttack;doAttack=function(){const k=LIFE.cur,w=WPN[k];_da();
  if(w&&w.gun){const fx=Math.sin(P.h),fy=-Math.cos(P.h);
    if(k==='flamer'){for(let i=0;i<7;i++){const d=1.5+i*1.1,j=(Math.random()-.5)*.35*d;LIFE.fx.push({k:'spark',p:[P.x+fx*d-fy*j,1.15+Math.random()*.4,P.y+fy*d+fx*j],t:.18,c:[1,.45+Math.random()*.3,.08]});}
      for(const m of MON)if(!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<9&&Math.abs(angDiff(P.h,hAng(m.x-P.x,m.y-P.y)))<.5)hurtMon(m,w.dmg,'gun');}
    if(k==='flare'){FLARES.push({x:P.x+fx*18,y:P.y+fy*18,t:20});}
    if(k==='shotgun'){for(const m of MON)if(!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<12&&Math.abs(angDiff(P.h,hAng(m.x-P.x,m.y-P.y)))<.35)hurtMon(m,w.dmg*.5,'gun');}
    /* an unsuppressed gun in the woods at night calls The Bloom */
    if(k!=='flamer'&&TOD.night>.5&&inWoods(P.x,P.y)&&!MON.some(m=>m.kind==='bloom'&&!m.dead)&&(GT-(doAttack.bt||-999))>90){doAttack.bt=GT;const a=Math.random()*TAU;spawnMon('bloom',P.x+Math.cos(a)*75,P.y+Math.sin(a)*75);toast('Something in the trees heard that…','bad','bloom',3500);}}};}
function inWoods(x,y){if(STS[1].built&&Math.hypot(x-STS[1].x,y-STS[1].y)<900)return true;for(const a of W.areas){if((a.kind==='wood'||a.kind==='park')&&a.pts.length>=6&&Math.abs(a.pts[0]-x)<1500&&inPoly(x,y,a.pts))return true;}return false;}

/* ---------- Crimson Storms, the Flayed, Rift Nodes, the Sky-Shadow ---------- */
const FLAYED=[];
function stormTick(dt){STORM.chk-=dt;if(STORM.chk<=0){STORM.chk=3;const h=gameHour();const on=h>=1&&h<4&&stormNight()&&!STATIC.on;
    if(on&&!STORM.on){STORM.on=true;toast('A Crimson Storm rolls in. Blackout. Stay off the streets','bad','storm',6000);}
    if(!on&&STORM.on){STORM.on=false;cureFlayed();STORM.node=null;toast('The Crimson Storm passes','good','storm',3000);}}
  if(!STORM.on)return;
  if((STORM.light-=dt)<=0){STORM.light=4+Math.random()*7;WX.flash=1;setTimeout(()=>{try{Snd.thunder?Snd.thunder():Snd.burst(1.2,120,1.4,.5);}catch(e){}},300+Math.random()*900);
    if(skyShadowNear()){const a=Math.random()*TAU,r=4+Math.random()*30;const x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;LIFE.fx.push({k:'boom',p:[x,1,y],t:.5});if(r<7)lfDamage(30,'lightning');if(Math.random()<.5)for(let k=0;k<2;k++)spawnMon('hound',x+k*3,y);}}
  if((STORM.bark-=dt)<=0){STORM.bark=6+Math.random()*10;try{Snd.bark();}catch(e){}}
  if((STORM.buzz-=dt)<=0){STORM.buzz=2+Math.random()*3;try{Snd.tone([120],.4,'sawtooth',.025,1);}catch(e){}}
  /* the hive mind takes ordinary people */
  if(FLAYED.length<8&&Math.random()<dt*.8){const p=peds.find(q=>!q.mis&&!q.dead&&q.state!=='down'&&Math.hypot(q.x-P.x,q.y-P.y)<45);if(p){peds.splice(peds.indexOf(p),1);p.flayed=true;p.hp=90;FLAYED.push(p);
    if(!STORM.node||STORM.node.dead){const a=Math.random()*TAU;let x=P.x+Math.cos(a)*90,y=P.y+Math.sin(a)*90;const n=nearestSeg(x,y,120,()=>true);if(n.seg){[x,y]=segPt(n.seg,n.seg.len*.5,n.seg.w.hw+3);}STORM.node={x,y,hp:5,dead:false};toast('Their eyes went black. Destroy the pulsing Rift Node to snap them out of it','bad','flayed',5000);}}}
  if(Math.random()<dt/90&&inWoods(P.x,P.y)&&!MON.some(m=>m.kind==='bloom'&&!m.dead)){const a=Math.random()*TAU;spawnMon('bloom',P.x+Math.cos(a)*80,P.y+Math.sin(a)*80);toast('The Bloom has crossed over','bad','bloom',3500);}}
function flayedTick(dt){for(const p of FLAYED){if(p.koT>0){p.koT-=dt;p.state='down';if(p.koT<=0){p.state='walk';p.hp=60;}continue;}
  const dx=P.x-p.x,dy=P.y-p.y,d=Math.hypot(dx,dy)||1;const tx=FLAYED[0];const hx=dx/d,hy=dy/d;if(d>1.1){const nx=p.x+hx*2.3*dt,ny=p.y+hy*2.3*dt;if(!inBuilding(nx,ny)){p.x=nx;p.y=ny;}}
  p.h=hAng(hx,hy);p.pt=(p.pt||0)+dt;if(p.pt>.3){p.pt=0;p.pose^=1;}p.rp=d>1.1?(p.pose?'walk1':'walk0'):'punch';p.state='walk';
  p.atk=(p.atk||0)-dt;if(d<1.3&&p.atk<=0&&FOOT.on){p.atk=1.1;lfDamage(7,'beaten');}}}
{const _up=updatePeds;updatePeds=function(dt){_up(dt);try{flayedTick(dt);}catch(e){}};}
{const _hp=hurtPed;hurtPed=function(p,dmg,nx,ny,how){if(p.flayed){p.hp-=dmg*.6;spark(p.x,1.1,p.y,[.2,.05,.05]);if(p.hp<=0){p.koT=5;p.hp=0;}return;}return _hp(p,dmg,nx,ny,how);};}
{const _lt2=lfTargets;lfTargets=function(){const out=_lt2();for(const p of FLAYED)if(!(p.koT>0))out.push({k:'ped',o:p,x:p.x,y:p.y,r:.3,h:1.1});return out;};}
function hitNode(dmg){const n=STORM.node;if(!n||n.dead)return;n.hp-=1;spark(n.x,1.5,n.y,[1,.3,.2]);if(n.hp<=0){n.dead=true;cureFlayed();profile.wallet+=2000;saveProfile();toast('Rift Node destroyed. The Flayed snap out of it · +$2,000','gold','node',3500);}}
function cureFlayed(){for(const p of FLAYED){p.flayed=false;p.koT=0;p.state='flee';p.fx=P.x;p.fy=P.y;p.t=0;p.run=true;peds.push(p);}FLAYED.length=0;}
function skyShadowNear(){if(profile.flags.gridOff===new Date().toDateString())return false;for(const s of[STS[1],STS[3]]){if(s.wx!=null&&Math.hypot(s.wx-P.x,s.wy-P.y)<3000)return true;}return false;}
function shadowTex(){return textTex('skyshadow',(c,w,h)=>{c.fillStyle='rgba(0,0,0,0)';c.clearRect(0,0,w,h);c.strokeStyle='rgba(8,2,4,.92)';c.fillStyle='rgba(8,2,4,.92)';c.lineCap='round';
  c.beginPath();c.ellipse(w/2,h*.28,w*.08,h*.1,0,0,TAU);c.fill();for(let i=0;i<8;i++){const s=i<4?-1:1,k=i%4;c.lineWidth=10-k;c.beginPath();c.moveTo(w/2,h*.3);const mx=w/2+s*(w*.15+k*w*.06),my=h*(.15+k*.05);const ex=w/2+s*(w*.22+k*w*.07),ey=h*(.85+((k*13)%7)*.02);c.quadraticCurveTo(mx,my,ex,ey);c.stroke();}},512,512);}

/* ---------- interactions: doors, switches, pickups, rifts ---------- */
{const _fc=findContext;findContext=function(){
  if(FOOT.on&&!FOOT.ride&&state==='play'){
    const m=STS[0];if(m.built&&!profile.flags.b3open&&Math.hypot(m.door.x-P.x,m.door.y-P.y)<3)return {k:'item',it:{fn:()=>{profile.flags.b3open=true;saveProfile();toast('The rusted door grinds open. Sub-Level B3 glows red below','bad','b3',4000);
      for(let k=0;k<3;k++)spawnGuard(m.rift.x+Math.cos(k*2)*10,m.rift.y+Math.sin(k*2)*10,m.rift.x,m.rift.y,10).state='hostile';for(let k=0;k<3;k++)spawnMon('hound',m.rift.x+k*2,m.rift.y+4);}},label:'Force the rusted maintenance door'};
    const l=STS[1];if(l.built&&l.grid&&Math.hypot(l.grid.x-P.x,l.grid.y-P.y)<2.5)return {k:'item',it:{fn:()=>{profile.flags.gridOff=new Date().toDateString();saveProfile();toast('Blackwood\'s power grid is down. The Sky-Shadow fades from the storm tonight','gold','grid',4500);}},label:'Shut down the lab\'s power grid'};
    for(const q of PICKS){if(q.got||Math.hypot(q.x-P.x,q.y-P.y)>2.5)continue;return {k:'item',it:{fn:()=>{q.got=true;if(q.w==='scanner'){profile.flags.scanner=true;toast('Frequency Scanner: it beeps faster near hidden Rifts','gold','pick',4000);}
      else{profile.inv[q.w]=1;const am=WPN[q.w].gun;profile.inv.ammo[am]=(profile.inv.ammo[am]||0)+(q.ammo||10);LIFE.cur=q.w;toast(`${WPN[q.w].name} · ${q.w==='flamer'?'fire hurts The Bloom':q.w==='shotgun'?'best against Tunnel Hounds':'flares scare the Hounds off'}`,'gold','pick',4000);}saveProfile();}},label:q.label};}
    for(const h of HIDDEN){if(profile.rifts[h.key]||Math.hypot(h.x-P.x,h.y-P.y)>3)continue;return {k:'item',it:{fn:()=>{profile.rifts[h.key]=1;profile.wallet+=1000;saveProfile();Snd.chime();toast(`Hidden Rift sealed · +$1,000 (${Object.keys(profile.rifts).length} sealed)`,'gold','rift',3000);}},label:'Seal the hidden Rift'};}}
  return _fc();};}
function riftTick(dt){const onFootOrBike=FOOT.on||P.type==='nandi';
  for(const r of RIFTS){if(!r.active())continue;const d=Math.hypot(r.x-P.x,r.y-P.y);
    if(STATIC.on&&r===STATIC.rift){if(d>6)STATIC.leftRift=true;if(d<1.6&&STATIC.leftRift&&onFootOrBike){exitStatic();return;}}
    else if(!STATIC.on&&d<1.6&&onFootOrBike&&state==='play'){enterStatic(r);return;}}
  if(STATIC.on){const d=Math.hypot(P.x-STATIC.cx,P.y-STATIC.cy);if(d>STATIC.r){const k=(STATIC.r-1)/d;P.x=STATIC.cx+(P.x-STATIC.cx)*k;P.y=STATIC.cy+(P.y-STATIC.cy)*k;P.s*=.3;toast('The Static pulls you back. Find the Rift to get out','bad','pull',2500);}
    if(!FOOT.on&&P.type!=='nandi'){input.gas=false;P.s*=Math.pow(.3,dt);if(!STATIC.warned){STATIC.warned=1;toast('The engine died. Only the Nandi 450 ADV dirt bike runs in The Static','bad','dead',4000);}}
    agents.length=0;STATIC.t+=dt;if(MON.filter(m=>!m.dead&&m.st).length<3&&Math.random()<dt*.15){const a=Math.random()*TAU;spawnMon('hound',P.x+Math.cos(a)*70,P.y+Math.sin(a)*70);}}}
/* the trailer park: buzzing lights and dying engines */
const TP={t:0,dead:0};
function trailerTick(dt){const s=STS[2];if(!s.built)return;const d=Math.hypot(s.x-P.x,s.y-P.y);if(d>260)return;
  if(!FOOT.on&&TP.dead<=0&&Math.random()<dt*.08){TP.dead=3+Math.random()*3;toast('Your engine just… died','bad','tp',2500);try{Snd.stopEngine();}catch(e){}}
  if(TP.dead>0){TP.dead-=dt;input.gas=false;P.s*=Math.pow(.4,dt);if(TP.dead<=0&&!FOOT.on){try{Snd.startEngine(VEH[P.type].engine,P.type);}catch(e){}}}
  if((TP.t-=dt)<=0){TP.t=1.5+Math.random()*2;try{Snd.tone([118],.5,'sawtooth',.02,1);}catch(e){}}}

/* ---------- interference near active Rifts, and the scanner ---------- */
const INTF={on:false};
function interferenceTick(){let near=1e9;for(const r of RIFTS)if(r.active())near=Math.min(near,Math.hypot(r.x-P.x,r.y-P.y));
  const on=near<200&&!STATIC.on;const hud=$('#hud'),mini=$('#mini');
  if(on){if(hud)hud.style.opacity=(.55+Math.random()*.45).toFixed(2);if(mini)mini.style.transform=`rotate(${(Math.random()*360)|0}deg)`;
    if(!INTF.on){INTF.on=true;try{if(MUS.bus)MUS.bus.gain.setTargetAtTime(0,Snd.ctx.currentTime,.1);}catch(e){}}if(Math.random()<.1)try{Snd.burst(.15,2500,.5,.05,'bandpass');}catch(e){}}
  else if(INTF.on){INTF.on=false;if(hud)hud.style.opacity='';if(mini)mini.style.transform='';try{if(RADIO.on>=0&&MUS.bus)MUS.bus.gain.setTargetAtTime(RADIO.vol||.3,Snd.ctx.currentTime,.4);}catch(e){}}}
const SCAN={beep:0,el:null};
function scannerTick(dt){if(!profile.flags.scanner||state!=='play'){if(SCAN.el)SCAN.el.hidden=true;return;}
  if(!SCAN.el){const e=document.createElement('div');e.id='scanner';e.style.cssText='position:absolute;left:50%;top:calc(64px + env(safe-area-inset-top,0px));transform:translateX(-50%);padding:5px 12px;border-radius:10px;background:rgba(8,14,12,.65);color:#7CFFB2;font:700 12px "Courier New",monospace;letter-spacing:.08em;pointer-events:none;border:1px solid rgba(124,255,178,.4)';($('#hud')||document.body).appendChild(e);SCAN.el=e;}
  let best=1e9;for(const h of HIDDEN)if(!profile.rifts[h.key])best=Math.min(best,Math.hypot(h.x-P.x,h.y-P.y));for(const r of RIFTS)best=Math.min(best,Math.hypot(r.x-P.x,r.y-P.y));
  const s69=STS[3];if(s69.wx!=null&&Math.hypot(s69.wx-P.x,s69.wy-P.y)<2500)best=Math.min(best,20+Math.random()*400);
  const k=best>2000?0:Math.round((1-best/2000)*8);SCAN.el.hidden=false;SCAN.el.textContent=`SCANNER ${'▮'.repeat(k)}${'▯'.repeat(8-k)} ${best>2000?'no signal':Math.round(best)+' m'}`;
  SCAN.beep-=dt;if(k>0&&SCAN.beep<=0){SCAN.beep=Math.max(.12,best/600);if(settings.sound)Snd.tone([1200+k*60],.04,'square',.04);}}

/* ---------- drawing ---------- */
function drawStatic(night,ex,ez){
  for(const s of STS){if(!s.built||Math.hypot(s.x-ex,s.y-ez)>900)continue;drawLit(s.mesh,null,{emiK:.35+night*.6});
    if(s.tr)for(const t of s.tr){M4.model(TM,t.x,0,t.y,-t.h,0,0);drawLit(trailerMesh(),TM,{emiK:.3+night*.5});}
    if(s.dishes)for(const d of s.dishes){M4.model(TM,d.x,0,d.y,-(GT*.4+d.a),0,0);drawLit(dishMesh(),TM,{emiK:.35+night*.5});}
    if(s.lamps)for(const l of s.lamps){if(Math.random()<.85)DGr.bill(l[0],l[1],l[2],2.2,[1,.85,.6],CAM.right);}}
  for(const r of RIFTS){if(!r.active()||Math.hypot(r.x-ex,r.y-ez)>600)continue;const pul=1+Math.sin(GT*4)*.06;M4.model(TM,r.x,0,r.y,-(CAM.yaw||0),0,0,pul*(r.big?1.4:1));drawLit(riftMesh(),TM,{emiK:1.6});DGr.bill(r.x,1.8,r.y,6,[1,.3,.1],CAM.right);}
  for(const h of HIDDEN){if(profile.rifts[h.key]||Math.hypot(h.x-ex,h.y-ez)>70)continue;M4.model(TM,h.x,0,h.y,-(CAM.yaw||0),0,0,.45);drawLit(riftMesh(),TM,{emiK:1.2});}
  for(const m of MON){if(Math.hypot(m.x-ex,m.y-ez)>300)continue;const fall=m.dead?1.5:0;M4.model(TM,m.x,m.dead?.2:0,m.y,-m.h,0,fall);
    const near=Math.hypot(m.x-P.x,m.y-P.y)<9;drawLit(m.kind==='bloom'?bloomMesh(near&&!m.dead,m.pose):houndMesh(m.pose),TM,{emiK:.25+night*.3});}
  for(const p of FLAYED){if(!(p.koT>0))DGr.bill(p.x,1.75,p.y,.5,[.6,0,0],CAM.right);}
  if(STORM.node&&!STORM.node.dead){const n=STORM.node;M4.model(TM,n.x,0,n.y,-(CAM.yaw||0),0,0,.8+Math.sin(GT*6)*.1);drawLit(riftMesh(),TM,{emiK:1.8});const D=Math.hypot(n.x-ex,n.y-ez);const k=D>300?300/D:1;drawSprite(beamTex().tex,ex+(n.x-ex)*k,0,ez+(n.y-ez)*k,4*k,120*k,[1,.2,.1]);}
  for(const f of FLARES){DGr.bill(f.x,.4,f.y,3.5+Math.random(),[1,.15,.08],CAM.right);}
  if(STATIC.on&&STATIC.vines)drawLit(STATIC.vines,null,{emiK:.15});
  if(STATIC.on&&FOOT.on){const fx=Math.sin(P.h),fy=-Math.cos(P.h);DGr.bill(P.x+fx*7,.3,P.y+fy*7,6,[.85,.9,1],CAM.right);}
  if(STORM.on&&skyShadowNear()){const fx=Math.sin(CAM.yaw||0),fy=-Math.cos(CAM.yaw||0);drawSprite(shadowTex().tex,ex+fx*420,60,ez+fy*420,520,520,[.6,.6,.6]);}
}
RLAYERS.push((A,n,ex,ez)=>{try{drawStatic(n,ex,ez);}catch(e){if(!drawStatic.w){drawStatic.w=1;console.warn('static draw',e);}}});

/* hazmat guards open fire when Tony gets close; Blackwood's perimeter is restricted; hounds in the storm drain at night */
const GT2={lab:0,river:''};
function guardTick(dt){for(const p of peds){if(p.hazmat&&p.state==='mis'&&Math.hypot(p.x-P.x,p.y-P.y)<14){p.state='hostile';p.t=0;}}
  const l=STS[1];if(l.built&&Math.hypot(l.bx-P.x,l.by-P.y)<l.R){GT2.lab-=dt;if(GT2.lab<=0){GT2.lab=30;const pw=policeWitness;policeWitness=()=>true;try{offence('trespass',2);}finally{policeWitness=pw;}toast('Blackwood security: intruder on the perimeter!','bad','lab',3000);}}
  const rv=LANDMARKS.find(q=>q.id==='s_river');const night=new Date().toDateString();
  if(rv&&rv.x!=null&&TOD.night>.6&&GT2.river!==night&&Math.hypot(rv.x-P.x,rv.y-P.y)<300){GT2.river=night;for(let k=0;k<3;k++)spawnMon('hound',rv.x+k*3,rv.y+2);toast('Something is moving down in the storm drain…','bad','river',3500);}}
/* ---------- ticks ---------- */
let SITE_T=0;
{const _lu=lifeUpdate;lifeUpdate=function(dt){_lu(dt);if(state!=='play')return;try{
  SITE_T-=dt;if(SITE_T<=0){SITE_T=1;siteTick();if(!HIDDEN.length&&W.segs&&W.segs.length)buildHidden();}
  riftTick(dt);monTick(dt);stormTick(dt);trailerTick(dt);interferenceTick();scannerTick(dt);sporeTick(dt);staticSounds(dt);
  guardTick(dt);
}catch(e){if(!lifeUpdate.sw){lifeUpdate.sw=1;console.warn('static',e);}}};}
/* new map: forget the old sites */
{const _cp=cityPlusPlace;cityPlusPlace=function(){_cp();for(const s of STS){s.built=false;s.mesh=null;s.tr=null;s.dishes=null;s.lamps=null;}RIFTS.length=0;PICKS.length=0;MON.length=0;FLARES.length=0;HIDDEN=[];FLAYED.length=0;if(STATIC.on)exitStatic();};}
/* peds and traffic disappear in The Static */
{const _dk=typeof densK==='function'?densK:null;densK=function(w){if(STATIC.on)return 0;return _dk?_dk(w):1;};}
Object.assign(window.__oosht||{},{goFoot:()=>goFoot(null,true),w2ll:(x,y)=>w2ll(x,y),lfTargets:()=>lfTargets(),findContext:()=>findContext(),STS,RIFTS,MON,STATIC,STORM,FLAYED,HIDDEN,PICKS,enterStatic:r=>enterStatic(r),exitStatic:()=>exitStatic(),spawnMon:(k,x,y)=>spawnMon(k,x,y),siteTick:()=>siteTick(),hurtMon:(m,d,h)=>hurtMon(m,d,h),WPN});
