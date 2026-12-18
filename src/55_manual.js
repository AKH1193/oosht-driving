/* ================= GTA 69: manual gearbox. A clutch pedal, a shifter (R, N, 1 to 5, or 6 on heavy vehicles), clutch slip
   when you pull away, per-gear top speeds, engine braking, grinding if you shift without the clutch, and stalling if you
   let the clutch out without throttle or lug the engine in too high a gear. START restarts it with the clutch in or in N.
   Settings > Controls > Gearbox switches back to automatic. Two-wheelers and electric vehicles stay automatic ================= */
if(settings.gearbox==null)settings.gearbox='manual';
SETS.push(['gearbox','Gearbox',[['manual','Manual (clutch)'],['auto','Automatic']]]);
try{UIS[1][1].push(['gearbox','Gearbox','seg']);}catch(e){}
const MAN={gear:0,eng:1,rpm:900,free:900,stalled:false,type:null,active:false,grindT:0,warnT:0};
const MAN_IDLE=850,MAN_RED=6500;
function manApplies(){const V=VEH[P.type];return state==='play'&&!FOOT.on&&!FLY.on&&settings.gearbox!=='auto'&&!!V&&!V.ev&&V.cat!=='two'&&P.type!=='bicycle';}
function manGears(){const V=VEH[P.type];return V&&V.cat==='heavy'?6:5;}
function manRatio(g){const G=manGears();return G===6?[0,.16,.27,.4,.56,.76,1][g]:[0,.25,.42,.62,.82,1][g];}
function manPull(g){const G=manGears();return G===6?[0,1.5,1.25,1.05,.85,.7,.55][g]:[0,1.4,1.12,.92,.72,.56][g];}
function manBrakeK(g){return [0,2.4,1.7,1.2,.9,.7,.55][g]||.5;}
function manReset(){MAN.gear=0;MAN.eng=1;MAN.stalled=false;MAN.rpm=MAN_IDLE;MAN.free=MAN_IDLE;MAN.type=P.type;}
function manGrind(msg){Snd.burst&&Snd.burst(.22,3200,1.2,.12,'bandpass');Hap.tick&&Hap.tick();if(msg)toast(msg,'bad','grind',1600);}
function manShift(d){if(!MAN.active)return;
  if(!input.clutch){manGrind('Press the clutch to change gear');return;}
  const G=manGears();let g=MAN.gear+d;g=clamp(g,-1,G);
  if(g===-1&&P.s>1){manGrind('Stop before selecting reverse');return;}
  if(MAN.gear===-1&&g>0&&P.s<-1){manGrind('Stop before selecting a forward gear');return;}
  MAN.gear=g;Snd.burst&&Snd.burst(.05,900,.8,.06,'lowpass');Hap.tick&&Hap.tick();}
function manStart(){if(!MAN.active||!MAN.stalled)return;
  if(!(input.clutch||MAN.gear===0)){toast('Press the clutch (or shift to N) to start','bad','mstart',1800);return;}
  MAN.stalled=false;MAN.rpm=MAN_IDLE;MAN.free=MAN_IDLE;try{Snd.burst(.5,180,1,.18,'lowpass');Snd.startEngine(VEH[P.type].engine,P.type);}catch(e){}toast('Engine started','good','mstart',1000);}
function manStall(why){if(MAN.stalled)return;MAN.stalled=true;MAN.rpm=0;try{Snd.stopEngine();Snd.thud&&Snd.thud(.25);}catch(e){}Hap.crash&&Hap.crash();CAM.shake=Math.max(CAM.shake,1.5);
  toast(why||'Stalled! Clutch in, then tap START','bad','stall',2600);}

