/* ================= WISE CITY: hospital discharge. Tony wakes at the hospital he was taken to, walks out of the
   door in a hospital gown under a soft fade-in, and is offered directions to the nearest dress shop ================= */
const GOWN={shirt:'#A7D3CA',pants:'#A7D3CA',shoes:'#D8D4CC'};
const DIS={t:-1,dur:3.4,from:null,to:null,name:'',asked:false};
function gownOverlay(){PLOOK.shirt=GOWN.shirt;PLOOK.pants=GOWN.pants;PLOOK.shoeCol=GOWN.shoes;PLOOK.tee=false;PLOOK.jacket=null;PLOOK.hoodie=false;PLOOK.cap=null;PLOOK.shades=false;}
{const _wa=wardApply;wardApply=function(){_wa();if(profile.gown)gownOverlay();};}
function gownOn(){profile.gown=true;saveProfile();gownOverlay();}
function gownOff(){if(!profile.gown)return;profile.gown=false;const l=profile.look||{};PLOOK.shirt=l.shirt||'#2F6FB2';PLOOK.pants=l.pants||'#2B2F3A';wardApply();saveProfile();clothesMarks.on=false;}
if(profile.gown)gownOverlay();
/* the safehouse wardrobe has Tony's own clothes */
{const _wo=wardOpen;wardOpen=function(){gownOff();return _wo();};}
/* any other change of clothes (mall outfit, a stranger's shirt) also ends the gown */
setInterval(()=>{if(profile.gown&&(PLOOK.shirt!==GOWN.shirt||PLOOK.pants!==GOWN.pants)){profile.gown=false;saveProfile();wardApply();clothesMarks.on=false;}},700);

/* ---------- dress shops ---------- */
const CLOTH_RE=/silk|saree|sari|textile|fashion|garment|cloth|apparel|boutique|tailor|trends|readymade|menswear|pantaloons|westside|zudio|max fashion|lifestyle|raymond|peter england|allen solly|van heusen|levi|jockey|uniqlo|h&m|shoppers stop|\bmall\b/i;
function isClothes(q){return q&&q.name&&!/hospital|clinic|doctors|pharmacy|school|college|place_of_worship|bank|atm|fuel|restaurant|cafe|fast_food/.test(q.sub||'')&&(/clothes|boutique|fashion|tailor|department_store|mall/.test(q.sub||'')||CLOTH_RE.test(q.name));}
function nearestClothes(x,y,maxD){let best=null,bd=maxD||4000;for(const q of W.pois||[]){if(!isClothes(q))continue;const d=Math.hypot(q.x-x,q.y-y);if(d<bd){bd=d;best=q;}}return best?{q:best,d:bd}:null;}
const clothesMarks={on:false};

/* ---------- the discharge ---------- */
function disOverlay(){let e=$('#disFade');if(e)return e;e=document.createElement('div');e.id='disFade';
  e.innerHTML='<div class="dc"><small>DISCHARGED</small><b></b><i>Still in the hospital gown</i></div>';
  const st=document.createElement('style');st.textContent=`#disFade{position:fixed;inset:0;z-index:60;pointer-events:none;background:#F4F7F6;opacity:0;display:flex;align-items:center;justify-content:center;
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}#disFade .dc{text-align:center;color:#24413C;font-family:Inter,system-ui,sans-serif;display:grid;gap:4px;transition:opacity .9s}
  #disFade small{letter-spacing:.32em;font-size:11px;opacity:.7}#disFade b{font-size:22px;font-weight:600}#disFade i{font-size:13px;font-style:normal;opacity:.75}`;
  document.head.appendChild(st);document.body.appendChild(e);return e;}
