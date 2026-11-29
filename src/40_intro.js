/* ================= WISE CITY: a rock-metal intro and a blockbuster logo reveal. An original synthesised track
   (double-kick drums, crash cymbals, palm-muted distorted power chords, a screaming lead) and, for the logo, a fast
   flip-through of comic-style panels from the city that slams into chrome-red WISE CITY lettering ================= */
Object.assign(INTRO_THEME,{bpm:152,root:40,metal:true,scale:[0,2,3,5,7,8,10],prog:[0,0,3,5,0,0,8,7]});
function gtrChain(){if(MUS.gtr)return MUS.gtr;const c=Snd.ctx;const ws=c.createWaveShaper();const n=2048,cur=new Float32Array(n);for(let i=0;i<n;i++){const x=i/(n-1)*2-1;cur[i]=Math.tanh(x*28)*.9;}ws.curve=cur;ws.oversample='2x';
  const pre=c.createGain();pre.gain.value=1;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=3600;lp.Q.value=.7;const pk=c.createBiquadFilter();pk.type='peaking';pk.frequency.value=900;pk.gain.value=-5;
  const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=80;const out=c.createGain();out.gain.value=.16;pre.connect(ws);ws.connect(hp);hp.connect(pk);pk.connect(lp);lp.connect(out);out.connect(MUS.bus);MUS.gtr=pre;return pre;}
/* one guitar hit: root, fifth and octave through the amp; palm-muted hits are short and dark */
function gtr(m,t,dur,vol,mute,lead){const c=Snd.ctx,dst=gtrChain();const g=c.createGain();const f=c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(mute?900:lead?5200:3200,t);f.connect(g);g.connect(dst);
  const notes=lead?[0]:[0,7,12];for(const iv of notes)for(const dt of lead?[0]:[-6,6]){const o=c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(mtof(m+iv),t);o.detune.value=dt;
    if(lead){const lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=6;lg.gain.value=14;lfo.connect(lg);lg.connect(o.detune);lfo.start(t+dur*.3);lfo.stop(t+dur+.05);}
    o.connect(f);o.start(t);o.stop(t+dur+.06);}
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.004);g.gain.setTargetAtTime(vol*(mute?.25:.7),t+.02,mute?.03:.25);g.gain.setTargetAtTime(0,t+dur,.03);}
function cymbal(t,v){const c=Snd.ctx,s=c.createBufferSource();s.buffer=Snd.noise;s.loop=true;const f=c.createBiquadFilter();f.type='highpass';f.frequency.value=5200;const g=c.createGain();s.connect(f);f.connect(g);g.connect(MUS.bus);
  g.gain.setValueAtTime(.32*v,t);g.gain.exponentialRampToValueAtTime(.001,t+1.3);s.start(t);s.stop(t+1.35);}
const RIFFS=[
  /* P palm mute, C open chord (rings for n steps), . rest */
  ['C4','.','.','.','P','.','P','P','C3','.','.','P','P','P','P','P'],
  ['C2','.','P','P','C2','.','P','P','C2','.','P','P','C4','.','.','.'],
  ['P','P','P','P','C2','.','P','P','P','P','C2','.','P','P','C2','.']];
const LEADS=[[12,null,15,null,17,null,15,12,null,10,12,null,null,null,7,null],[19,null,17,15,null,17,null,15,12,null,15,null,12,null,10,null]];
{const _ss=schedStep;schedStep=function(st,t,s){if(!st.metal)return _ss(st,t,s);
  const step=60/st.bpm/4,bar=Math.floor(s/16),i=s%16,root=st.root+st.prog[bar%st.prog.length];
  /* drums: crash on every bar's downbeat, snare on 2 and 4, double kick in the back half of each phrase */
  if(i===0)cymbal(t,bar%2?.7:1);
  const dbl=bar%4>=2;if(dbl?true:[0,3,6,8,10,14].includes(i))drum('kick',t,dbl?.75:1);
  if(i===4||i===12)drum('snare',t,1.25);if(i%2===0)drum('hat',t,.7);
  /* rhythm guitar riff */
  const r=RIFFS[bar%RIFFS.length][i];if(r&&r!=='.'){const n=r.length>1?+r.slice(1):1;gtr(root,t,step*(r[0]==='P'?.9:n*.95),r[0]==='P'?.55:.75,r[0]==='P',false);}
  /* bass doubles the root */
  if(i%2===0)tone('sawtooth',mtof(root-12),t,step*1.6,.16,{lp:400});
  /* lead guitar from the second phrase */
  if(bar>=4){const L=LEADS[bar%2][i];if(L!=null)gtr(root+12+L,t,step*1.8,.42,false,true);}};}