{const _upM=updatePlayer;updatePlayer=function(dt){
  if(!manApplies()){MAN.active=false;manUI();return _upM(dt);}
  if(!MAN.active||MAN.type!==P.type){manReset();}MAN.active=true;
  const V=VEH[P.type];let top=V.top/3.6;if(P.cond<50)top*=.55+.45*P.cond/50;
  const gas=!!input.gas,brk=!!input.brake;
  /* the clutch bites gradually as you lift your foot, and drops out at once when you press */
  MAN.eng=input.clutch?Math.max(0,MAN.eng-dt*8):Math.min(1,MAN.eng+dt*1.7);
  const running=!MAN.stalled,g=MAN.gear,eng=MAN.eng;
  /* what the stock physics may do this frame: no drive without the engine connected; reverse only in R; brakes never reverse */
  input.gas=gas&&running&&g>0&&(eng>.05);
  let ownBrake=false;if(brk&&P.s<=.3){input.brake=false;ownBrake=true;}
  const s0=P.s;
  try{_upM(dt);}finally{input.gas=gas;input.brake=brk;}
  if(ownBrake){const d=V.brake*1.3*dt;P.s=Math.abs(P.s)<d?0:P.s-Math.sign(P.s)*d;P.vx=Math.sin(P.h)*P.s;P.vy=-Math.cos(P.h)*P.s;}
  /* forward gears: pull by gear, the limiter at each gear's top, slipping clutch still pulls while you rev */
  if(g>0&&running){const vmax=top*manRatio(g)*1.02,ds=P.s-s0;const wr=Math.abs(P.s)/(top*manRatio(g))*MAN_RED;
    const slipK=gas?Math.max(eng,.85):eng,lug=wr<1300&&eng>.9?.55:1;
    if(ds>0&&gas)P.s=s0+ds*manPull(g)*slipK*lug;
    if(P.s>vmax)P.s-=(P.s-vmax)*Math.min(1,dt*6);
    if(!gas&&eng>.5&&Math.abs(P.s)>.4)P.s-=Math.sign(P.s)*manBrakeK(g)*eng*dt;}
  /* reverse gear */
  if(g===-1&&running&&gas&&eng>.05){const k=Math.max(eng,.85);if(P.s>.3)P.s-=V.accel*.7*k*dt;else P.s=Math.max(P.s-V.accel*.75*k*dt,-top*.2);P.vx=Math.sin(P.h)*P.s;P.vy=-Math.cos(P.h)*P.s;}
  /* a stalled engine in gear with the clutch out drags the car to a stop */
  if(!running&&g!==0&&eng>.6)P.s*=Math.pow(.25,dt);
  /* engine speed: wheels through the gearbox, blended with the free-revving engine while the clutch slips */
  MAN.free+=(((gas&&running)?MAN_RED*.82:running?MAN_IDLE:0)-MAN.free)*Math.min(1,dt*(gas?3.2:2.2));
  let wr=0;if(g>0)wr=Math.abs(P.s)/(top*manRatio(g))*MAN_RED;else if(g===-1)wr=Math.abs(P.s)/(top*.2)*MAN_RED*.75;
  MAN.rpm=running?clamp(g===0?MAN.free:eng*wr+(1-eng)*MAN.free,0,MAN_RED*1.02):0;
  if(running&&g!==0&&eng>.6)MAN.rpm=Math.max(MAN.rpm,gas?MAN_IDLE:MAN.rpm);
  /* stalling: the clutch fully out with the engine turning too slowly to keep going */
  if(running&&g!==0&&eng>.92){const limit=gas?260:440;if(wr<limit){MAN.warnT+=dt;if(MAN.warnT>(gas?.35:.12)){MAN.warnT=0;manStall(Math.abs(P.s)<.5?'Stalled! Give it some gas as you lift the clutch':'Stalled! Too high a gear for this speed');}}else MAN.warnT=0;}
  /* new to the stick: GO in neutral at a standstill gets a hint */
  if(running&&g===0&&gas&&Math.abs(P.s)<.3){MAN.hintT=(MAN.hintT||0)+dt;if(MAN.hintT>1.2){MAN.hintT=-6;toast('In neutral: hold CLUTCH, tap ▲ for 1st, then ease off the clutch with GO','', 'mhint',4200);}}else if(MAN.hintT>0)MAN.hintT=0;
  manUI();};}

/* engine sound and the tachometer follow the real engine speed */
{const _enM=Snd.engine.bind(Snd);Snd.engine=function(ratio,thr){if(!MAN.active)return _enM(ratio,thr);if(MAN.stalled||!this.eng)return;
  const EP=this.eng.EP,idl=isFinite(EP.idle)?EP.idle:1200,mx=isFinite(EP.max)?EP.max:7000;const want=idl+(mx-idl)*clamp((MAN.rpm-MAN_IDLE)/(MAN_RED-MAN_IDLE),0,1.05);
  const rr=(want-idl)/(mx-idl),g0=EP.gears;EP.gears=1;try{_enM(clamp((rr-.2)/.8,0,1.25),thr&&MAN.gear!==0&&MAN.eng>.5?thr:thr*.6);}finally{EP.gears=g0;}};}
{const _crM=cabRpm;cabRpm=function(kmh){return MAN.active?MAN.rpm/1000:_crM(kmh);};}

