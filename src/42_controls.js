/* ================= WISE CITY: steering that works. Arrow buttons that take touches and sit clear of the radar,
   tilt steering from gravity (native sensor in the app, the browser's motion sensor elsewhere), and settings that
   close when you tap outside, with a Save button ================= */

/* ---------- arrows: they were drawn but could not be touched; now they take touches and sit beside the radar ---------- */
{const pad=$('#arrowPad');if(pad){pad.querySelectorAll('.ar').forEach(b=>b.classList.add('hit'));
  const st=document.createElement('style');st.textContent=`
#hud #arrowPad{left:calc(16px + 128px + 22px + env(safe-area-inset-left,0px));bottom:calc(18px + env(safe-area-inset-bottom,0px));gap:18px;z-index:7}
#hud #arrowPad .ar{pointer-events:auto;width:calc(80px*var(--bs,1));height:calc(80px*var(--bs,1));background:rgba(0,0,0,.28);border:2px solid rgba(255,255,255,.8)}
#hud #arrowPad .ar.on{background:rgba(255,255,255,.3);color:#fff;border-color:#fff}
#hud.idle #arrowPad{opacity:1!important}`;document.head.appendChild(st);}}

/* ---------- tilt: the angle of the phone's long edge against gravity, so it works held upright or flat ---------- */
const TILT={v:0,src:'',last:0,deg:0};
if(settings.tiltInv==null)settings.tiltInv='0';
SETS.push(['tiltInv','Tilt direction',[['0','Normal'],['1','Reversed']]]);
Object.defineProperty(input,'tilt',{configurable:true,get(){return TILT.v;},set(){}});
function tiltFrom(gx,gy,gz,rot){const g=Math.hypot(gx,gy,gz)||9.81;
  /* rot: 1 = top of the phone to the left, 3 = to the right, 0/2 = portrait */
  const a=rot===1?gy:rot===3?-gy:rot===2?gx:-gx;const deg=Math.asin(clamp(a/g,-1,1))*180/Math.PI;
  TILT.deg=deg;tiltRaw=deg;const k=clamp((deg-tiltZero)/24,-1,1)*(settings.tiltInv==='1'?-1:1);
  /* small dead zone so a steady hand drives straight */
  TILT.v=Math.abs(k)<.06?0:Math.sign(k)*(Math.abs(k)-.06)/.94;}
window.__tiltG=function(gx,gy,gz,rot){TILT.src='native';TILT.last=performance.now();tiltFrom(+gx,+gy,+gz,rot|0);};
window.addEventListener('devicemotion',e=>{if(TILT.src==='native'&&performance.now()-TILT.last<1000)return;const a=e.accelerationIncludingGravity;if(!a||a.x==null)return;
  const ang=orientAngle();const rot=ang===90?1:(ang===270||ang===-90)?3:ang===180?2:0;TILT.src='web';TILT.last=performance.now();tiltFrom(a.x,a.y,a.z,rot);});
/* re-centre whenever a drive starts in tilt mode, so the way you hold the phone is "straight" */
{const _spT=startPlay;startPlay=function(k){_spT(k);if(settings.steer==='tilt')setTimeout(()=>{tiltZero=TILT.deg;},300);};}
{const _evT=enterVehicle;enterVehicle=function(c){const r=_evT(c);if(settings.steer==='tilt')tiltZero=TILT.deg;return r;};}
calibrateTilt=function(){tiltZero=TILT.deg||tiltRaw||0;};
/* a tilt-mode hint with a re-centre button */
{const b=document.createElement('button');b.id='tiltZero';b.className='hit';b.textContent='Re-centre tilt';b.addEventListener('click',()=>{calibrateTilt();toast('Tilt centred','good');});
  const st=document.createElement('style');st.textContent=`#tiltZero{display:none;position:absolute;left:calc(16px + 128px + 22px + env(safe-area-inset-left,0px));bottom:calc(30px + env(safe-area-inset-bottom,0px));pointer-events:auto;padding:10px 14px;border-radius:22px;background:rgba(0,0,0,.35);border:2px solid rgba(255,255,255,.8);color:#fff;font:800 13px WCHud,system-ui}
#hud.m-drive.tilt #tiltZero{display:block}#hud.m-drive.tilt #joyZone{display:none!important}`;document.head.appendChild(st);$('#hud').appendChild(b);
  setInterval(()=>{const h=$('#hud');if(h)h.classList.toggle('tilt',settings.steer==='tilt');},300);}

/* ---------- settings: Save button, and a tap outside the panel goes back ---------- */
{const card=$('#settings .card');const foot=document.createElement('div');foot.className='row';foot.style.cssText='position:sticky;bottom:-1px;justify-content:flex-end;gap:10px;margin:10px -4px -4px;padding:10px 4px 6px;background:inherit;border-top:1px solid rgba(255,255,255,.08);z-index:2';
  foot.innerHTML='<button class="btn primary" id="setSave">Save</button>';card.appendChild(foot);
  const done=()=>{try{saveSettings();}catch(e){}closeSettings();};
  $('#setSave').addEventListener('click',()=>{done();toast('Settings saved','good');});
  $('#settings').addEventListener('click',e=>{if(e.target===$('#settings'))done();});
  $('#setClose').textContent='Back';}
/* the same for the other pop-up panels */
for(const [id,close] of [['modScr',()=>garClose()],['wardScr',()=>{$('#wardScr').hidden=true;}]]){
  document.addEventListener('click',e=>{const el=document.getElementById(id);if(el&&!el.hidden&&e.target===el)close();});}
Object.assign(window.__oosht||{},{TILT,tiltFrom:(a,b,c,d)=>tiltFrom(a,b,c,d)});
/* hints and area banners never sit on top of a menu */
{const st=document.createElement('style');st.textContent=`body.notplay #tutHint,body.notplay #distBan,body.notplay #bark{display:none!important}`;document.head.appendChild(st);
  setInterval(()=>{document.body.classList.toggle('notplay',state!=='play'||[...document.querySelectorAll('.screen.scrim,#modScr,#wardScr')].some(e=>!e.hidden));},200);}
