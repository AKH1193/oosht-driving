/* ================= WISE CITY: DOOMSDAY intro and score. A 38-second cinematic built around the WISE CITY title card
   (storm clouds, emerald and gold lightning, teaser cards, rapid silhouette cuts, a logo slam and a static-filled aftermath)
   scored live in D minor at 88 BPM: cathedral organ, a ticking clock, sub drone, cello ostinato, a four-note heroic horn
   motif that resolves down into minor, bending trombones, taiko and anvils, rising violins, an analog arpeggio and a dark
   choir. The same engine plays the 2:30 main-menu theme, a 30-second loading loop and a Rift sting ================= */
const DOOM={bus:null,verb:null,img:null,imgOk:false};
{const im=new Image();im.onload=()=>{DOOM.imgOk=true;};im.src='gta69_logo.jpg';DOOM.img=im;}
const STEP88=60/88/4;
/* the arrangement, by seconds: intro is the score compressed to 38 s, the menu theme runs the full 2:30 */
const DOOM_INTRO={name:'doom-intro',doom:true,bpm:88,len:38,sec:[['omen',0],['motif',8.18],['incursion',16.36],['climax',25.9],['after',32.73]]};
const DOOM_MENU={name:'doom-menu',doom:true,bpm:88,len:150,loop:true,sec:[['omen',0],['motif',35.45],['incursion',76.36],['climax',111.8],['after',136.4]]};
const DOOM_LOAD={name:'doom-load',doom:true,bpm:88,len:30,loop:true,sec:[['load',0]]};
function dBus(){const c=Snd.ctx;if(DOOM.bus)return DOOM.bus;
  const out=c.createGain();out.gain.value=0;const comp=c.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=4;const lim=c.createDynamicsCompressor();lim.threshold.value=-4;lim.ratio.value=20;lim.attack.value=.002;lim.release.value=.15;out.connect(comp);comp.connect(lim);lim.connect(Snd.master);
  const cv=c.createConvolver();const L=c.sampleRate*3.4,buf=c.createBuffer(2,L,c.sampleRate);for(let ch=0;ch<2;ch++){const d=buf.getChannelData(ch);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,2.6);}cv.buffer=buf;
  const vg=c.createGain();vg.gain.value=.42;cv.connect(vg);vg.connect(out);DOOM.bus=out;DOOM.verb=cv;
  /* follow the music bus volume and fades */
  setInterval(()=>{try{const v=MUS.bus?MUS.bus.gain.value:0;DOOM.bus.gain.setTargetAtTime(MUS.st&&MUS.st.doom?v*1.5:0,c.currentTime,.06);}catch(e){}},50);return out;}
function dOut(node,send){node.connect(dBus());if(send)node.connect(DOOM.verb);}
function denv(g,t,a,peak,hold,r){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.setValueAtTime(peak,t+a+hold);g.gain.exponentialRampToValueAtTime(.0001,t+a+hold+r);}
function voice(type,f,t,dur,vol,o){o=o||{};const c=Snd.ctx,g=c.createGain();const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(o.lp||1200,t);if(o.lpTo)lp.frequency.exponentialRampToValueAtTime(o.lpTo,t+dur);lp.Q.value=o.q||.7;
  for(const dt of o.det||[0]){const os=c.createOscillator();os.type=type;os.frequency.setValueAtTime(f,t);os.detune.value=dt;if(o.bend)os.detune.linearRampToValueAtTime(dt+o.bend,t+dur);
    if(o.vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=o.vib;lg.gain.value=o.vibD||8;l.connect(lg);lg.connect(os.detune);l.start(t+.15);l.stop(t+dur+o.r);}os.connect(lp);os.start(t);os.stop(t+(o.a||.01)+dur+(o.r||.2)+.05);}
  lp.connect(g);dOut(g,o.send!==false);denv(g,t,o.a||.01,vol,dur,o.r||.2);}