function startDischarge(){
  const q=LIFE.hospAt;DIS.name=q&&q.name?q.name:'the government hospital';
  /* Tony stands just inside the hospital gate, facing the road, and walks out to the pavement */
  let kerb=[P.x,P.y],door=null,dir=null;
  if(q){const n=nearestSeg(q.x,q.y,150,s=>!s.w.br);if(n.seg){const s=n.seg,ux=(s.bx-s.ax)/s.len,uy=(s.by-s.ay)/s.len;const t=clamp((q.x-s.ax)*ux+(q.y-s.ay)*uy,0,s.len);
      const F=[s.ax+ux*t,s.ay+uy*t];let dx=q.x-F[0],dy=q.y-F[1],L=Math.hypot(dx,dy);if(L<.5){dx=-uy;dy=ux;L=1;}dir=[dx/L,dy/L];
      const off=s.w.hw+1.4;kerb=[F[0]+dir[0]*off,F[1]+dir[1]*off];
      for(const k of[4.5,3.5,2.6,1.8]){const c=[kerb[0]+dir[0]*k,kerb[1]+dir[1]*k];if(footFree(c[0],c[1])&&footFree((c[0]+kerb[0])/2,(c[1]+kerb[1])/2)){door=c;break;}}}}
  if(!door){for(let a=0;a<8&&!door;a++){const ang=a/8*TAU;const c=[kerb[0]+Math.sin(ang)*3,kerb[1]-Math.cos(ang)*3];if(footFree(c[0],c[1]))door=c;}}
  if(!door)door=kerb.slice();
  P.x=door[0];P.y=door[1];P.px=P.x;P.py=P.y;P.s=0;P.h=hAng(kerb[0]-door[0],kerb[1]-door[1]);CAM.yaw=P.h;
  DIS.from=door;DIS.to=kerb;DIS.t=0;DIS.asked=false;gownOn();
  const e=disOverlay();e.querySelector('b').textContent=DIS.name;e.style.transition='none';e.style.opacity=1;e.querySelector('.dc').style.opacity=1;
  try{Snd.chime&&Snd.chime();}catch(_){}
}
/* runs after the original Get up handler (registered earlier), which has already put Tony at the kerb outside */
$('#hsBtn').addEventListener('click',()=>{try{startDischarge();}catch(e){console.warn('discharge',e);DIS.t=-1;}});

function disEase(x){x=clamp(x,0,1);return x*x*(3-2*x);}
{const _uf=updateFoot;updateFoot=function(dt){
  if(DIS.t>=0&&FOOT.on&&!FOOT.ride){
    DIS.t+=dt;const T=DIS.t;
    const e=$('#disFade');if(e){const f=1-disEase((T-.5)/1.9);e.style.opacity=f;e.querySelector('.dc').style.opacity=T<1.6?1:Math.max(0,1-(T-1.6)/.6);}
    if(T<DIS.dur){input.jx=0;input.jy=0;input.gas=false;input.brake=false;input.sprint=false;
      const k=disEase((T-.7)/(DIS.dur-.9));const tx=DIS.from[0]+(DIS.to[0]-DIS.from[0])*k,ty=DIS.from[1]+(DIS.to[1]-DIS.from[1])*k;
      const pS=Math.min(1.4,Math.hypot(tx-P.x,ty-P.y)/Math.max(dt,1e-3));const h=P.h;
      _uf(dt);P.x=tx;P.y=ty;P.h=h;P.s=pS;return;}
    DIS.t=-1;if(e)e.style.opacity=0;P.s=0;offerClothes();}
  return _uf(dt);};}

/* cinematic: start on Tony's face from the front, then swing round behind him */
{const _sc=setupCamera;setupCamera=function(dt,Pp,V,model){_sc(dt,Pp,V,model);
  if(DIS.t<0||!FOOT.on)return;const k=disEase((DIS.t-.6)/(DIS.dur-.6));if(k>=1)return;
  /* orbit: angle, distance and height around Tony blend from a front three-quarter view to the normal chase view */
  const ex=CAM.eye[0]-P.x,ez=CAM.eye[2]-P.y;const a1=Math.atan2(ex,ez),d1=Math.hypot(ex,ez),h1=CAM.eye[1];
  const a0=Math.atan2(Math.sin(P.h),-Math.cos(P.h))+.38,d0=2.5,h0=1.6;
  const a=a1+angDiff(a1,a0)*(1-k),d=d0+(d1-d0)*k,hh=h0+(h1-h0)*k;
  CAM.eye=[P.x+Math.sin(a)*d,hh,P.y+Math.cos(a)*d];const ct=[P.x,1.45,P.y];CAM.tgt=CAM.tgt.map((v,i)=>ct[i]+(v-ct[i])*k);CAM.fov=48+(CAM.fov-48)*k;
  M4.persp(CAM.proj,CAM.fov*Math.PI/180,glc.width/glc.height,.1,1400);M4.lookAt(CAM.view,CAM.eye,CAM.tgt,[0,1,0]);M4.mul(CAM.vp,CAM.proj,CAM.view);M4.invert(CAM.inv,CAM.vp);
  const dx=CAM.tgt[0]-CAM.eye[0],dz=CAM.tgt[2]-CAM.eye[2],dl=Math.hypot(dx,dz)||1;CAM.fwd=[dx/dl,0,dz/dl];CAM.right=[-dz/dl,0,dx/dl];};}