/* ---------- controls: CLUTCH pedal, the shifter and START ---------- */
{const st=document.createElement('style');st.textContent=`
#hud .ctl-right .pedal.clutch{width:64px!important}#hud .ctl-right .pedal.clutch.on{background:rgba(120,190,255,.35)!important}
#gearBox{display:flex;flex-direction:column;align-items:center;gap:6px;margin-right:2px}
#gearBox button{width:52px;height:44px;border-radius:12px;border:2px solid rgba(255,255,255,.8);background:rgba(0,0,0,.26);color:#fff;font:800 20px/1 var(--ui,system-ui);touch-action:none}
#gearBox button:active{background:rgba(255,255,255,.28)}
#gearBox .gl{min-width:52px;text-align:center;font:900 26px/1 WCHud,'Roboto Mono',monospace;color:#fff;text-shadow:0 2px 4px rgba(0,0,0,.6)}
#gearBox .gl.n{color:#7CFFB0}#gearBox .gl.r{color:#FF9A7A}#gearBox .gl.x{color:#FF5A4E;font-size:15px}
#btnStart{position:absolute;right:calc(16px + env(safe-area-inset-right,0px));bottom:calc(150px + env(safe-area-inset-bottom,0px));padding:12px 18px;border-radius:14px;border:2px solid #FF5A4E;background:rgba(120,10,10,.55);color:#fff;font:800 15px/1 var(--ui,system-ui);letter-spacing:.1em;z-index:6}
`;document.head.appendChild(st);
 const cr=$('#hud .ctl-right')||document.querySelector('.ctl-right');
 if(cr){const gb=document.createElement('div');gb.id='gearBox';gb.innerHTML='<button id="gUp" aria-label="Shift up">▲</button><div class="gl n" id="gLbl">N</div><button id="gDn" aria-label="Shift down">▼</button>';
   const cl=document.createElement('button');cl.className='pedal clutch hit';cl.id='btnClutch';cl.setAttribute('aria-label','Clutch');cl.innerHTML='<span style="font:800 11px/1 var(--ui,system-ui);letter-spacing:.08em;color:#fff">CLUTCH</span>';
   const br=$('#btnBrake');cr.insertBefore(gb,br);cr.insertBefore(cl,br);
   hold(cl,()=>{input.clutch=1;},()=>{input.clutch=0;});
   const tap=(el,fn)=>el.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();fn();});tap($('#gUp'),()=>manShift(1));tap($('#gDn'),()=>manShift(-1));
   const sb=document.createElement('button');sb.id='btnStart';sb.className='hit';sb.textContent='START';sb.hidden=true;(document.getElementById('hud')||document.body).appendChild(sb);tap(sb,manStart);}
 /* keyboard: C hold for clutch, Q and E to shift, V to start */
 addEventListener('keydown',e=>{if(e.repeat)return;if(e.code==='KeyC')input.clutch=1;else if(e.code==='KeyE'&&MAN.active)manShift(1);else if(e.code==='KeyQ'&&MAN.active)manShift(-1);else if(e.code==='KeyV')manStart();});
 addEventListener('keyup',e=>{if(e.code==='KeyC')input.clutch=0;});}
function manUI(){const on=MAN.active;const gb=$('#gearBox'),cl=$('#btnClutch'),sb=$('#btnStart');if(!gb)return;
  if(gb.hidden===on)gb.hidden=!on;if(cl.hidden===on)cl.hidden=!on;const ss=!(on&&MAN.stalled);if(sb.hidden!==ss)sb.hidden=ss;if(!on)return;
  const l=$('#gLbl'),t=MAN.stalled?'STALL':MAN.gear===-1?'R':MAN.gear===0?'N':String(MAN.gear),c='gl'+(MAN.stalled?' x':MAN.gear===0?' n':MAN.gear===-1?' r':'');
  if(l.textContent!==t)l.textContent=t;if(l.className!==c)l.className=c;}
{const _raM=releaseAll;releaseAll=function(){input.clutch=0;return _raM.apply(this,arguments);};}
/* a new vehicle starts in neutral with the engine running */
{const _evM=enterVehicle;enterVehicle=function(c){const r=_evM(c);MAN.type=null;return r;};}
Object.assign(window.__oosht||{},{MAN,manShift:d=>manShift(d),manStart:()=>manStart(),manApplies:()=>manApplies()});