function noiseB(t,dur,vol,type,f,q,send,a){const c=Snd.ctx,s=c.createBufferSource();s.buffer=Snd.noise;s.loop=true;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q||1;const g=c.createGain();s.connect(fl);fl.connect(g);dOut(g,send);denv(g,t,a||.003,vol,0,dur);s.start(t,Math.random()*.3);s.stop(t+dur+(a||0)+.1);}
const dN=m=>mtof(m);
/* ---------------- instruments ---------------- */
const DI={
  tick(t,v){noiseB(t,.03,.22*v,'bandpass',3600,6,false);voice('sine',2100,t,.005,.05*v,{a:.001,r:.04,send:false,lp:5000});},
  sub(t,dur,v){voice('sine',dN(26),t,dur,.2*v,{a:1.2,r:1.5,send:false,lp:200});voice('sawtooth',dN(38),t,dur,.08*v,{a:1.5,r:1.5,lp:140});},
  organ(notes,t,dur,v){for(const m of notes){for(const[h,amp]of[[1,1],[2,.55],[4,.25],[.5,.45]])voice(h===.5?'triangle':'sine',dN(m)*h,t,dur,.05*v*amp,{a:.25,r:1.8,lp:3200,det:[-4,4]});voice('square',dN(m),t,dur,.012*v,{a:.3,r:1.6,lp:1600});}},
  cello(m,t,v){voice('sawtooth',dN(m),t,STEP88*1.4,.11*v,{a:.008,r:.12,lp:900,lpTo:500,det:[-6,6]});},
  horn(m,t,dur,v){voice('sawtooth',dN(m),t,dur,.1*v,{a:.09,r:.5,lp:1100,det:[-5,5],vib:5.2,vibD:7});voice('triangle',dN(m-12),t,dur,.05*v,{a:.1,r:.5,lp:800});},
  bone(ms,t,dur,v,bend){for(const m of ms)voice('sawtooth',dN(m),t,dur,.075*v,{a:.12,r:.4,lp:700,lpTo:1500,det:[-8,8],bend:bend||0});},
  taiko(t,v){const c=Snd.ctx,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(46,t+.35);o.connect(g);dOut(g,true);denv(g,t,.004,.95*v,.02,.6);o.start(t);o.stop(t+.8);noiseB(t,.12,.25*v,'lowpass',700,.7,true);},
  anvil(t,v){for(const[f,a]of[[1180,1],[1735,.7],[2510,.55],[3320,.4],[4410,.25]])voice('sine',f,t,.01,.07*v*a,{a:.001,r:.9,send:true,lp:9000});noiseB(t,.05,.3*v,'highpass',3000,1,true);},
  snare(t,v){noiseB(t,.12,.28*v,'bandpass',1900,.9,true);},
  violin(m,t,v){voice('sawtooth',dN(m),t,STEP88*.9,.045*v,{a:.02,r:.12,lp:4200,det:[-9,9],vib:6,vibD:9});},
  arp(m,t,v){voice('square',dN(m),t,STEP88*.55,.045*v,{a:.004,r:.08,lp:1800,lpTo:700,q:6,send:false});},
  choir(ms,t,dur,v){const c=Snd.ctx;for(const m of ms)for(const dt of[-11,0,9]){const o=c.createOscillator();o.type='sawtooth';o.frequency.value=dN(m);o.detune.value=dt;
      const g=c.createGain();for(const[f,q,amp]of[[650,6,1],[1080,8,.6],[2650,10,.25]]){const b=c.createBiquadFilter();b.type='bandpass';b.frequency.value=f;b.Q.value=q;const bg=c.createGain();bg.gain.value=amp;o.connect(b);b.connect(bg);bg.connect(g);}
      dOut(g,true);denv(g,t,.5,.16*v,dur,1.2);o.start(t);o.stop(t+dur+1.8);}},
  braam(t,v){for(const m of[26,38,45,50])voice('sawtooth',dN(m),t,1.6,.12*v,{a:.04,r:1.6,lp:220,lpTo:2600,det:[-14,0,13],q:1.2});noiseB(t,1.4,.18*v,'lowpass',400,.7,true,.05);},
  thunder(t,v){noiseB(t,3.5,.45*v,'lowpass',160,.5,true,.25);noiseB(t+.4,2.2,.25*v,'lowpass',90,.5,true,.3);},
  stat(t,dur,v){noiseB(t,dur,.06*v,'highpass',2200,.7,false,.3);for(let i=0;i<8;i++)noiseB(t+Math.random()*dur,.02,.12*v,'bandpass',5000,2,false);},
};
/* harmony and the motif */
const DCH={Dm:[50,53,57,62],Bb:[46,50,53,58],Gm:[43,50,55,58],A:[45,49,52,57],F:[41,48,53,57]};
const DMOTIF=[[0,62,6],[6,69,2],[8,74,7],[16,70,10]];/* D4 . A4 . D5 . then down to Bb4 */
function doomStep(st,t,s){
  const sec=s*STEP88,L=st.len;const pos=st.loop?sec%L:sec;if(!st.loop&&sec>=L)return;
  let k=st.sec[0][0],k0=0;for(const[n,a]of st.sec)if(pos>=a){k=n;k0=a;}const ss=Math.round((pos-k0)/STEP88),bar=Math.floor(ss/16),i=ss%16;
  if(k==='load'){const b=Math.floor(ss/16);if(i%2===0)DI.tick(t,.8);if(i%2===0)DI.cello([38,38,50,38,38,38,41,40][(i/2)|0],t,.9);if(i===0&&b%2===0)DI.sub(t,STEP88*32,.8);if(i%4===0)DI.arp([50,53,57,62][(i/4)%4],t,.6);return;}
  if(k==='omen'){if(i%4===0||(st===DOOM_MENU&&i%2===0&&bar>3))DI.tick(t,1);
    if(ss===0)DI.sub(t,(st.sec[1][1]-k0),1);if(ss===0)DI.thunder(t+.5,.5);
    const ch=st===DOOM_INTRO?[['Dm',0],['Bb',1],['A',2]]:[['Dm',1],['Bb',3],['A',5],['Dm',8],['Gm',10],['A',12]];for(const[c,b]of ch)if(bar===b&&i===0)DI.organ(DCH[c],t,STEP88*14,.75);return;}
  if(k==='motif'){DI.tick(t,.9);if(i%2===0)DI.cello([38,38,50,38,38,38,41,40][(i/2)|0],t,1);
    if(ss===0)DI.sub(t,(st.sec[2][1]-k0),.9);
    const mb=bar%2,mi=mb*16+i;for(const[o,m,len]of DMOTIF)if(mi===o)DI.horn(m,t,STEP88*len,bar>=2?1.1:.9);
    if(mb===1&&i===12)DI.bone([50,51,45],t,STEP88*10,1,-90);
    if(i===0&&bar%2===0)DI.organ(bar%4===0?DCH.Dm:DCH.Bb,t,STEP88*30,.5);return;}
  if(k==='incursion'){DI.tick(t,.8);if(i%2===0)DI.cello([38,38,50,38,38,38,41,40][(i/2)|0],t,1.1);
    if([0,3,6,10,12].includes(i))DI.taiko(t,1);if(i===4||i===12)DI.anvil(t,.9);
    if(bar%2===1&&i>=8){DI.snare(t,.4+(i-8)*.08);DI.snare(t+STEP88/2,.4+(i-8)*.08);}
    if(bar%2===0){const sc=[62,64,65,67,69,70,72,74,76,77,79,81,82,84,86,88];DI.violin(sc[i],t,1);}
    const ch=[DCH.Dm,DCH.Bb,DCH.Gm,DCH.A][bar%4];DI.arp(ch[i%4]+12,t,1);
    if(i===0&&bar%4===0)DI.bone([38,45],t,STEP88*12,.8);
    for(const[o,m,len]of DMOTIF)if((bar%2)*16+i===o&&bar>=2)DI.horn(m,t,STEP88*len,.8);return;}
  if(k==='climax'){if(i%2===0)DI.cello([38,38,50,38,38,38,41,40][(i/2)|0],t,1.2);DI.tick(t,.7);
    if([0,2,3,6,8,10,11,12,14].includes(i))DI.taiko(t,1.1);if(i%4===0)DI.anvil(t,1);
    const ch=[DCH.Dm,DCH.Bb,DCH.Gm,DCH.A][bar%4];if(i===0){DI.organ(ch,t,STEP88*15,1.2);DI.choir([ch[0]-12,ch[1]-12,ch[2]-12],t,STEP88*14,1);}
    DI.arp(ch[i%4]+12,t,1.1);const mb=bar%2,mi=mb*16+i;for(const[o,m,len]of DMOTIF)if(mi===o){DI.horn(m,t,STEP88*len,1.3);DI.bone([m-12,m-24],t,STEP88*len,1.1);}
    if(ss===0)DI.braam(t,1);return;}
  if(k==='after'){if(ss===0){DI.braam(t,1.3);DI.anvil(t,1.3);DI.taiko(t,1.4);DI.bone([38,39,45],t,STEP88*3,1.3);DI.organ([38],t+.05,STEP88*2,1);
      voice('sine',dN(38),t+.6,4.5,.09,{a:.02,r:5,lp:1800});voice('sine',dN(50),t+.6,4.5,.05,{a:.02,r:5,lp:1800});DI.thunder(t+2.2,.8);DI.stat(t+1.2,4,1);}}}
{const _ss=schedStep;schedStep=function(st,t,s){if(st&&st.doom){dBus();try{doomStep(st,t,s);}catch(e){}return;}return _ss(st,t,s);};}
function doomSting(){try{if(!Snd.ctx||!settings.sound)return;dBus();const t=Snd.ctx.currentTime+.02;const was=MUS.st&&MUS.st.doom;DOOM.bus.gain.setTargetAtTime(.5,t,.02);DI.braam(t,1.2);DI.organ([62,63,69],t,1.2,1.2);
  if(!was)setTimeout(()=>{try{DOOM.bus.gain.setTargetAtTime(0,Snd.ctx.currentTime,.5);}catch(e){}},3200);}catch(e){}}

