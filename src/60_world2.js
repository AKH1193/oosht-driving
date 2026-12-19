/* ================= GTA 69: things you can knock about, bodies that fly, a fast full-screen intro, a full map with
   airports and The Static, and unlimited jet fuel ================= */

/* ---------- the HUD keeps clear of the camera cutout; the intro and the world go edge to edge ---------- */
{const st=document.createElement('style');st.textContent=`#hud{left:env(safe-area-inset-left,0px)!important;right:env(safe-area-inset-right,0px)!important}
#flyTip{position:absolute;left:50%;top:98px;transform:translateX(-50%);max-width:min(92vw,620px);padding:7px 14px;border-radius:14px;background:rgba(16,20,28,.42);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#F4F1EA;font:600 12.5px/1.35 'Barlow Semi Condensed',Arial,sans-serif;text-align:center;pointer-events:none;z-index:30}
#mapAir,#mapStatic{margin-left:6px}`;document.head.appendChild(st);}

/* ---------- rounded wheelie bins (green waste, blue recycling) and a rounder street bin ---------- */
{const _pk=pickMeshes;pickMeshes=function(){const M=_pk();if(M.wbin)return M;
  const bin=(col,dark)=>{const mb=new MB();mb.cyl(0,.5,0,.3,.96,'y',20,col);mb.cyl(0,.97,0,.325,.05,'y',20,dark);mb.ell(0,1.0,0,.32,.07,.32,dark,16,6);
    mb.box(0,.93,-.33,.4,.05,.06,dark);for(const s of[-1,1]){mb.cyl(s*.21,.09,-.25,.09,.07,'x',12,[.08,.08,.09]);mb.cyl(s*.21,.09,-.25,.035,.08,'x',8,[.5,.5,.52]);}
    mb.box(0,.55,.305,.22,.12,.02,[.92,.92,.9]);return mb.mesh();};
  M.wbin=bin([.16,.42,.2],[.1,.3,.14]);M.wbinB=bin([.16,.3,.62],[.1,.2,.45]);
  const mb=new MB();mb.cyl(0,.42,0,.28,.84,'y',20,[.2,.24,.26]);mb.cyl(0,.85,0,.3,.04,'y',20,[.14,.16,.18]);mb.ell(0,.88,0,.29,.1,.29,[.14,.16,.18],16,6);M.bin=mb.mesh();
  return M;};}
const PROP_R={bin:.28,wbin:.31,wbinB:.31,can:.12,cone:.16,pot:.3,chair:.25,bag:.2};
const PROP_HEAVY={wbin:1,wbinB:1,bin:.9,pot:.6,crate:.7};
function propSave(q){LIFE.propState.set(q.key,{x:q.x,y:q.y,h:q.h,down:q.down,pitch:q.pitch});}
function propKnock(q,vx,vy,vz,spin){knockProp(q,vx,vy,vz);if(spin!=null)q.spin=spin;q.down=false;}

