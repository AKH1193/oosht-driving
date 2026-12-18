/* ================= WISE CITY: GTA-style HUD. Clock, money, health, armour and wanted stars stacked top right with the
   weapon box beside them; round radar bottom left; outline icon buttons (enter vehicle, fist, run, jump; camera, horn,
   exit, hand brake, pedals); a phone for jobs and rides; and far less text on screen ================= */
const IC={
  fist:'<path d="M7 11V7.5a1.5 1.5 0 0 1 3 0V10m0-2.5V6a1.5 1.5 0 0 1 3 0v4m0-3a1.5 1.5 0 0 1 3 0v3.5m0-1.5a1.5 1.5 0 0 1 3 0V14c0 3.5-2.5 6-6 6h-1c-3 0-5-2-6-4.5L4.5 12a1.6 1.6 0 0 1 2.5-1.8L8.5 12"/>',
  gun:'<path d="M3 9h15l2-2h1v4h-3l-1 2h-4l-1 2H9l-1 5H5l1-5-1-1V9z"/><circle cx="13" cy="12.5" r=".8"/>',
  run:'<circle cx="14" cy="4" r="2"/><path d="M11 8l-3 3 2 2m1-5l4 1 2 3m-6-4l-1 6 3 3v5m-2-8l-4 4H5"/>',
  jump:'<circle cx="16" cy="4" r="2"/><path d="M4 12l4-1 3-3 4 1 2 4 3 1M11 8l-1 6-4 4m4-4l5 2 1 4"/><path d="M2 20h6" opacity=".6"/>',
  car:'<path d="M4 16v-3l2-5h12l2 5v3H4z"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/><path d="M6.5 12h11"/>',
  enter:'<path d="M3 17v-3l2-4h9l2 4v3H3z"/><circle cx="6" cy="17.5" r="1.6"/><circle cx="13" cy="17.5" r="1.6"/><path d="M17 3v6m0 0l-2.5-2.5M17 9l2.5-2.5"/>',
  exit:'<path d="M3 17v-3l2-4h9l2 4v3H3z"/><circle cx="6" cy="17.5" r="1.6"/><circle cx="13" cy="17.5" r="1.6"/><path d="M19 9V3m0 0l-2.5 2.5M19 3l2.5 2.5"/>',
  horn:'<path d="M4 10v4h3l6 4V6L7 10H4z"/><path d="M16 9c1 .8 1.5 1.8 1.5 3s-.5 2.2-1.5 3M18.5 6.5c1.7 1.4 2.5 3.300 2.5 5.5s-.8 4.1-2.5 5.5"/>',
  cam:'<path d="M4 8h3l2-2h6l2 2h3v11H4V8z"/><circle cx="12" cy="13" r="3.2"/>',
  hb:'<circle cx="12" cy="12" r="7.5"/><path d="M10 15.5v-7h2.6a2.2 2.2 0 0 1 0 4.4H10"/><path d="M3.5 6.5A10 10 0 0 0 3.5 17.5M20.5 6.5a10 10 0 0 1 0 11" opacity=".7"/>',
  radio:'<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M7 9l9-5"/><circle cx="8" cy="14.5" r="2.5"/><path d="M14 13h4m-4 3h4"/>',
  nos:'<path d="M9 21V9l3-5 3 5v12H9z"/><path d="M9 13h6"/><path d="M12 21v2" opacity=".7"/>',
  pause:'<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
  phone:'<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M10.5 18.5h3"/>',
  heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
  shield:'<path d="M12 3l7 3v6c0 4-3 7.5-7 9-4-1.5-7-5-7-9V6l7-3z"/>'};
