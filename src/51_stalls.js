/* ================= WISE CITY: street stalls are solid. Tony walks around vendor carts, food carts and abandoned stalls;
   a car nudging one stops, a car hitting one fast knocks it over ================= */
const STALL={px:null,py:null};
function stallsNear(x,y,R){const out=[];
  for(const p of peds){if(p.cart!=null&&p.state==='static'&&p.cx!=null&&Math.abs(p.cx-x)<R&&Math.abs(p.cy-y)<R)out.push({x:p.cx,y:p.cy,h:p.h,ped:p});}
  for(const c of LIFE.carts){if(Math.abs(c.x-x)<R&&Math.abs(c.y-y)<R)out.push({x:c.x,y:c.y,h:c.h,lc:c});}
  for(const v of W.venues||[]){if(v.cart&&v.cx!=null&&Math.abs(v.cx-x)<R&&Math.abs(v.cy-y)<R)out.push({x:v.cx,y:v.cy,h:v.h-Math.PI/2,ven:v});}
  return out;}
/* cart frame: local z runs along the cart (1.7 m bed plus handle), local x across it (wheels) */
function stallLocal(s,x,y){const dx=x-s.x,dy=y-s.y;const zx=-Math.sin(s.h),zy=Math.cos(s.h),xx=Math.cos(s.h),xy=Math.sin(s.h);return {lx:dx*xx+dy*xy,lz:dx*zx+dy*zy,xx,xy,zx,zy};}
const STALL_HX=.62,STALL_HZ=1.05;
function knockStall(s){
  if(s.ped){const p=s.ped;setFlee(p,P.x,P.y);const i=LIFE.carts.findIndex(c=>Math.abs(c.x-s.x)<.01&&Math.abs(c.y-s.y)<.01);if(i>=0)LIFE.carts.splice(i,1);try{say('argue','man',true);}catch(e){}}
  else if(s.lc){const i=LIFE.carts.indexOf(s.lc);if(i>=0)LIFE.carts.splice(i,1);}
  else if(s.ven){s.ven.cart=false;}
  for(let k=0;k<6;k++)spark(s.x+(Math.random()-.5)*1.5,.6+Math.random()*.6,s.y+(Math.random()-.5)*1.5,[1,.7,.3]);
  try{Snd.thud(.5);Snd.tone([300],.08,'triangle',.08);}catch(e){}CAM.shake=Math.max(CAM.shake,2.5);Hap.crash&&Hap.crash();
  try{crime('damage',1);}catch(e){}}
function stallTick(){
  if(state!=='play'||FLY.on||INT.on){STALL.px=null;return;}
  const near=stallsNear(P.x,P.y,6);
  if(near.length){
    if(FOOT.on&&!FOOT.ride&&!((P.elev||0)>.5)){
      for(const s of near){const L=stallLocal(s,P.x,P.y);const ox=STALL_HX+.3-Math.abs(L.lx),oz=STALL_HZ+.3-Math.abs(L.lz);if(ox<=0||oz<=0)continue;
        if(ox<oz){const k=Math.sign(L.lx)||1;P.x+=L.xx*ox*k;P.y+=L.xy*ox*k;}else{const k=Math.sign(L.lz)||1;P.x+=L.zx*oz*k;P.y+=L.zy*oz*k;}
        M4.model(P.M,P.x,LIFE.z+(P.elev||0),P.y,-P.h,0,0);}}
    else if(!FOOT.on){const fx=Math.sin(P.h),fy=-Math.cos(P.h);const hl=(P.len||4)/2,hw=(P.wid||1.7)/2;
      const pen=(x,y,s)=>{const dx=s.x-x,dy=s.y-y;const u=dx*fx+dy*fy,v=-dx*fy+dy*fx;return Math.min(hl+.7-Math.abs(u),hw+.7-Math.abs(v));};
      for(const s of near){const dx=s.x-P.x,dy=s.y-P.y;const u=dx*fx+dy*fy,v=-dx*fy+dy*fx;if(Math.abs(u)>hl+.7||Math.abs(v)>hw+.7)continue;
        if(Math.abs(P.s)>7){knockStall(s);P.s*=.6;}
        else if(STALL.px!=null&&pen(P.x,P.y,s)>pen(STALL.px,STALL.py,s)+1e-4){/* only a move deeper into the stall is undone; backing away always works */P.x=STALL.px;P.y=STALL.py;P.s=Math.sign(P.s)*-.5;try{Snd.thud(.25);}catch(e){}M4.model(P.M,P.x,P.jz||0,P.y,-P.h,0,0);}
        break;}}}
  STALL.px=P.x;STALL.py=P.y;}
{const _lu=lifeUpdate;lifeUpdate=function(dt){_lu(dt);try{stallTick();}catch(e){}};}
Object.assign(window.__oosht||{},{stallsNear:(x,y,r)=>stallsNear(x,y,r),stallTick:()=>stallTick()});