/* car against props: the whole body of the vehicle counts, not just its centre; slow pushes shove, fast hits launch */
function propsPre(dt){
  if(state!=='play'||INT.on)return;
  for(const q of LIFE.near||[]){
    if(q.moving)continue;
    const dx=q.x-P.x,dy=q.y-P.y;if(dx*dx+dy*dy>100)continue;
    const r=PROP_R[q.kind]||.2;
    if(!FOOT.on&&!FLY.on){
      const fx=Math.sin(P.h),fy=-Math.cos(P.h),rx=Math.cos(P.h),ry=Math.sin(P.h);
      const lz=dx*fx+dy*fy,lx=dx*rx+dy*ry,hl=(P.len||4.2)/2+r,hw=(P.wid||1.8)/2+r;
      if(Math.abs(lz)>hl||Math.abs(lx)>hw)continue;
      const sp=Math.abs(P.s);
      if(sp>1.1){const ox=Math.abs(lz)/hl>Math.abs(lx)/hw?(fx*Math.sign(lz)):(rx*Math.sign(lx)),oy=Math.abs(lz)/hl>Math.abs(lx)/hw?(fy*Math.sign(lz)):(ry*Math.sign(lx));
        const hv=PROP_HEAVY[q.kind]||.5;propKnock(q,P.vx*(1.05+Math.random()*.25)+ox*(2+sp*.12),P.vy*(1.05+Math.random()*.25)+oy*(2+sp*.12),Math.min(8.5,2+sp*.24),(Math.random()<.5?-1:1)*(6+sp*.5));
        P.s*=1-.03*hv;Hap.pothole&&Hap.pothole(.2+hv*.15);try{Snd.thud&&Snd.thud(.25+hv*.25);}catch(e){}}
      else{/* a creeping car just nudges it along */
        const pz=hl-Math.abs(lz),px=hw-Math.abs(lx);
        if(pz<px){q.x+=fx*Math.sign(lz)*pz;q.y+=fy*Math.sign(lz)*pz;}else{q.x+=rx*Math.sign(lx)*px;q.y+=ry*Math.sign(lx)*px;}
        if(inBuilding(q.x,q.y)){q.x-=dx*.1;q.y-=dy*.1;}propSave(q);}
      continue;}
    if(FOOT.on&&!FOOT.ride&&LIFE.z<.5){
      const d=Math.hypot(dx,dy),lim=Math.max(.62,r+.34);if(d>=lim)continue;const n=d||.01,nx=dx/n,ny=dy/n;
      if(Math.abs(P.s)>2.6){/* running into it: it goes flying */
        const k=4.5+Math.abs(P.s)*.7;propKnock(q,nx*k*.6+(P.vx||0)*.6,ny*k*.6+(P.vy||0)*.6,2.2+Math.random(),(Math.random()<.5?-1:1)*7);try{Snd.thud&&Snd.thud(.3);}catch(e){}}
      else{/* walking into it: Tony shoves it along */
        const push=lim-d;q.x+=nx*push;q.y+=ny*push;if(inBuilding(q.x,q.y)){q.x-=nx*push;q.y-=ny*push;}else{q.h+=(Math.random()-.5)*.05;}propSave(q);}}
  }}
/* lying props rest on their side instead of sinking into the road */
function propsPost(){for(const q of LIFE.near||[]){if(q.moving)continue;if(q.down&&q.pitch>1)q.z=PROP_R[q.kind]||.15;else if(!q.down)q.z=0;}}

/* the attack button kicks a bin or a cone when nobody is in reach */
{const _da=doAttack;doAttack=function(){
  if(FOOT.on&&!FOOT.ride&&!INT.on&&LIFE.cur==='fist'){const fx=Math.sin(P.h),fy=-Math.cos(P.h);
    const ped=peds.some(p=>!p.dead&&p.state!=='down'&&Math.hypot(p.x-P.x,p.y-P.y)<1.7);
    if(!ped){let best=null,bd=1.6;for(const q of LIFE.near||[]){if(q.moving)continue;const dx=q.x-P.x,dy=q.y-P.y,d=Math.hypot(dx,dy);if(d<bd&&(dx*fx+dy*fy)/(d||1)>.2){bd=d;best=q;}}
      if(best){LIFE.atkT=.45;LIFE.animK='kick';LIFE.anim=.28;LIFE.lastAtk=GT;P.h+=angDiff(P.h,hAng(best.x-P.x,best.y-P.y))*.7;const f2x=Math.sin(P.h),f2y=-Math.cos(P.h);
        setTimeout(()=>{propKnock(best,f2x*7.5,f2y*7.5,3.4,(Math.random()<.5?-1:1)*9);try{Snd.thud&&Snd.thud(.45);}catch(e){}Hap.tick&&Hap.tick();},110);return;}}}
  return _da();};}

/* ---------- a pedestrian hit at speed flies, tumbles, lands and lies where they land; the blood and cash go with them ---------- */
const FLYP={p:null,cash:null};
{const _dc=dropCash;dropCash=function(x,y,amt){if(FLYP.p){FLYP.cash=(FLYP.cash||0)+amt;return;}return _dc(x,y,amt);};}
{const _hp=hitPed;hitPed=function(p){
  const wasDead=!!p.dead,nB=BLOOD.length;FLYP.p=p;FLYP.cash=null;VOX.hitDead=!wasDead;
  try{_hp(p);}finally{FLYP.p=null;VOX.hitDead=false;}
  const cash=FLYP.cash;FLYP.cash=null;
  const sp=Math.abs(P.s);
  if(wasDead||FOOT.on||sp<2.2){if(cash)dropCash(p.x,p.y,cash);return;}
  if(BLOOD.length>nB)BLOOD.splice(nB);
  const sg=Math.sign(P.s||1),fx=Math.sin(P.h)*sg,fy=-Math.cos(P.h)*sg,rx=Math.cos(P.h),ry=Math.sin(P.h);
  const side=((p.x-P.x)*rx+(p.y-P.y)*ry)>=0?1:-1,k=Math.min(sp,32);
  p.fly={vx:fx*k*.82+rx*side*k*.16,vy:fy*k*.82+ry*side*k*.16,vz:Math.min(9.5,2.4+k*.3),z:.55,a:0,spin:(Math.random()<.5?-1:1)*(5+k*.35),roll:(Math.random()-.5)*2,cash};
  p.fall=hAng(p.fly.vx,p.fly.vy);p.state='down';p.dA=null;p.t=-90;};}