const ico=(k,fill)=>`<svg viewBox="0 0 24 24" class="gi${fill?' f':''}" aria-hidden="true">${IC[k]}</svg>`;
const pedalIco=g=>`<svg viewBox="0 0 40 52" class="gp" aria-hidden="true"><rect x="3" y="3" width="34" height="46" rx="6"/>${[0,1,2,3,4,5].map(r=>[0,1,2].map(c=>`<rect x="${9+c*8}" y="${9+r*6.4}" width="${g?6:6}" height="${g?3.6:3.6}" rx="1"/>`).join('')).join('')}</svg>`;
{const st=document.createElement('style');st.textContent=`
#hud .hud-tl,#hud #wanted,#hud #road,#hud #clock,#hud .btncol,#hud #btnWpn,#hud #wpnChip{display:none!important}
#hud .hud-tc{top:calc(6px + env(safe-area-inset-top,0px))}
#hud .sig{padding:3px 8px;gap:6px;background:rgba(0,0,0,.35);border:0}#hud .sig span{display:none}#hud .sig b{font-size:18px}#hud .sig .lamps i{width:9px;height:9px}
/* the stat stack */
#gStat{position:absolute;top:calc(8px + env(safe-area-inset-top,0px));right:calc(12px + 128px + 14px + env(safe-area-inset-right,0px));display:flex;gap:10px;align-items:flex-start;pointer-events:none;z-index:3}
#gStat .col{display:grid;justify-items:end;gap:0;font-family:WCDisplay,Impact,sans-serif;font-weight:800;line-height:1;letter-spacing:.03em;
  text-shadow:-2px -2px 0 #000,2px -2px 0 #000,-2px 2px 0 #000,2px 2px 0 #000,0 3px 4px rgba(0,0,0,.5)}
#gStat .clk{font-size:30px;color:#8FE6FF}#gStat .money{font-size:28px;color:#74F08A}
#gStat .row{display:flex;align-items:center;gap:6px;font-size:24px}#gStat .hp{color:#FF6FB4}#gStat .ar{color:#7FD3FF}
#gStat .row svg{width:22px;height:22px;fill:currentColor;filter:drop-shadow(0 0 1.5px #000) drop-shadow(0 0 1.5px #000)}
#gStat .stars{display:flex;gap:2px;margin-top:2px}#gStat .stars svg{width:20px;height:20px;fill:rgba(20,30,60,.55);stroke:#9FB8FF;stroke-width:1.4;filter:drop-shadow(0 1px 1px #000)}
#gStat .stars svg.on{fill:#3FA0FF;stroke:#fff;animation:gst .5s steps(2) infinite}@keyframes gst{50%{fill:#FF3B5C}}
#gStat .vh{display:none;margin-top:3px;justify-items:end;gap:3px}#hud.m-drive #gStat .vh{display:grid}
#gStat .spd{font-size:22px;color:#FFE27A}#gStat .spd small{font-size:13px;margin-left:3px}
#gStat .bar{width:110px;height:6px;border-radius:3px;background:rgba(0,0,0,.55);border:1px solid rgba(0,0,0,.8);overflow:hidden}#gStat .bar i{display:block;height:100%}
#gStat .wbox{pointer-events:auto;width:62px;height:62px;border-radius:14px;background:linear-gradient(160deg,#FF5FC0,#9B3BFF);border:3px solid #fff;display:grid;place-items:center;box-shadow:0 2px 8px rgba(0,0,0,.45);padding:0;color:#fff;position:relative}
#gStat .wbox svg{width:38px;height:38px;fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#gStat .wbox small{position:absolute;bottom:-16px;left:50%;transform:translateX(-50%);font:800 11px WCHud,system-ui;white-space:nowrap;text-shadow:0 0 3px #000,0 0 3px #000}
#hud.m-drive #gStat .wbox,#hud.m-fly #gStat .wbox{display:none}
#gTrip{position:absolute;top:calc(68px + env(safe-area-inset-top,0px));left:calc(16px + env(safe-area-inset-left,0px));max-width:260px;text-align:left;font:700 13px WCHud,system-ui;color:#fff;text-shadow:0 0 3px #000,0 1px 2px #000;pointer-events:none}
#gTrip b{color:#FFC72C}
/* radar top right, clear of the joystick; the stat stack sits to its left */
#hud #mini{position:absolute;right:calc(12px + env(safe-area-inset-right,0px));top:calc(10px + env(safe-area-inset-top,0px));left:auto;bottom:auto;width:128px;height:128px;border:3px solid #26282C;box-shadow:0 0 0 2px rgba(240,238,232,.9),0 3px 10px rgba(0,0,0,.5);opacity:1!important;z-index:4}
#hud #wpChip{top:calc(10px + 128px + 10px + env(safe-area-inset-top,0px));right:calc(12px + env(safe-area-inset-right,0px));left:auto;bottom:auto;max-width:180px;padding:2px 8px;font-size:11px;background:rgba(0,0,0,.45);border:0;max-width:200px;overflow:hidden;text-overflow:ellipsis}
#hud .trip{display:none!important}
/* top-left pause and phone */
#gTL{position:absolute;top:calc(10px + env(safe-area-inset-top,0px));left:calc(14px + env(safe-area-inset-left,0px));display:flex;gap:10px;z-index:4}
#gTL #btnRadio{display:none}#hud.m-drive #gTL #btnRadio:not([hidden]){display:grid}#gTL #btnRadio .gi{width:60%;height:60%}
#gTL button,.gbtn{width:48px;height:48px;border-radius:50%;background:rgba(0,0,0,.28);border:2px solid rgba(255,255,255,.78);display:grid;place-items:center;padding:0;color:#fff}
.gi{width:26px;height:26px;fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.gi.f{fill:#fff;stroke:none}
#hud #footBar{display:none!important}#hud.phone #footBar{display:flex!important}
#hud.phone #gTrip{display:none}#hud.phone #footBar{position:absolute;top:calc(66px + env(safe-area-inset-top,0px));left:calc(14px + env(safe-area-inset-left,0px));flex-direction:column;align-items:stretch;gap:6px;padding:8px;border-radius:16px;background:rgba(8,10,16,.82);border:2px solid #FF4FB0;z-index:20}
#hud.phone #footBar .sbtn{min-height:40px;font-size:14px}
/* round outline action buttons */
#hud .abtn,#hud .horn,#hud .usebtn{background:rgba(0,0,0,.26)!important;border:2px solid rgba(255,255,255,.8)!important;color:#fff;box-shadow:0 2px 6px rgba(0,0,0,.35)}
#hud .abtn.on,#hud .horn.on{background:rgba(255,255,255,.25)!important}
#hud .abtn .gi{width:60%;height:60%}
#hud .ctl-foot{width:190px;height:270px}
#hud .ctl-foot #btnJump{right:0;bottom:0;width:78px;height:78px}
#hud .ctl-foot #btnRun{right:92px;bottom:0;width:78px;height:78px}
#hud .ctl-foot #btnAtk{right:0;bottom:92px;width:84px;height:84px;border-color:#fff!important}
#hud.m-foot .usebtn{right:calc(16px + 4px + env(safe-area-inset-right,0px))!important;bottom:calc(16px + 190px*var(--bs) + env(safe-area-inset-bottom,0px))!important;width:72px;height:72px;min-height:0;border-radius:50%!important;padding:0;display:grid;place-items:center;max-width:none;overflow:visible}
#hud .usebtn svg{width:34px;height:34px}#hud .usebtn span{position:absolute;top:100%;margin-top:3px;left:50%;transform:translateX(-50%);font:800 11px WCHud,system-ui;white-space:nowrap;color:#fff;text-shadow:0 0 3px #000,0 0 3px #000}
/* driving: two pedals bottom right, a two-column stack of round buttons above */
#hud .ctl-right{display:flex!important;gap:12px;align-items:flex-end;grid-template-columns:none!important}
#hud .ctl-right .pedal{width:78px!important;height:96px!important;border-radius:14px!important;background:rgba(0,0,0,.26)!important;border:2px solid rgba(255,255,255,.8)!important;padding:0!important;display:grid;place-items:center;font-size:0!important}
#hud .ctl-right .pedal .gp{width:46px;height:60px;fill:none;stroke:#fff;stroke-width:2}#hud .ctl-right .pedal .gp rect+rect{fill:#fff;stroke:none}
#hud .ctl-right .pedal.on{background:rgba(255,255,255,.28)!important}#hud .ctl-right .pedal.brake.hard{background:rgba(255,40,30,.55)!important;border-color:#FF3B30!important}
#hud .ctl-act{right:calc(14px + env(safe-area-inset-right,0px))!important;bottom:calc(16px + 108px*var(--bs) + env(safe-area-inset-bottom,0px))!important;display:grid!important;grid-template-columns:52px 52px;grid-auto-flow:row;direction:rtl;gap:8px 30px;align-items:center;justify-items:center}
#hud .ctl-act>*{direction:ltr;width:52px!important;height:52px!important;border-radius:50%!important;font-size:0!important;padding:0!important;position:static!important;display:grid;place-items:center}
#hud .ctl-act>[hidden]{display:none!important}
#hud.m-foot .ctl-right,#hud.m-foot .ctl-act,#hud.m-ride .ctl-right,#hud.m-ride .ctl-act,#hud.m-pad .ctl-right,#hud.m-pad .ctl-act{display:none!important}
#hud.phone #footBar{opacity:1!important;pointer-events:auto!important}#hud.phone:not(.m-foot) #footBar .sbtn:not(#fbMis):not(#fbMap){display:none}#hud.phone #footBar .sbtn{min-height:34px!important}
/* less text */
#hud #toast{top:calc(46px + env(safe-area-inset-top,0px));opacity:1}#hud .toast{background:none;border:0;font:800 15px WCHud,system-ui;color:#fff;text-shadow:-1px -1px 0 #000,1px -1px 0 #000,-1px 1px 0 #000,1px 1px 0 #000}
#hud .toast.bad{color:#FF8A80}#hud .toast.good{color:#8CF2A8}#hud .toast.gold{color:#FFD54F}#hud .toast:not(:last-child){display:none}
#hud #radioChip{top:calc(70px + env(safe-area-inset-top,0px));bottom:auto;background:none;border:0;font:800 18px WCDisplay,Impact,sans-serif;letter-spacing:.04em;color:#FFC72C;text-shadow:-2px -2px 0 #000,2px -2px 0 #000,-2px 2px 0 #000,2px 2px 0 #000}
#hud #radioChip i{color:#fff}
#hud #misHud{top:auto;bottom:calc(14px + env(safe-area-inset-bottom,0px));background:none;border:0;max-width:min(520px,46vw)}
#hud #misHud #mhObj{font-size:15px;text-shadow:0 0 3px #000,0 1px 3px #000}#hud #misHud #mhSub{display:none}#hud #misHud b{text-shadow:0 0 3px #000}
#tutHint{font-size:14px!important;padding:4px 12px!important;bottom:calc(120px + env(safe-area-inset-bottom,0px))!important;background:rgba(0,0,0,.45)!important}
#hud .attrib{font-size:9px;opacity:.55}`;document.head.appendChild(st);}