/* ---------------- the film ---------------- */
const DF={clouds:null,bolts:[],last:-1,cuts:[],sparks:[],T0:0,music:false,shake:0,flash:0,lastT:0};
function cloudLayer(w,h,seed,col){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');const r=mulberry32(seed);
  for(let i=0;i<260;i++){const x=r()*w,y=r()*h,rad=(.05+r()*.18)*w;const g=c.createRadialGradient(x,y,0,x,y,rad);const a=.05+r()*.09;g.addColorStop(0,`rgba(${col[0]},${col[1]},${col[2]},${a})`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-rad,y-rad,rad*2,rad*2);}
  return cv;}
function dBolt(x0,y0,x1,y1,dev,depth,out){if(depth===0){out.push([x0,y0,x1,y1]);return;}const mx=(x0+x1)/2+(Math.random()-.5)*dev,my=(y0+y1)/2+(Math.random()-.5)*dev*.5;
  dBolt(x0,y0,mx,my,dev/2,depth-1,out);dBolt(mx,my,x1,y1,dev/2,depth-1,out);if(depth>2&&Math.random()<.28){const a=Math.atan2(y1-y0,x1-x0)+(Math.random()-.5)*1.4,l=Math.hypot(x1-x0,y1-y0)*.4;dBolt(mx,my,mx+Math.cos(a)*l,my+Math.sin(a)*l,dev/3,depth-2,out);}}