function pedFly(dt){for(const p of peds){const f=p.fly;if(!f)continue;
  const ox=p.x,oy=p.y;p.x+=f.vx*dt;p.y+=f.vy*dt;
  if(inBuilding(p.x,p.y)){p.x=ox;p.y=oy;f.vx*=-.25;f.vy*=-.25;try{Snd.thud&&Snd.thud(.4);}catch(e){}}
  if(f.z>0||f.vz>0){f.z+=f.vz*dt;f.vz-=9.8*dt;f.a+=f.spin*dt;}
  if(f.z<=0){f.z=0;
    if(f.vz<-3.2){f.vz=-f.vz*.22;f.z=.01;f.vx*=.55;f.vy*=.55;f.spin*=.4;try{Snd.thud&&Snd.thud(.5);}catch(e){}bloodBurst&&bloodBurst(p.x,p.y,.6);}
    else{f.vz=0;const fr=Math.max(0,1-dt*5.5);f.vx*=fr;f.vy*=fr;
      if(Math.hypot(f.vx,f.vy)<.35){delete p.fly;p.dA=GT-1;bleed(p.x,p.y,1);if(f.cash)dropCash(p.x,p.y,f.cash);}}}}}
{const _pr=pedRig;pedRig=function(p){const f=p.fly;if(!f)return _pr(p);
  const look=pedLook(p),sk=SKINS[(p.v||0)%SKINS.length];const lying=f.z<=.02;
  const pitch=lying?-Math.PI/2:-Math.PI/2*Math.min(1,f.a/1.5)-f.a*.6;
  M4.model(TM,p.x,(lying?.15:.15+f.z),p.y,-p.fall,pitch,lying?0:f.roll*Math.sin(f.a),p.sc||1);drawLit(rig(look,sk,lying?'pose':'jump'),TM,PEDLIT);};}

{const _lu=lifeUpdate;lifeUpdate=function(dt){try{propsPre(dt);}catch(e){}try{pedFly(dt);}catch(e){}_lu(dt);try{propsPost();}catch(e){}};}
/* when a body hits the road the street reacts, the body does not talk */
{const _sv=say;say=function(set,who,force){if(VOX.hitDead&&set==='hurt'){VOX.hitDead=false;return _sv('witness',null,true);}return _sv(set,who,force);};}
SET2CAT.witness='witness';

/* ---------- indoor small talk: voiced, no captions; the radio host is American ---------- */
RJ.splice(0,RJ.length,...[
 "Good morning, Vice Beach! Traffic's backed up on the causeway again, so grab a coffee and chill.",
 "It's ninety-one degrees and climbing, folks. Sunscreen, hydration, and maybe skip the leather seats today.",
 "Accident on the I-95 northbound near exit six, avoid it if you can.",
 "Shout-out to everybody stuck at work right now. We see you. Here's something to get you through.",
 "Police are asking drivers to stay off Ocean Drive tonight. Yeah, good luck with that.",
 "Hurricane season reminder: stock up on water, batteries, and patience.",
 "Gas prices are up another twelve cents. Somebody's buying a yacht with that, and it ain't you.",
 "Lines are open, call in and tell us the craziest thing you saw on the road today."].map(t=>[t,t]));

/* ---------- the intro: full screen, sharper, about a quarter faster ---------- */
DOOM_INTRO.bpm=110;
{const _if=introFilm;introFilm=function(c,w,h,dpr,T){try{c.imageSmoothingQuality='high';}catch(e){}return _if(c,w,h,dpr,T*1.25);};}
dLetterbox=function(){};