/* ---------- the logo beat ---------- */
const FLIP={pal:['#FF2E63','#08D9D6','#FFC72C','#7B2FF7','#FF8A00','#00C896','#FF3FA4','#2E8BFF']};
function halftone(c,w,h,col,a){c.save();c.globalAlpha=a;c.fillStyle=col;const s=Math.max(6,w/70);for(let y=0;y<h;y+=s)for(let x=(y/s)%2?s/2:0;x<w;x+=s){c.beginPath();c.arc(x,y,s*.22,0,TAU);c.fill();}c.restore();}
function panel(c,w,h,k,dpr){/* a quick comic-style frame from around the city */
  const bg=FLIP.pal[k%FLIP.pal.length],fg='#0B0716';c.fillStyle=bg;c.fillRect(0,0,w,h);halftone(c,w,h,'rgba(0,0,0,.25)',1);
  c.save();c.translate(w/2,h*.62);const s=Math.min(w,h)/400;c.scale(s,s);c.fillStyle=fg;c.strokeStyle=fg;c.lineWidth=6;
  const kind=k%7;
  if(kind===0){for(let i=-6;i<=6;i++){const bh=60+((i*37+k*11)%9)*18;c.fillRect(i*42-18,-bh,36,bh);}}
  else if(kind===1){/* auto-rickshaw */c.beginPath();c.moveTo(-110,0);c.lineTo(-110,-70);c.quadraticCurveTo(-60,-140,40,-130);c.lineTo(110,-60);c.lineTo(110,0);c.fill();for(const x of[-70,80]){c.beginPath();c.arc(x,0,28,0,TAU);c.fill();}}
  else if(kind===2){/* Tony, cap on, mid-stride */c.beginPath();c.arc(0,-190,26,0,TAU);c.fill();c.fillRect(-30,-222,60,14);c.fillRect(-28,-160,56,90);c.save();c.translate(-14,-70);c.rotate(.35);c.fillRect(-10,0,20,80);c.restore();c.save();c.translate(14,-70);c.rotate(-.4);c.fillRect(-10,0,20,80);c.restore();c.save();c.translate(-28,-150);c.rotate(-.7);c.fillRect(-9,0,18,70);c.restore();c.save();c.translate(28,-150);c.rotate(.9);c.fillRect(-9,0,18,70);c.restore();}
  else if(kind===3){/* police lights */for(const[x,col]of[[-60,'#FF2E2E'],[60,'#2E6BFF']]){c.fillStyle=col;c.beginPath();c.arc(x,-90,48,0,TAU);c.fill();}c.fillStyle=fg;c.fillRect(-120,-40,240,40);}
  else if(kind===4){vidhana(c,0,0,1.3);}
  else if(kind===5){/* a ₹500 brick */c.fillStyle='#B9B6AE';c.fillRect(-120,-110,240,110);c.fillStyle=fg;c.fillRect(-40,-110,18,110);c.fillRect(22,-110,18,110);c.font='900 64px WCDisplay,Impact';c.textAlign='center';c.fillText('₹500',0,-130);}
  else{/* palms */for(const x of[-110,0,110]){c.fillRect(x-6,-200,12,200);for(let a=0;a<6;a++){c.save();c.translate(x,-200);c.rotate(-Math.PI/2+(a-2.5)*.5);c.fillRect(0,-5,90,10);c.restore();}}}
  c.restore();
  /* speed lines */c.save();c.globalAlpha=.25;c.strokeStyle='#fff';c.lineWidth=2*dpr;for(let i=0;i<14;i++){const a=i/14*TAU+k;c.beginPath();c.moveTo(w/2+Math.cos(a)*w*.32,h/2+Math.sin(a)*h*.32);c.lineTo(w/2+Math.cos(a)*w,h/2+Math.sin(a)*h);c.stroke();}c.restore();}