function newBolt(w,h,col,x){const segs=[];const sx=x??(Math.random()*w),ex=sx+(Math.random()-.5)*w*.5;dBolt(sx,-h*.05,ex,h*(.6+Math.random()*.5),w*.18,7,segs);DF.bolts.push({segs,t:.35,col});DF.flash=Math.max(DF.flash,.35);}
function drawBolts(c,dt,dpr){c.save();c.globalCompositeOperation='lighter';c.lineCap='round';
  for(let k=DF.bolts.length-1;k>=0;k--){const b=DF.bolts[k];b.t-=dt;if(b.t<=0){DF.bolts.splice(k,1);continue;}const a=Math.min(1,b.t/.2)*(Math.random()<.15?.3:1);
    for(const[lw,al]of[[10,.12],[4,.35],[1.6,1]]){c.strokeStyle=`rgba(${b.col},${a*al})`;c.lineWidth=lw*dpr;c.beginPath();for(const s of b.segs){c.moveTo(s[0],s[1]);c.lineTo(s[2],s[3]);}c.stroke();}}
  c.restore();}
function dSky(c,w,h,T,dpr,push){if(!DF.clouds||DF.clouds.w!==w){DF.clouds={w,a:cloudLayer(w,h,11,[40,90,70]),b:cloudLayer(w,h,29,[90,110,60]),c:cloudLayer(w,h,47,[20,50,40])};}
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#020806');g.addColorStop(.55,'#05140F');g.addColorStop(1,'#010302');c.fillStyle=g;c.fillRect(0,0,w,h);
  const z=1+push;for(const[L,sp,al]of[[DF.clouds.c,4,1],[DF.clouds.a,10,1],[DF.clouds.b,18,.8]]){c.save();c.globalAlpha=al;c.translate(w/2,h/2);c.scale(z,z);c.translate(-w/2,-h/2);const ox=(T*sp*dpr)%w;c.drawImage(L,-ox,0);c.drawImage(L,w-ox,0);c.restore();}
  if(DF.flash>0){c.fillStyle=`rgba(120,255,170,${DF.flash*.25})`;c.fillRect(0,0,w,h);}}