/* ---------- full map: a real overview of the region drawn from low-zoom vector tiles ---------- */
const OV={tiles:new Map(),busy:0,key:'',air:new Map(),want:0};
function ovKey(){return MAP.g0?MAP.g0[0].toFixed(0)+','+MAP.g0[1].toFixed(0):'';}
function ovParse(z,tx,ty,L){
  const sc=Math.pow(2,14-z);const T={z,water:new Path2D(),park:new Path2D(),run:new Path2D(),roads:{motorway:new Path2D(),trunk:new Path2D(),primary:new Path2D(),secondary:new Path2D(),tertiary:new Path2D()},labels:[]};
  const a=g2w(tx*EXT*sc,ty*EXT*sc),b=g2w((tx+1)*EXT*sc,(ty+1)*EXT*sc);T.x0=a[0];T.y0=a[1];T.x1=b[0];T.y1=b[1];
  const W2=(Ly,r)=>{const k=EXT/(Ly.extent||4096),o=new Array(r.length);for(let i=0;i<r.length;i+=2){const g=g2w((tx*EXT+r[i]*k)*sc,(ty*EXT+r[i+1]*k)*sc);o[i]=g[0];o[i+1]=g[1];}return o;};
  const poly=(path,Ly,f)=>{for(const r of f.geom){if(r.length<6)continue;const p=W2(Ly,r);path.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)path.lineTo(p[i],p[i+1]);path.closePath();}};
  const line=(path,Ly,f)=>{for(const r of f.geom){if(r.length<4)continue;const p=W2(Ly,r);path.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)path.lineTo(p[i],p[i+1]);}};
  const pt=(Ly,f)=>{const r=f.geom[0];if(!r)return null;return W2(Ly,[r[0],r[1]]);};
  const ly=n=>L[n]&&L[n].features||[];
  for(const f of ly('water'))if(f.type===3)poly(T.water,L.water,f);
  for(const f of ly('park'))if(f.type===3)poly(T.park,L.park,f);
  for(const f of ly('landcover'))if(f.type===3&&/wood|forest|grass/.test(f.tags.class||''))poly(T.park,L.landcover,f);
  for(const f of ly('transportation')){const c=f.tags.class;if(f.type!==2||!T.roads[c])continue;line(T.roads[c],L.transportation,f);}
  for(const f of ly('aeroway')){const c=f.tags.class;if(c==='runway'){if(f.type===2)line(T.run,L.aeroway,f);else if(f.type===3)poly(T.run,L.aeroway,f);}}
  for(const f of ly('place')){const c=f.tags.class,n=nm(f.tags);if(!n||!/city|town|suburb|village|neighbourhood|quarter/.test(c||''))continue;const p=pt(L.place,f);if(p)T.labels.push({x:p[0],y:p[1],n,c,r:+f.tags.rank||10});}
  for(const f of ly('aerodrome_label')){const n=nm(f.tags);if(!n)continue;const p=pt(L.aerodrome_label,f);if(!p)continue;const big=/international|public|regional/.test(f.tags.class||'')||!!f.tags.iata;
    if(!OV.air.has(n))OV.air.set(n,{x:p[0],y:p[1],name:n,iata:f.tags.iata||'',big});}
  return T;}
async function ovFetch(z,x,y){
  if(!TILES.tpl)TILES.tpl=await tileTemplate();
  const key=`ov${z}/${x}/${y}`;let u8=await idbGet(key);
  if(!u8){const url=TILES.tpl.replace('{z}',z).replace('{x}',x).replace('{y}',y);const r=await fetchT(url,20000);u8=new Uint8Array(await r.arrayBuffer());if(u8.length>2&&u8[0]===0x1f&&u8[1]===0x8b)u8=await gunzip(u8);idbPut(key,u8);}
  return decodeMVT(u8);}
