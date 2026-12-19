/* ================= GTA 69: walking and driving keep their own camera views, and a chair is somewhere you can get up from ================= */

/* ---------- separate camera views: whatever you pick in a vehicle stays with vehicles, on foot has its own ---------- */
const FOOTCAMS=['chase','far','cockpit'],FOOTCAM_NAME={chase:'Normal view',far:'Top view',cockpit:'First person'};
if(!FOOTCAMS.includes(settings.camFoot))settings.camFoot='chase';
function camOnFoot(){return FOOT.on&&!FOOT.ride&&!FLY.on;}
function camApply(){CAM.mode=camOnFoot()?settings.camFoot:(settings.cam||'chase');}
{const _gf=goFoot;goFoot=function(){const r=_gf.apply(this,arguments);camApply();return r;};}
{const _lf=leaveFoot;leaveFoot=function(){const r=_lf.apply(this,arguments);CAM.mode=settings.cam||'chase';return r;};}
/* the camera button cycles the views that make sense for where Tony is */
$('#camBtn').addEventListener('click',e=>{if(!camOnFoot())return;e.stopImmediatePropagation();
  const i=FOOTCAMS.indexOf(settings.camFoot);settings.camFoot=FOOTCAMS[(i+1)%FOOTCAMS.length];CAM.mode=settings.camFoot;saveSettings();
  toast(FOOTCAM_NAME[CAM.mode],'','cam',300);},true);
/* a camera button among the on-foot controls */
{const foot=$('.ctl-foot');if(foot&&!$('#fCam')){const b=document.createElement('button');b.className='abtn hit';b.id='fCam';b.setAttribute('aria-label','Change camera view');
  b.innerHTML=$('#camBtn').innerHTML;b.addEventListener('click',()=>$('#camBtn').click());foot.appendChild(b);
  const st=document.createElement('style');st.textContent=`#hud .ctl-foot #fCam{position:absolute;right:104px;bottom:100px;width:62px;height:62px;display:flex;align-items:center;justify-content:center}
#hud .ctl-foot #fCam svg{width:26px;height:26px;fill:#fff}`;document.head.appendChild(st);}}
/* a game loaded while on foot starts in the on-foot view */
setTimeout(()=>{try{if(state==='play')camApply();}catch(e){}},0);

/* ---------- interior chairs: sit, stay put, get up by moving or tapping Stand up ---------- */
function seatSpot(){const s=LIFE.seated;if(!s||!s.c)return null;return IL(s.c.ix,s.c.iz);}
function standUpInt(){const s=LIFE.seated;if(!s)return;LIFE.seated=null;if(LIFE.eat)return;
  const t=s.t,c=s.c;if(t&&c){let dx=c.ix-t.ix,dz=c.iz-t.iz;const d=Math.hypot(dx,dz)||1;dx/=d;dz/=d;
    let ix=clamp(t.ix+dx*1.55,-INT.W/2+.4,INT.W/2-.4),iz=clamp(t.iz+dz*1.55,.4,INT.D-.4);
    for(const o of INT.obst){if(o[0]===t.ix&&o[1]===t.iz)continue;const ex=ix-o[0],ez=iz-o[1],e=Math.hypot(ex,ez),rr=o[2]+.32;if(e<rr&&e>0){ix=o[0]+ex/e*rr;iz=o[1]+ez/e*rr;}}
    const w=IL(ix,iz);P.x=w[0];P.y=w[1];}
  P.s=0;M4.model(P.M,P.x,0,P.y,-P.h,0,0);Hap.tick&&Hap.tick();}
{const _ui=updateInterior;updateInterior=function(dt){
  if(LIFE.seated&&!LIFE.eat){
    const jm=Math.hypot(input.jx||0,input.jy||0);
    if(jm>.2||input.gas||input.atk)standUpInt();
    else{const w=seatSpot();const t=LIFE.seated.t;P.s=0;
      const jx=input.jx,jy=input.jy,g=input.gas;input.jx=0;input.jy=0;input.gas=false;try{_ui(dt);}finally{input.jx=jx;input.jy=jy;input.gas=g;}
      if(w){P.x=w[0];P.y=w[1];if(t){const tw=IL(t.ix,t.iz);P.h=hAng(tw[0]-w[0],tw[1]-w[1]);}M4.model(P.M,P.x,0,P.y,-P.h,0,0);}
      return;}}
  _ui(dt);
  /* people inside are solid too */
  if(!LIFE.seated&&INT.on){for(const n of INT.npcs){if(n.pose==='seat'||/^eat/.test(n.pose||''))continue;const w=IL(n.ix,n.iz),dx=P.x-w[0],dy=P.y-w[1],d=Math.hypot(dx,dy);
    if(d<.55&&d>.001){P.x=w[0]+dx/d*.55;P.y=w[1]+dy/d*.55;M4.model(P.M,P.x,0,P.y,-P.h,0,0);}}}};}
{const _ic=interiorContext;interiorContext=function(){if(INT.on&&LIFE.seated&&!LIFE.eat)return {k:'item',it:{fn:standUpInt},label:'Stand up'};return _ic.apply(this,arguments);};}
{const _lb=leaveBuilding;leaveBuilding=function(){LIFE.seated=null;return _lb.apply(this,arguments);};}

Object.assign(window.__oosht||{},{camApply,standUpInt,FOOTCAMS,updateInteriorZ:dt=>updateInterior(dt),interiorContextZ:()=>interiorContext(),goFootZ:(a,b)=>goFoot(a,b),leaveFootZ:()=>leaveFoot()});
