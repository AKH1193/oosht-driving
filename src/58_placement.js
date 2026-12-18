/* ================= GTA 69: things stand where they would in real life, and they are solid.
   Vendors, food carts, sitters, kiosks, bins, props and pickups only on footpaths: never in a carriageway, never on
   highways or wide arterials. Bins, garage sheds and people block Tony instead of letting him walk through ================= */
const BIGROAD=new Set(['motorway','trunk','primary']);
function onFootpath(x,y,m){return roadClear(x,y,m)&&!inBuilding(x,y);}
/* static street people (vendors with carts, people sitting or lying) */
{const _ssP=spawnStatic;spawnStatic=function(){const o=_ssP();if(!o)return o;
  if(o.s&&BIGROAD.has(o.s.w.cls))return null;
  if(!onFootpath(o.x,o.y,.5))return null;
  if(o.cart!=null&&!onFootpath(o.cx,o.cy,.75))return null;
  return o;};}
/* kiosks and food carts at venues */
{const _vaP=venueAtPoint;venueAtPoint=function(kind,name,px,py,real,seg,side){const v=_vaP(kind,name,px,py,real,seg,side);if(!v)return v;
  if(!roadClear(v.x,v.y,.35))return null;
  if(v.cart){const n=nearestSeg(v.cx,v.cy,30,q=>!q.w.br);if(n.seg&&BIGROAD.has(n.seg.w.cls))return null;if(!onFootpath(v.cx,v.cy,.7))return null;}
  return v;};}
/* props and pickups: off the carriageway */
{const _blP=buildLifeWorld;buildLifeWorld=function(){const r=_blP.apply(this,arguments);try{
  W.props=W.props.filter(o=>roadClear(o.x,o.y,.4));W.prG=new Map();for(const o of W.props)gAddBox(W.prG,o.x,o.y,o.x,o.y,o);
  W.pick=W.pick.filter(k=>k.temp||roadClear(k.x,k.y,.3));}catch(e){}return r;};}

/* ---------- people are bodies: Tony bumps into them and nudges them aside ---------- */
function footVsPeople(){
  if(!FOOT.on||FOOT.ride||INT.on||METRO.ride||(P.elev||0)>.8||LIFE.z>.4)return;
  for(const p of peds){if(p.dead)continue;const dx=P.x-p.x,dy=P.y-p.y;if(Math.abs(dx)>1.2||Math.abs(dy)>1.2)continue;
    const R=p.state==='static'&&p.kind==='lie'?.75:p.state==='down'?.6:.5,d=Math.hypot(dx,dy);if(d>=R||d<1e-4)continue;
    const push=R-d,nx=dx/d,ny=dy/d;const movable=p.state!=='static'&&p.state!=='down'&&p.cart==null;
    const k=movable?.55:1;const tx=P.x+nx*push*k,ty=P.y+ny*push*k;if(!inBuilding(tx,ty)){P.x=tx;P.y=ty;}
    if(movable){const qx=p.x-nx*push*.45,qy=p.y-ny*push*.45;if(!inBuilding(qx,qy)){p.x=qx;p.y=qy;}}}}
{const _ufP=updateFoot;updateFoot=function(dt){_ufP(dt);try{footVsPeople();}catch(e){}};}
Object.assign(window.__oosht||{},{footVsPeople,onFootpath});