function ovZoom(s){return s>=.02?11:s>=.005?10:8;}
function ovNeed(vx0,vy0,vx1,vy1,s){
  if(!MAP.g0||W.source==='demo'||GT<(OV.failT||0))return;const k=ovKey();if(k!==OV.key){OV.key=k;OV.tiles.clear();OV.air.clear();}
  const z=ovZoom(s),sc=Math.pow(2,14-z)*EXT;const g0=w2g(vx0,vy0),g1=w2g(vx1,vy1);
  const x0=Math.floor(g0[0]/sc),x1=Math.floor(g1[0]/sc),y0=Math.floor(g0[1]/sc),y1=Math.floor(g1[1]/sc);
  const list=[];for(let x=x0-1;x<=x1+1;x++)for(let y=y0-1;y<=y1+1;y++)list.push([x,y]);
  const cx=(x0+x1)/2,cy=(y0+y1)/2;list.sort((a,b)=>Math.hypot(a[0]-cx,a[1]-cy)-Math.hypot(b[0]-cx,b[1]-cy));
  for(const[x,y]of list.slice(0,30)){const id=z+'/'+x+'/'+y;if(OV.tiles.has(id)||OV.busy>=4)continue;OV.tiles.set(id,null);OV.busy++;
    ovFetch(z,x,y).then(L=>{if(ovKey()===OV.key){OV.tiles.set(id,ovParse(z,x,y,L));BM.dirty=true;}}).catch(()=>{OV.tiles.delete(id);OV.failT=GT+8;}).finally(()=>{OV.busy--;BM.dirty=true;});}}
function ovDraw(m,s,dpr,vis,zMax){
  const ts=[...OV.tiles.values()].filter(t=>t&&t.z<=zMax&&vis(t.x0,t.y0,t.x1,t.y1)).sort((a,b)=>a.z-b.z);
  for(const t of ts){m.fillStyle='#1E3F5E';m.fill(t.water,'evenodd');m.fillStyle='#1D3A28';m.fill(t.park,'evenodd');}
  m.lineCap='round';m.lineJoin='round';
  const RC=[['tertiary','#7F8892',1.1,.03],['secondary','#AEB4BB',1.5,.012],['primary','#E2D6A8',2,0],['trunk','#E8CF8A',2.4,0],['motorway','#F0BE62',2.8,0]];
  for(const[c,col,wpx,minS]of RC){if(s<minS)continue;m.strokeStyle=col;m.lineWidth=Math.max(HW[c]*1.6,wpx/s*dpr);for(const t of ts)m.stroke(t.roads[c]);}
  m.strokeStyle='#C9CDD2';m.lineWidth=Math.max(45,3/s*dpr);for(const t of ts)m.stroke(t.run);m.fillStyle='#6E737A';for(const t of ts)m.fill(t.run);
  return ts;}