function offerClothes(){
  if(!profile.gown||DIS.asked||state!=='play')return;DIS.asked=true;
  const n=nearestClothes(P.x,P.y);
  let home=null,hd=1e9;try{for(const s of SAFES){if(s.x==null||(typeof owned==='function'&&!owned(s)))continue;const d=Math.hypot(s.x-P.x,s.y-P.y);if(d<hd){hd=d;home=s;}}}catch(_){}
  const btns=[];let text=`Tony walks out of ${DIS.name} in a hospital gown and slippers.`;
  if(n){text+=`\nNearest dress shop: ${n.q.name}, about ${fmD(n.d)} away. A new set of clothes costs ₹600.`;
    btns.push({label:'Guide me there',fn:()=>{setPin(n.q.x,n.q.y);WP.name=n.q.name;clothesMarks.on=true;toast(`Follow the purple line to ${n.q.name}`,'good');}});}
  if(home&&hd<6000){text+=`\nOr change at your safehouse wardrobe (${home.name}, ${fmD(hd)}).`;
    btns.push({label:n?'Go home instead':'Guide me home',fn:()=>{setPin(home.x,home.y);WP.name=home.name;toast(`Head to ${home.name} and open the wardrobe`,'good');}});}
  if(!n&&!home)text+='\nNo dress shop nearby. Any mall clothing store or safehouse wardrobe will do.';
  btns.push({label:'Not now',fn:()=>{clothesMarks.on=true;}});
  misModal('Back on your feet',text,btns);
}

/* ---------- buying clothes at a shop ---------- */
function clothesCtx(){
  if(!FOOT.on||FOOT.ride||INT.on||state!=='play')return null;const n=nearestClothes(P.x,P.y,12);if(!n)return null;
  return {k:'item',it:{fn:()=>shopClothes(n.q)},label:profile.gown?`Buy clothes · ₹600`:`Shop for clothes · ₹600`};}
{const _fc=findContext;findContext=function(){const c=clothesCtx();if(c)return c;return _fc();};}
function shopClothes(q){
  if(profile.wallet>=600){profile.wallet-=600;saveProfile();try{Snd.coin();}catch(_){}toast(`${q.name}: pick your outfit`,'gold');}
  else if(profile.gown){toast(`The shopkeeper at ${q.name} feels sorry for you: a plain outfit, on the house`,'good');}
  else{toast('A new outfit costs ₹600','bad');return;}
  if(WP.on&&Math.hypot(WP.x-q.x,WP.y-q.y)<40)clearPin();
  wardOpen();
}

/* dress shops show as purple squares on the radar while Tony is in the gown */
{const _fm=footMini;footMini=function(m,R,arrow){_fm(m,R,arrow);if(!profile.gown)return;for(const q of W.pois||[]){if(!isClothes(q)||Math.abs(q.x-P.x)>R||Math.abs(q.y-P.y)>R)continue;
  m.fillStyle='#B06CFF';m.fillRect(q.x-11,q.y-11,22,22);m.fillStyle='#FFF';m.fillRect(q.x-6,q.y-5,12,9);m.fillRect(q.x-9,q.y-5,18,3);}};}

Object.assign(window.__oosht||{},{DIS,GOWN,nearestClothes:(x,y,d)=>nearestClothes(x,y,d),startDischarge:()=>startDischarge(),profile,WP,gownOff:()=>gownOff(),hospital:w=>hospital(w),LIFE});