function chromeLogo(c,w,h,t,dpr){const px=Math.round(Math.min(h*.3,w*.15));const sc=t<.25?1.5-ease(t/.25)*.5:1;
  c.save();c.translate(w/2,h*.46);c.scale(sc,sc);c.font=`900 ${px}px WCDisplay,Impact,sans-serif`;c.textAlign='center';c.textBaseline='middle';
  const txt='WISE CITY';try{c.letterSpacing=Math.round(px*.04)+'px';}catch(e){}
  /* deep extrusion */for(let d=10;d>0;d--){c.fillStyle=`rgb(${40+d*4},0,${8+d})`;c.fillText(txt,d*dpr*.9,d*dpr*.9);}
  /* chrome-red face */const g=c.createLinearGradient(0,-px*.5,0,px*.5);g.addColorStop(0,'#FFE3E3');g.addColorStop(.18,'#FF5A5A');g.addColorStop(.5,'#C8001E');g.addColorStop(.52,'#7A0012');g.addColorStop(.8,'#E0182F');g.addColorStop(1,'#FFB0B0');
  c.lineWidth=px*.06;c.strokeStyle='#F4F4F6';c.strokeText(txt,0,0);c.fillStyle=g;c.fillText(txt,0,0);
  /* light sweep across the letters */const q=clamp((t-.35)/.9,0,1);if(q>0&&q<1){c.save();c.globalCompositeOperation='source-atop';const sx=-w*.5+q*w;const sg=c.createLinearGradient(sx-px,0,sx+px,0);sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(.5,'rgba(255,255,255,.85)');sg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=sg;c.fillText(txt,0,0);c.restore();}
  c.restore();
  /* tagline */const a=clamp((t-.7)/.4,0,1);if(a>0){c.save();c.globalAlpha=a;c.font=`700 ${Math.round(px*.16)}px WCHud,system-ui`;c.textAlign='center';c.fillStyle='#F4F4F6';try{c.letterSpacing=Math.round(px*.05)+'px';}catch(e){}c.fillText('NAMMA BENGALURU · NO RULES',w/2,h*.46+px*.72);c.restore();}}
{const _if=introFilm;introFilm=function(c,w,h,dpr,T){
  if(T<9){if(T<1){FLIP.hit=false;FLIP.last=-1;}return _if(c,w,h,dpr,T);}
  if(!FLIP.cued){FLIP.cued=true;FLIP.last=-1;}
  const t=T-9;
  if(t<2.3){/* flip-through: each panel shorter than the last */const k=Math.floor(Math.pow(t/2.3,.62)*16);const sk=(t*7)%1;
    if(k!==FLIP.last){FLIP.last=k;try{Snd.burst(.06,2600,.9,.07,'highpass');if(k%4===0)Hap.tick&&Hap.tick();}catch(e){}}
    c.save();c.translate(w*.5,0);c.transform(1,0,(.5-sk)*.18,1,0,0);c.translate(-w*.5,0);panel(c,w,h,k,dpr);c.restore();
    c.fillStyle='rgba(0,0,0,.35)';c.fillRect(0,0,w,h*.09);c.fillRect(0,h*.91,w,h*.09);
    if(t>2.05){c.fillStyle=`rgba(255,255,255,${(t-2.05)/.25})`;c.fillRect(0,0,w,h);}
    return false;}
  FLIP.hit=true;
  const u=t-2.3;
  /* dark red stage with the panels still flickering faintly behind */
  const bg=c.createRadialGradient(w/2,h*.46,h*.05,w/2,h*.5,w*.7);bg.addColorStop(0,'#3A0610');bg.addColorStop(1,'#07020A');c.fillStyle=bg;c.fillRect(0,0,w,h);
  c.save();c.globalAlpha=.08;panel(c,w,h,Math.floor(u*10)+3,dpr);c.restore();c.fillStyle='rgba(7,2,10,.55)';c.fillRect(0,0,w,h);
  if(u<.18){c.fillStyle=`rgba(255,255,255,${1-u/.18})`;c.fillRect(0,0,w,h);}
  chromeLogo(c,w,h,u,dpr);
  /* sparks */c.save();c.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const a=i*2.399,r=(u*1.6+((i*.137)%1))%1;const x=w/2+Math.cos(a)*r*w*.55,y=h*.46+Math.sin(a)*r*h*.5;c.fillStyle=`rgba(255,${120+((i*53)%120)},60,${(1-r)*.8})`;c.fillRect(x,y,3*dpr,3*dpr);}c.restore();
  const fo=clamp((T-13.3)/.7,0,1);if(fo>0){c.fillStyle=`rgba(0,0,0,${fo})`;c.fillRect(0,0,w,h);}
  if(T>=FILM_END){FLIP.cued=false;FLIP.hit=false;return true;}
  return false;};}
/* the original cue list fires a boom at 9.3 s; the flip-through now owns the logo hit */
Object.assign(window.__oosht||{},{Snd,musPlay:(a,b)=>musPlay(a,b),INTRO_THEME,MUS,FLIP,introFilm:(a,b,c,d,e)=>introFilm(a,b,c,d,e)});