const MAPLAB={city:[0,700,'800 15px'],town:[.004,700,'700 13px'],village:[.02,600,'600 11px'],suburb:[.03,600,'600 12px'],quarter:[.12,600,'600 11px'],neighbourhood:[.12,500,'600 11px']};
drawBigMap=function(ts){
  if(typeof ts==='number')requestAnimationFrame(drawBigMap);if(state!=='map')return;
  const dpr=Math.min(2,devicePixelRatio||1),w=Math.round(bmc.clientWidth*dpr),h=Math.round(bmc.clientHeight*dpr);
  if(bmc.width!==w||bmc.height!==h){bmc.width=w;bmc.height=h;BM.dirty=true;}
  if(!BM.dirty&&(GT*2|0)%2===BM.blink)return;BM.dirty=false;BM.blink=(GT*2|0)%2;
  const m=bmx,s=BM.s*dpr;m.setTransform(1,0,0,1,0,0);m.fillStyle='#18202A';m.fillRect(0,0,w,h);
  m.setTransform(s,0,0,s,w/2-BM.cx*s,h/2-BM.cy*s);
  const vx0=BM.cx-w/2/s,vx1=BM.cx+w/2/s,vy0=BM.cy-h/2/s,vy1=BM.cy+h/2/s;const vis=(x0,y0,x1,y1)=>Math.max(x0,x1)>=vx0&&Math.min(x0,x1)<=vx1&&Math.max(y0,y1)>=vy0&&Math.min(y0,y1)<=vy1;
  try{ovNeed(vx0,vy0,vx1,vy1,BM.s);}catch(e){}
  let tiles=[];try{tiles=ovDraw(m,BM.s,dpr,vis,ovZoom(BM.s));}catch(e){}
  /* the streets around Tony in full detail */
  if(BM.s>.012){for(const a of W.areas){const c=MAPC[a.kind];if(!c)continue;const p=a.pts;m.fillStyle=c==='#1F4E79'?'#1E3F5E':c;m.beginPath();m.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)m.lineTo(p[i],p[i+1]);m.closePath();m.fill();}
    if(s>.25){m.fillStyle='#2A3340';for(const b of W.bld){if(b.hide||!vis(b.minx,b.miny,b.maxx,b.maxy))continue;const p=b.pts;m.beginPath();m.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)m.lineTo(p[i],p[i+1]);m.closePath();m.fill();}}
    m.lineCap='round';m.lineJoin='round';
    for(const k of ORDER){if(BM.s<.06&&RANK[k]<2)continue;const major=RANK[k]>=3;m.strokeStyle=k==='motorway'?'#F0BE62':major?'#E2D6A8':k==='tertiary'?'#C3C7CC':'#8A929B';m.lineWidth=Math.max(HW[k]*2,(major?3:1.5)/s*dpr);m.beginPath();
      for(const wy of W.ways){if(wy.cls!==k)continue;const p=wy.pts;m.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)m.lineTo(p[i],p[i+1]);}m.stroke();}
    if(METRO.lines&&BM.s>.03)for(const l of METRO.lines){m.strokeStyle=(l.col&&l.col[0])||'#7B2D8E';m.globalAlpha=.85;m.lineWidth=4/s*dpr;m.setLineDash([12/s*dpr,8/s*dpr]);m.beginPath();const p=l.pts;m.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)m.lineTo(p[i],p[i+1]);m.stroke();m.setLineDash([]);m.globalAlpha=1;}}
  if(WP.on)drawRoute(m,7/s*dpr);
  const k=dpr/s;const dot=(x,y,col,r,txt)=>{m.fillStyle=col;m.beginPath();m.arc(x,y,r*k,0,TAU);m.fill();m.lineWidth=1.4*k;m.strokeStyle='rgba(255,255,255,.85)';m.stroke();if(txt){m.fillStyle='#FFF';m.font=`800 ${r*1.25*k}px Arial`;m.textAlign='center';m.textBaseline='middle';m.fillText(txt,x,y+.5*k);}};
  const lab=(x,y,txt,font,col,dy)=>{m.font=`${font} 'Barlow Semi Condensed',Arial`;m.textAlign='center';m.textBaseline='middle';m.lineWidth=3.2*k;m.strokeStyle='rgba(12,16,22,.85)';m.strokeText(txt,x,y+(dy||0)*k);m.fillStyle=col;m.fillText(txt,x,y+(dy||0)*k);};
  /* place names */
  m.save();m.setTransform(1,0,0,1,0,0);const seen=[];
  for(const t of tiles)for(const L of t.labels){const st=MAPLAB[L.c]||MAPLAB.suburb;if(BM.s<st[0]||(L.c==='city'&&BM.s>.8))continue;const sx=w/2+(L.x-BM.cx)*s,sy=h/2+(L.y-BM.cy)*s;if(sx<-50||sx>w+50||sy<-20||sy>h+20)continue;
    if(seen.some(q=>Math.abs(q[0]-sx)<110*dpr&&Math.abs(q[1]-sy)<26*dpr))continue;seen.push([sx,sy]);
    m.font=`${st[2].replace(/(\d+)px/,(a,n)=>n*dpr+'px')} 'Barlow Semi Condensed',Arial`;m.textAlign='center';m.textBaseline='middle';m.lineWidth=3*dpr;m.strokeStyle='rgba(12,16,22,.8)';m.strokeText(L.n.toUpperCase(),sx,sy);m.fillStyle=L.c==='city'||L.c==='town'?'#F2EEE4':'#B9C0C8';m.fillText(L.n.toUpperCase(),sx,sy);}
  m.restore();
  /* services only once you are close enough to use them */
  if(BM.s>.45){for(const g of W.fuels)dot(g.x,g.y,'#2D8BC0',6,'⛽');for(const g of W.garages)dot(g.x,g.y,'#2E9E5B',6,'🔧');}
  if(BM.s>.14)for(const st of METRO.stations||[])dot(st.x,st.y,'#7B2D8E',6.5,'M');
  if(BM.s>.3)for(const s2 of PATROL.stations)dot(s2.x,s2.y,'#0D2B5E',7,'P');
  for(const c of COP.list)dot(c.x,c.y,'#E53935',6,'');
  if(W.court&&BM.s>.2)dot(W.court.x,W.court.y,'#8E3B3B',7,'⚖');
  if(FOOT.parked)dot(FOOT.parked.x,FOOT.parked.y,'#FFC72C',7,'🚗');
  try{mapExtras(m,dot,k,BM.s,lab);}catch(e){}
  if(WP.on)pinGlyph(m,WP.x,WP.y,1.3*k,0);
  m.save();m.translate(P.x,P.y);m.rotate(P.h);m.scale(k,k);m.fillStyle='#FFF';m.strokeStyle='#0D1116';m.lineWidth=2;m.beginPath();m.moveTo(0,-13);m.lineTo(-9,9);m.lineTo(0,4);m.lineTo(9,9);m.closePath();m.fill();m.stroke();m.restore();
  m.setTransform(1,0,0,1,0,0);const mpx=1/s,target=120*dpr*mpx;const nice=[10,20,50,100,200,500,1000,2000,5000,10000,20000,50000,100000].find(v=>v>=target*.6)||100000;const bl=nice/mpx;
  m.fillStyle='rgba(13,17,22,.75)';m.fillRect(14*dpr,h-38*dpr,bl+20*dpr,26*dpr);m.fillStyle='#FFF';m.fillRect(24*dpr,h-22*dpr,bl,3*dpr);m.font=`700 ${11*dpr}px Arial`;m.textAlign='left';m.fillText(nice>=1000?nice/1000+' km':nice+' m',24*dpr,h-26*dpr);
  if(OV.busy>0){m.fillStyle='rgba(13,17,22,.75)';m.fillRect(w/2-80*dpr,h-38*dpr,160*dpr,24*dpr);m.fillStyle='#DDE3EA';m.textAlign='center';m.fillText('Loading map…',w/2,h-22*dpr);}
};