/* ---------- build the new elements ---------- */
const HUDG={};
(function(){const hud=$('#hud');
  const s=document.createElement('div');s.id='gStat';s.innerHTML=`<div class="col"><b class="clk">12:00</b><b class="money">₹00000000</b><div class="row hp">${ico('heart',1)}<span>100</span></div><div class="row ar" hidden>${ico('shield',1)}<span>0</span></div>
    <div class="stars">${[0,1,2,3,4,5].map(()=>'<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z"/></svg>').join('')}</div>
    <div class="vh"><b class="spd">0<small>KM/H</small></b><div class="bar" title="Condition"><i class="cnd" style="background:#FFC72C"></i></div><div class="bar" title="Fuel"><i class="ful" style="background:#4FC3F7"></i></div></div></div>
    <button class="wbox hit" aria-label="Switch weapon">${ico('fist')}<small>FISTS</small></button>`;hud.appendChild(s);
  s.querySelector('.wbox').addEventListener('click',()=>{cycleWeapon(false);Snd.tick();});
  const tp=document.createElement('div');tp.id='gTrip';hud.appendChild(tp);
  const tl=document.createElement('div');tl.id='gTL';tl.innerHTML=`<button class="hit" id="gPause" aria-label="Pause">${ico('pause',1)}</button><button class="hit" id="gPhone" aria-label="Phone: jobs and rides">${ico('phone')}</button>`;hud.appendChild(tl);
  $('#gPause').addEventListener('click',()=>$('#pauseBtn').click());
  $('#gPhone').addEventListener('click',()=>{hud.classList.toggle('phone');Snd.tick&&Snd.tick();});
  $('#footBar').addEventListener('click',e=>{if(e.target.closest('button'))setTimeout(()=>hud.classList.remove('phone'),60);});
  hud.appendChild($('#mini'));hud.appendChild($('#footBar'));{const fb=$('#footBar');for(const[id,l,t]of[['fbMis','Missions','#misBtn'],['fbMap','Map','#mini']]){const b=document.createElement('button');b.className='sbtn';b.id=id;b.textContent=l;b.addEventListener('click',()=>$(t).click());fb.appendChild(b);}}tl.appendChild($('#btnRadio'));$('#btnRadio').className='abtn hit';
  /* camera button joins the driving stack; horn and hand brake move into it too */
  const act=$('.ctl-act');const cam=document.createElement('button');cam.className='abtn hit';cam.id='gCam';cam.setAttribute('aria-label','Change camera view');cam.addEventListener('click',()=>$('#camBtn').click());
  for(const el of[$('#btnNos'),$('#btnHorn'),cam,$('#btnHB'),$('#btnExit')])if(el)act.appendChild(el);
  $('#btnHB').className='abtn hit';$('#btnHorn').className='abtn hit';
  /* icon faces: code that writes a label into these buttons now just picks the icon */
  const face=(el,fn)=>{if(!el)return;const draw=v=>{el.dataset.lbl=v;const h=fn(v);if(el.dataset.ih!==h){el.dataset.ih=h;el.innerHTML=h;}};
    Object.defineProperty(el,'textContent',{configurable:true,get(){return el.dataset.lbl||'';},set(v){draw(String(v));}});draw(el.dataset.lbl||'');};
  face($('#btnAtk'),v=>ico(v==='FIRE'?'gun':'fist'));face($('#btnRun'),()=>ico('run'));face($('#btnJump'),()=>ico('jump'));
  face($('#btnExit'),()=>ico('exit'));face($('#btnHorn'),()=>ico('horn'));face($('#btnHB'),()=>ico('hb'));face(cam,()=>ico('cam'));
  face($('#btnRadio'),()=>ico('radio'));face($('#btnNos'),()=>ico('nos'));
  face($('#btnBrake'),()=>pedalIco(0));face($('#btnGas'),()=>pedalIco(1));
  /* radio station name shows for 2.5 s, GTA style, then goes */
  const rc=$('#radioChip');let rt=0;new MutationObserver(()=>{if(rc.hidden)return;rc.style.opacity='1';clearTimeout(rt);rt=setTimeout(()=>{rc.style.opacity='0';},2500);}).observe(rc,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden']});
  rc.style.transition='opacity .5s';
})();
/* joystick rests to the right of the radar and stays almost invisible until touched */
joyRest=function(){const z=jz.getBoundingClientRect(),R=joyR();return [z.left+16+128+26+R,z.bottom-R-28];};
{const st=document.createElement('style');st.textContent=`#hud #joyZone:not(.on) #joy{opacity:.22}`;document.head.appendChild(st);}
setTimeout(()=>{try{joyReset();}catch(e){}},0);

/* ---------- keep the stack in step with the game ---------- */
const pad=(n,w)=>String(Math.max(0,Math.floor(n))).padStart(w,'0');
setInterval(()=>{if(state!=='play'&&state!=='pause')return;const s=$('#gStat');if(!s)return;
  const ct=($('#clock').textContent||'').match(/(\d{1,2}):(\d{2})\s*(am|pm)?/i);let hh='',mm='';if(ct){let h=+ct[1];if(ct[3]){const pm=/pm/i.test(ct[3]);if(pm&&h<12)h+=12;if(!pm&&h===12)h=0;}hh=pad(h,2);mm=ct[2];}
  const clk=s.querySelector('.clk');const ctx=hh?hh+':'+mm:'';if(clk.textContent!==ctx)clk.textContent=ctx;
  const mo='₹'+pad(moneyShown(),8);const me=s.querySelector('.money');if(me.textContent!==mo)me.textContent=mo;
  const hp=Math.round(LIFE.hp||0);const hs=s.querySelector('.hp span');if(hs.textContent!==String(hp))hs.textContent=hp;
  const ar=Math.round(profile.armor||0);const ae=s.querySelector('.ar');ae.hidden=!ar;if(ar)ae.querySelector('span').textContent=ar;
  const lv=Math.min(6,COP.level||0);s.querySelectorAll('.stars svg').forEach((e,i)=>e.classList.toggle('on',i<lv));
  if(!FOOT.on){s.querySelector('.spd').firstChild.nodeValue=String(Math.round(Math.abs(P.s)*3.6));s.querySelector('.cnd').style.width=clamp(P.cond,0,100)+'%';s.querySelector('.ful').style.width=clamp(P.fuel,0,100)+'%';}
  const w=WPN[LIFE.cur];const wb=s.querySelector('.wbox');const wk=w&&w.gun?'gun':'fist';if(wb.dataset.k!==wk+(w&&w.name)){wb.dataset.k=wk+(w&&w.name);wb.innerHTML=ico(wk)+'<small></small>';}
  const sm=wb.querySelector('small');const lab=w?(w.gun?(profile.inv.ammo[w.gun]||0)+'':w.name.split(' ')[0].toUpperCase()):'';if(sm.textContent!==lab)sm.textContent=lab;
  const tr=$('#trip'),gt=$('#gTrip');const th=tr&&!/Finding a passenger/.test(tr.textContent)?tr.innerHTML:'';if(gt.innerHTML!==th)gt.innerHTML=th;
},200);
Object.assign(window.__oosht||{},{HUDG});