function dCard(c,w,h,txt,a,size,dpr,y){if(a<=0)return;c.save();c.globalAlpha=a;const px=Math.round(Math.min(h*size,w*size*.55));c.font=`300 ${px}px WCHud,"Helvetica Neue",Arial,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#EAF5EE';
  try{c.letterSpacing=Math.round(px*.38)+'px';}catch(e){}c.shadowColor='rgba(80,255,160,.35)';c.shadowBlur=18*dpr;c.fillText(txt,w/2+px*.19,y??h/2);c.restore();}
function dSil(c,w,h,k){c.save();c.translate(w/2,h*.78);const s=Math.min(w,h)/380;c.scale(s,s);c.fillStyle='#020504';
  const kind=k%9;
  if(kind===0){for(let i=-9;i<=9;i++){const bh=80+((i*37+k*11)%9)*26+(i===0?120:0);c.fillRect(i*30-13,-bh,26,bh);if(i===0){c.fillRect(-4,-bh-60,8,60);}}}
  else if(kind===1){for(const x of[-150,-60,40,140]){c.fillRect(x-5,-230,10,230);for(let a=0;a<7;a++){c.save();c.translate(x,-230);c.rotate(-Math.PI/2+(a-3)*.45);c.fillRect(0,-4,95,8);c.restore();}}}
  else if(kind===2){/* Tony */c.beginPath();c.arc(0,-250,26,0,TAU);c.fill();c.fillRect(-32,-282,64,14);c.fillRect(-34,-222,68,120);c.fillRect(-58,-215,22,105);c.fillRect(36,-215,22,105);c.fillRect(-30,-102,24,102);c.fillRect(6,-102,24,102);}
  else if(kind===3){/* the Rift */const g=c.createRadialGradient(0,-150,5,0,-150,140);g.addColorStop(0,'rgba(255,230,170,1)');g.addColorStop(.3,'rgba(255,90,40,.9)');g.addColorStop(1,'rgba(255,40,20,0)');c.fillStyle=g;c.beginPath();c.ellipse(0,-150,48,150,0,0,TAU);c.fill();}
  else if(kind===4){/* jumbo */c.beginPath();c.ellipse(0,-160,170,22,0,0,TAU);c.fill();c.beginPath();c.moveTo(-40,-160);c.lineTo(60,-160);c.lineTo(-20,-70);c.lineTo(-90,-70);c.fill();c.beginPath();c.moveTo(-40,-160);c.lineTo(60,-160);c.lineTo(-20,-250);c.lineTo(-90,-250);c.fill();c.fillRect(140,-215,22,55);}
  else if(kind===5){/* The Bloom */c.fillRect(-10,-330,20,140);c.fillRect(-30,-200,60,110);c.fillRect(-26,-90,14,90);c.fillRect(12,-90,14,90);c.fillRect(-56,-196,12,150);c.fillRect(44,-196,12,150);for(let i=0;i<5;i++){c.save();c.translate(0,-330);c.rotate(-Math.PI/2+(i-2)*.55);c.fillRect(0,-7,60,14);c.restore();}}
  else if(kind===6){/* cranes */for(const x of[-120,90]){c.fillRect(x-40,-260,10,260);c.fillRect(x+30,-260,10,260);c.fillRect(x-60,-270,190,16);c.fillRect(x+60,-300,6,40);}}
  else if(kind===7){/* police lights */for(const[x,col]of[[-70,'#FF2A2A'],[70,'#2E6BFF']]){const g=c.createRadialGradient(x,-120,4,x,-120,110);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-110,-230,220,220);}c.fillStyle='#020504';c.fillRect(-150,-70,300,70);}
  else{/* bay bridge */c.fillRect(-260,-90,520,10);for(const x of[-120,120]){c.fillRect(x-8,-280,16,280);}c.strokeStyle='#020504';c.lineWidth=4;c.beginPath();c.moveTo(-260,-90);c.quadraticCurveTo(-120,-300,0,-110);c.quadraticCurveTo(120,-300,260,-90);c.stroke();}
  c.restore();}
function dBackdrop(w,h){if(DF.bd&&DF.bd.w===w&&DF.bd.h===h)return DF.bd.cv;const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');const im=DOOM.img,ar=im.width/im.height;
  let dw=w,dh=w/ar;if(dh<h){dh=h;dw=h*ar;}try{c.filter='blur('+Math.round(h*.04)+'px) brightness(.55)';}catch(e){}c.drawImage(im,(w-dw)/2,(h-dh)/2-dh*.08,dw,dh*1.16);c.filter='none';
  const g=c.createRadialGradient(w/2,h/2,h*.3,w/2,h/2,w*.6);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');c.fillStyle=g;c.fillRect(0,0,w,h);DF.bd={w,h,cv};return cv;}
function dLogo(c,w,h,u,T,dpr){if(!DOOM.imgOk){c.save();c.font=`900 ${Math.round(h*.22)}px WCDisplay,Impact`;c.textAlign='center';c.fillStyle='#9AA';c.fillText('GTA 69',w/2,h*.55);c.restore();return;}
  const im=DOOM.img,ar=im.width/im.height;c.drawImage(dBackdrop(w,h),0,0);
  /* the full title card, fitted (never cropped), with a soft edge into the blurred backdrop */
  let dh=h,dw=h*ar;if(dw>w){dw=w;dh=w/ar;}const z=1.12-Math.min(1,u/1.2)*.12+u*.006;dw*=z;dh*=z;
  const sx=(Math.random()-.5)*DF.shake*w*.01,sy=(Math.random()-.5)*DF.shake*h*.01,x0=(w-dw)/2+sx,y0=(h-dh)/2+sy;
  c.drawImage(im,x0,y0,dw,dh);
  for(const[s0,dir]of[[x0,1],[x0+dw,-1]]){const g=c.createLinearGradient(s0,0,s0+dir*dw*.12,0);g.addColorStop(0,'rgba(2,8,6,1)');g.addColorStop(1,'rgba(2,8,6,0)');c.fillStyle=g;c.fillRect(Math.min(s0,s0+dir*dw*.12),y0,dw*.12,dh);}
  /* CITY breathes with emerald energy */const p=.5+.5*Math.sin(T*5.2);c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(w/2,y0+dh*.72,h*.05,w/2,y0+dh*.72,dw*.38);g.addColorStop(0,`rgba(60,255,140,${.1+p*.12})`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,w,h);c.restore();}
/* extreme close-ups of the title metal for the rapid cuts */
const DCROPS=[[.27,.40,.17,.3],[.62,.44,.17,.3],[.38,.36,.16,.3],[.73,.48,.16,.3],[.48,.47,.17,.3],[.45,.66,.3,.22],[.37,.44,.26,.42],[.68,.44,.24,.42]];/* close-ups of G, 6, T, 9, A, the strapline, GTA, 69 */
function dCrop(c,w,h,k,fr){if(!DOOM.imgOk)return false;const im=DOOM.img,[cx,cy,cw,ch]=DCROPS[k%DCROPS.length];const z=1+fr*.12;
  const sw=im.width*cw/z,sh=sw*h/w;const sx=im.width*cx-sw/2+fr*sw*.08,sy=Math.max(0,Math.min(im.height-sh,im.height*cy-sh/2));c.drawImage(im,sx,sy,sw,sh,0,0,w,h);
  c.save();c.globalCompositeOperation='multiply';c.fillStyle='rgba(120,200,160,1)';c.fillRect(0,0,w,h);c.restore();return true;}
function dSparks(c,w,h,dt,dpr,rate){for(let i=0;i<rate;i++)DF.sparks.push({x:Math.random()*w,y:h*(.6+Math.random()*.5),vx:(Math.random()-.5)*30*dpr,vy:-(40+Math.random()*120)*dpr,t:1.6+Math.random()*1.5,g:Math.random()<.75});
  c.save();c.globalCompositeOperation='lighter';for(let k=DF.sparks.length-1;k>=0;k--){const s=DF.sparks[k];s.t-=dt;if(s.t<=0){DF.sparks.splice(k,1);continue;}s.x+=s.vx*dt;s.y+=s.vy*dt;c.fillStyle=s.g?`rgba(90,255,150,${Math.min(1,s.t)})`:`rgba(255,200,90,${Math.min(1,s.t)})`;c.fillRect(s.x,s.y,2.2*dpr,2.2*dpr);}c.restore();}
function dLetterbox(c,w,h,k){c.fillStyle='#000';c.fillRect(0,0,w,h*.1*k);c.fillRect(0,h*(1-.1*k),w,h*.1*k);}
const DOOM_END=38;
introFilm=function(c,w,h,dpr,T){
  const dt=Math.max(0,Math.min(.1,T-DF.lastT));if(T<DF.lastT-.5||T<.05){DF.music=false;DF.bolts=[];DF.sparks=[];DF.last=-1;DF.cut=-1;}DF.lastT=T;
  if(!DF.music&&Snd.ctx&&Snd.ctx.state==='running'){DF.music=true;MUS.menu=true;musPlay(DOOM_INTRO,.36);}
  DF.flash=Math.max(0,DF.flash-dt*1.6);DF.shake=Math.max(0,DF.shake-dt*2.5);
  const S=DOOM_INTRO.sec.map(q=>q[1]);
  if(T<S[1]){/* THE OMEN: black, faint storm, the production credit */
    dSky(c,w,h,T,dpr,0);c.fillStyle=`rgba(0,0,0,${.75-Math.min(.35,T*.04)})`;c.fillRect(0,0,w,h);
    if((T>2.4&&T<2.5)||(T>6.1&&T<6.2)){if(!DF['b'+Math.floor(T)]){DF['b'+Math.floor(T)]=1;newBolt(w,h,'90,255,160',w*(T<3?.2:.8));}}
    drawBolts(c,dt,dpr);
    const a=clamp((T-.8)/1.2,0,1)*clamp((7.2-T)/1.2,0,1);dCard(c,w,h,'AN ANIRUDH PRODUCTION',a,.05,dpr,h*.47);dCard(c,w,h,'(ARK CREATIONS)',a*.85,.032,dpr,h*.56);
    dLetterbox(c,w,h,1);return false;}
  if(T<S[2]){/* THE BROKEN DMOTIF: push through the storm, two teaser cards */
    const u=T-S[1];dSky(c,w,h,T,dpr,u*.03);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(0,0,w,h);
    if(Math.random()<dt*.5)newBolt(w,h,Math.random()<.5?'90,255,160':'255,220,140');drawBolts(c,dt,dpr);
    const a1=clamp((u-.4)/.8,0,1)*clamp((3.9-u)/.6,0,1),a2=clamp((u-4.5)/.8,0,1)*clamp((8.0-u)/.6,0,1);
    dCard(c,w,h,'EVERY CITY HAS A STORY',a1,.052,dpr);dCard(c,w,h,'THIS ONE IS TEARING OPEN',a2,.052,dpr);
    if(u>5.45&&!DF.tb){DF.tb=1;DF.flash=.8;DF.shake=1;}if(u<1)DF.tb=0;
    dLetterbox(c,w,h,1);return false;}
  if(T<S[3]){/* INCURSION: a cut on every beat, lightning behind each silhouette */
    const u=T-S[2],beat=60/88,k=Math.floor(u/beat);if(k!==DF.cut){DF.cut=k;newBolt(w,h,k%3===0?'255,220,140':'90,255,160');DF.shake=.8;if(Hap&&Hap.tick)Hap.tick();}
    dSky(c,w,h,T,dpr,.1+u*.02);const fr=(u%beat)/beat;c.save();c.globalCompositeOperation='lighter';const gl=c.createRadialGradient(w/2,h*.55,h*.05,w/2,h*.6,w*.6);gl.addColorStop(0,`rgba(60,255,150,${.5*(1-fr)})`);gl.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gl;c.fillRect(0,0,w,h);c.restore();
    const SIL=[0,3,1,8];if(k%2===0){dCrop(c,w,h,k/2|0,fr);drawBolts(c,dt,dpr);}else{drawBolts(c,dt,dpr);const sx=(Math.random()-.5)*DF.shake*w*.012;c.save();c.translate(sx,0);dSil(c,w,h,SIL[(k>>1)%SIL.length]);c.restore();}dSparks(c,w,h,dt,dpr,2);
    if(u>S[3]-S[2]-.35){c.fillStyle=`rgba(230,255,240,${(u-(S[3]-S[2]-.35))/.35})`;c.fillRect(0,0,w,h);}
    dLetterbox(c,w,h,1);return false;}
  if(T<S[4]){/* DOOMSDAY CLIMAX: the title card slams in */
    const u=T-S[3];if(u<.05&&!DF.slam){DF.slam=1;DF.shake=2.2;try{Hap.play&&Hap.play([0,90,60,260],[0,255,0,220],true);}catch(e){}}
    c.fillStyle='#000';c.fillRect(0,0,w,h);dLogo(c,w,h,u,T,dpr);if(Math.random()<dt*2.2)newBolt(w,h,Math.random()<.6?'90,255,160':'255,220,140');drawBolts(c,dt,dpr);dSparks(c,w,h,dt,dpr,4);
    if(u<.35){c.fillStyle=`rgba(255,255,255,${1-u/.35})`;c.fillRect(0,0,w,h);}dLetterbox(c,w,h,clamp(1-u/1.2,0,1));return false;}
  /* THE AFTERMATH: the final hit, static, one dying organ note */
  const u=T-S[4];if(u<.05&&!DF.hit2){DF.hit2=1;DF.shake=2.5;DF.flash=1;}
  c.fillStyle='#000';c.fillRect(0,0,w,h);c.save();c.globalAlpha=clamp(1-(u-1.5)/3.6,0,1);dLogo(c,w,h,6+u,T,dpr);c.restore();
  if(u<.25){c.fillStyle=`rgba(255,255,255,${1-u/.25})`;c.fillRect(0,0,w,h);}
  if(u>1){/* radio static bands */c.save();c.globalAlpha=clamp((u-1)/1.5,0,.5);for(let y=0;y<h;y+=3*dpr){if(Math.random()<.35){c.fillStyle=`rgba(${180+Math.random()*75|0},255,${200+Math.random()*55|0},${Math.random()*.25})`;c.fillRect(0,y,w,2*dpr);}}c.restore();}
  dSparks(c,w,h,dt,dpr,u<1?3:0);
  if(T>=DOOM_END){DF.slam=0;DF.hit2=0;DF.music=false;return true;}
  return false;};
/* the title screen plays the 2:30 theme; loading gets the 30-second loop */
menuMusic=function(){if(!Snd.ctx)return;MUS.menu=true;musPlay(DOOM_MENU,.3);};
{const _sh=show;show=function(id){_sh(id);try{if(id==='loading'&&Snd.ctx&&!(MUS.st&&MUS.st===DOOM_LOAD)){MUS.menu=true;musPlay(DOOM_LOAD,.26);}if(id==='title'&&Snd.ctx&&MUS.st===DOOM_LOAD)menuMusic();}catch(e){}};}
/* a Doomsday sting when a Rift tears open */
{const _es=typeof enterStatic==='function'?enterStatic:null;if(_es)enterStatic=function(r){doomSting();return _es(r);};}
Object.assign(window.__oosht||{},{doomStep:(a,b,c2)=>doomStep(a,b,c2),dBusReset:()=>{DOOM.bus=null;},STEP88,DOOM,DOOM_INTRO,DOOM_MENU,doomSting:()=>doomSting(),introFilmDoom:(a,b,c2,d,e)=>introFilm(a,b,c2,d,e)});