/* airports, safehouses, landmarks and The Static; no more washed-out district circles */
function airportList(){const out=[...OV.air.values()];
  for(const r of AIR.runways||[]){const x=(r.ax+r.bx)/2,y=(r.ay+r.by)/2;if(!out.some(a=>Math.hypot(a.x-x,a.y-y)<2500))out.push({x,y,name:'Airport',iata:'',big:true,rw:true});}return out;}
mapExtras=function(m,dot,k,s,lab){
  if(s>.3)for(const r of RAMPS.near)dot(r.x,r.y,'#E0A800',4,'');
  for(const sf of SAFES){if(sf.x==null)continue;dot(sf.x,sf.y,owned(sf)?'#2E9E5B':'#5A6675',8,'⌂');}
  if(s>.06)for(const l of LANDMARKS){if(l.x==null)continue;dot(l.x,l.y,profile.lmk.includes(l.id)?l.col:'#3A4452',7,'★');}
  for(const a of airportList()){if(!a.big&&s<.03)continue;dot(a.x,a.y,'#37474F',10,'✈');if(lab)lab(a.x,a.y,a.iata?a.name+' ('+a.iata+')':a.name,`700 ${12*k}px`,'#E6EDF5',20);}
  for(const st of STS){const p=ll2wSafe(st.lat,st.lon);if(!p)continue;dot(p[0],p[1],'#B71C1C',9,'◉');if(lab&&s>.01)lab(p[0],p[1],st.name.split('·')[0].trim(),`700 ${11*k}px`,'#FF8A80',18);}};
/* map buttons: jump to the nearest airport, or to the nearest strange site */
{const top=$('#mapTop');if(top){const mk=(id,txt,fn)=>{const b=document.createElement('button');b.className='btn';b.id=id;b.textContent=txt;b.style.pointerEvents='auto';b.addEventListener('click',fn);top.appendChild(b);};
  mk('mapAir','✈ Airport',()=>{const L=airportList().sort((a,b)=>(b.big-a.big)||Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));
    if(!L.length){BM.s=.01;BM.cx=P.x;BM.cy=P.y;BM.dirty=true;toast('Looking for airports nearby…','',null,1800);return;}
    const a=L.sort((p,q)=>Math.hypot(p.x-P.x,p.y-P.y)-Math.hypot(q.x-P.x,q.y-P.y))[0];setPin(a.x,a.y);WP.name=a.name;mapInfo();
    const d=Math.hypot(a.x-P.x,a.y-P.y);BM.cx=(a.x+P.x)/2;BM.cy=(a.y+P.y)/2;BM.s=clamp(Math.min(innerWidth,innerHeight)*.7/Math.max(80,d),.004,3);BM.dirty=true;});
  mk('mapStatic','◉ The Static',()=>{let b=null,bd=1e18;for(const st of STS){const p=ll2wSafe(st.lat,st.lon);if(!p)continue;const d=Math.hypot(p[0]-P.x,p[1]-P.y);if(d<bd){bd=d;b=[p,st];}}
    if(!b)return;setPin(b[0][0],b[0][1]);WP.name=b[1].name;mapInfo();BM.cx=(b[0][0]+P.x)/2;BM.cy=(b[0][1]+P.y)/2;BM.s=clamp(Math.min(innerWidth,innerHeight)*.7/Math.max(80,bd),.004,3);BM.dirty=true;});}}

