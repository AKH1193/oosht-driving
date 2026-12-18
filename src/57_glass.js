/* ================= GTA 69: liquid-glass controls. Every on-screen button is a rounded pane of frosted glass:
   blurred and saturated backdrop, a soft white sheen from the top, a bright rim, a gentle shadow, and it presses in ================= */
{const st=document.createElement('style');st.textContent=`html body #hud{--lgBg:linear-gradient(160deg,rgba(255,255,255,.30) 0%,rgba(255,255,255,.10) 42%,rgba(255,255,255,.05) 60%,rgba(255,255,255,.16) 100%),linear-gradient(rgba(16,20,28,.34),rgba(16,20,28,.34));
  --lgRim:inset 0 1.5px 1px rgba(255,255,255,.75),inset 0 -1.5px 2px rgba(0,0,0,.22),inset 0 0 0 1px rgba(255,255,255,.22);
  --lgDrop:0 8px 22px rgba(0,0,0,.28),0 2px 4px rgba(0,0,0,.18)}html body #hud .ctl-right .pedal,html body #hud .ctl-foot .abtn,html body #hud .ctl-act > *,html body #hud .pedal,html body #hud .abtn,html body #hud .horn,html body #hud .usebtn,html body #hud #gearBox button,html body #gTL button,html body #hud .gbtn,html body #btnStart,html body #gStat .wbox,html body #hud .ctl-act button{
  background:var(--lgBg)!important;-webkit-backdrop-filter:blur(16px) saturate(175%);backdrop-filter:blur(16px) saturate(135%);
  border:1px solid rgba(255,255,255,.5)!important;box-shadow:var(--lgRim),var(--lgDrop)!important;color:#fff;
  transition:transform .12s ease,background .12s ease,box-shadow .12s ease}
/* the sheen: a curved highlight across the top of each pane */
html body #hud .ctl-right .pedal::before,html body #hud .ctl-foot .abtn::before,html body #hud .ctl-act > *::before,html body #hud .pedal::before,html body #hud .abtn::before,html body #hud .horn::before,html body #hud .usebtn::before,html body #hud #gearBox button::before,html body #gTL button::before,html body #hud .gbtn::before,html body #btnStart::before,html body #gStat .wbox::before,html body #hud .ctl-act button::before{
  content:"";position:absolute;left:6%;right:6%;top:3%;height:46%;border-radius:inherit;pointer-events:none;
  background:radial-gradient(120% 90% at 50% 0%,rgba(255,255,255,.55),rgba(255,255,255,.12) 55%,rgba(255,255,255,0) 72%)}html body #hud .ctl-right .pedal,html body #hud .ctl-right .horn,html body #hud #gearBox button,html body #gTL button,html body #gStat .wbox,html body #hud .ctl-act button{position:relative}
/* shapes: tall pills for pedals, circles for the round buttons, a soft square for the weapon */
html body #hud .ctl-right .pedal{border-radius:999px!important}html body #hud .ctl-right .pedal.clutch{border-radius:999px!important}html body #hud #gearBox button{border-radius:50%!important;width:50px;height:50px}html body #hud .abtn,html body #hud .horn,html body #gTL button,html body #hud .gbtn,html body #hud .ctl-act button,html body #hud.m-foot .usebtn{border-radius:50%!important}html body #btnStart{border-radius:999px!important;border-color:rgba(255,120,110,.8)!important;background:linear-gradient(160deg,rgba(255,110,100,.55),rgba(170,20,20,.35))!important}html body #gStat .wbox{border-radius:20px!important;background:linear-gradient(160deg,rgba(255,120,210,.45),rgba(150,70,255,.28))!important}
/* pressed: the glass dips and brightens */
html body #hud .ctl-right .pedal.on,html body #hud .ctl-foot .abtn.on,html body #hud .ctl-act > .on,html body #hud .pedal.on,html body #hud .abtn.on,html body #hud .horn.on,html body #hud .pedal:active,html body #hud .abtn:active,html body #hud #gearBox button:active,html body #gTL button:active,html body #hud .ctl-act button:active,html body #btnStart:active{
  transform:scale(.95);background:linear-gradient(160deg,rgba(255,255,255,.46),rgba(255,255,255,.2))!important;box-shadow:var(--lgRim),0 3px 10px rgba(0,0,0,.25)!important}html body #hud .ctl-right .pedal.brake.hard.hard{background:linear-gradient(160deg,rgba(255,90,80,.6),rgba(200,20,20,.4))!important}html body #hud .ctl-right .pedal.clutch.on.on{background:linear-gradient(160deg,rgba(140,200,255,.55),rgba(60,120,220,.3))!important}
/* the joystick: a glass well with a glass knob */
html body #joy{background:radial-gradient(circle,rgba(255,255,255,.10) 0 34%,rgba(255,255,255,.05) 35% 100%)!important;-webkit-backdrop-filter:blur(10px) saturate(160%);backdrop-filter:blur(10px) saturate(160%);
  border:1px solid rgba(255,255,255,.45)!important;box-shadow:inset 0 1.5px 1px rgba(255,255,255,.55),inset 0 -2px 6px rgba(0,0,0,.2),0 6px 18px rgba(0,0,0,.22)}html body #joyRing{border-color:rgba(255,255,255,.2)!important}html body #joyKnob{background:radial-gradient(circle at 40% 28%,rgba(255,255,255,.85),rgba(255,255,255,.38) 45%,rgba(255,255,255,.18) 75%)!important;border:1px solid rgba(255,255,255,.7)!important;
  box-shadow:inset 0 -3px 6px rgba(0,0,0,.18),0 4px 12px rgba(0,0,0,.3)!important}
/* the radar wears a glass bezel too */
html body #hud #mini{border:3px solid rgba(255,255,255,.55)!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.6),0 0 0 1px rgba(0,0,0,.25),0 8px 22px rgba(0,0,0,.35)!important}html body #gearBox .gl{text-shadow:0 1px 2px rgba(0,0,0,.6)}
`;document.head.appendChild(st);
 /* stay last in the head so nothing added later outranks it */
 setTimeout(()=>document.head.appendChild(st),1500);addEventListener('load',()=>document.head.appendChild(st));}