/* ---------- The Static opens up in whatever city you play in ---------- */
for(const s of STS){s.lat0=s.lat;s.lon0=s.lon;}
function stsRelocate(){
  if(!MAP.origin||!W.ways||!W.ways.length)return;
  const home=STS.some(s=>{const p=ll2wSafe(s.lat0,s.lon0);return p&&Math.hypot(p[0],p[1])<40000;});
  if(home){for(const s of STS){s.lat=s.lat0;s.lon=s.lon0;}return;}
  const plan={mall:[1100,.7],lab:[1900,2.5],trailer:[2500,4.1],site69:[2900,5.5]};
  for(const s of STS){const[R,a]=plan[s.id]||[2000,s.id.length];const tx=Math.cos(a)*R,ty=Math.sin(a)*R;let best=null,bd=1e18;
    for(const wy of W.ways){if(wy.br||wy.cls==='motorway'||wy.cls==='trunk')continue;const p=wy.pts;for(let i=0;i<p.length;i+=2){const d=(p[i]-tx)**2+(p[i+1]-ty)**2;if(d<bd){bd=d;best=[p[i],p[i+1]];}}}
    const pt=best&&Math.sqrt(bd)<1500?best:[tx,ty];const ll=w2ll(pt[0],pt[1]);if(ll&&isFinite(ll[0])){s.lat=ll[0];s.lon=ll[1];}}}
{const _cp=cityPlusPlace;cityPlusPlace=function(){try{stsRelocate();}catch(e){}_cp();};}

/* ---------- unlimited jet fuel, and plain take-off and landing help on screen ---------- */
{const _ab=airBtns;airBtns=function(){_ab();if(!FLY.on)return;P.fuel=100;P.dry=false;
  const hud=$('#flyHud');if(hud&&!/FUEL/.test(hud.textContent))hud.textContent+=' · FUEL ∞';
  let tip=$('#flyTip');if(!tip){tip=document.createElement('div');tip.id='flyTip';($('#hud')||document.body).appendChild(tip);}
  const F=FLY,T=F.spec||ACT.liner,lift=Math.round((T.lift||64)*3.6);let txt='';
  if(T.heli)txt=F.ground?'Hold GAS to spin up the rotor and lift off. Joystick flies you around, BRAKE descends.':F.z<12?'Landing: ease off GAS and let BRAKE bring you down gently.':'';
  else if(F.ground)txt=F.v*3.6<lift-5?`TAKE-OFF: line up on the runway, hold GAS to 100% throttle. At ${lift} km/h pull the joystick back (down) to lift off.`:'Pull the joystick back (down) now to rotate and lift off!';
  else if(F.z<90&&F.vz<0)txt='LANDING: line up with the runway, BRAKE to cut throttle, keep wings level and sink slower than 6 m/s. Hold BRAKE after touchdown to stop.';
  else if(F.z<40)txt='Climbing out. Keep the nose up gently and build speed.';
  tip.hidden=!txt;if(txt&&tip.textContent!==txt)tip.textContent=txt;};}
{const _ef=typeof endFlight==='function'?endFlight:null;if(_ef)endFlight=function(){const r=_ef.apply(this,arguments);const t=$('#flyTip');if(t)t.hidden=true;return r;};}
setInterval(()=>{try{if(!FLY.on){const t=$('#flyTip');if(t&&!t.hidden)t.hidden=true;}}catch(e){}},500);

Object.assign(window.__oosht||{},{w2gX:(x,y)=>w2g(x,y),ovKeyX:()=>ovKey(),OV,ovParse,airportList,stsRelocate,FLYP,pedFly,propsPre,doAttackY:()=>doAttack(),hitPedY:p=>hitPed(p),drawBigMapY:()=>drawBigMap(1),introFilmY:(a,b,c,d,e)=>introFilm(a,b,c,d,e)});
