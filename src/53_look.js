/* ================= GTA 69: building facades that read as real buildings. Framed windows with lintels, sills and glass
   that reflects the sky, floor ledges, balconies with railings, AC units, rain streaks and weathering; a brick style;
   proper shopfronts with signs, awnings, display glass, doors and roller shutters ================= */
const FAC={done:false};

/* the plaster facade: 4 bays x 4 floors, 1024 px (13.6 m x 12.4 m), painted white so each building's paint tints it */
function facadePlaster(){
  const S=1024,B=256,F=256;const w=document.createElement('canvas');w.width=w.height=S;const c=w.getContext('2d');
  const e=document.createElement('canvas');e.width=e.height=S;const ec=e.getContext('2d');ec.fillStyle='#000';ec.fillRect(0,0,S,S);
  const r=mulberry32(691);
  c.fillStyle='#F6F5F2';c.fillRect(0,0,S,S);
  /* render texture: fine specks and a few broad soft stains */
  for(let i=0;i<9000;i++){c.fillStyle=r()<.5?'rgba(0,0,0,.035)':'rgba(255,255,255,.05)';c.fillRect(r()*S,r()*S,1+r()*1.5,1+r()*1.5);}
  for(let i=0;i<14;i++){const x=r()*S,y=r()*S,rad=40+r()*120;const g=c.createRadialGradient(x,y,0,x,y,rad);g.addColorStop(0,'rgba(90,80,60,.045)');g.addColorStop(1,'rgba(90,80,60,0)');c.fillStyle=g;c.fillRect(x-rad,y-rad,rad*2,rad*2);}
  for(let fy=0;fy<4;fy++){const y0=fy*F;
    /* floor ledge with its shadow */
    c.fillStyle='rgba(255,255,255,.75)';c.fillRect(0,y0+F-16,S,9);
    const lg=c.createLinearGradient(0,y0+F-7,0,y0+F+3);lg.addColorStop(0,'rgba(0,0,0,.22)');lg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=lg;c.fillRect(0,y0+F-7,S,10);
    for(let fx=0;fx<4;fx++){const x0=fx*B,v=r();
      const balcony=(fx===1&&(fy===1||fy===3))||(fx===3&&fy===2);
      const ww=balcony?112:118,wh=balcony?186:142,wx=x0+(B-ww)/2,wy=balcony?y0+40:y0+58;
      /* lintel */
      c.fillStyle='#ECE9E3';c.fillRect(wx-10,wy-16,ww+20,11);c.fillStyle='rgba(0,0,0,.14)';c.fillRect(wx-10,wy-5,ww+20,4);
      /* reveal: the window sits back in the wall */
      c.fillStyle='rgba(40,36,30,.55)';c.fillRect(wx-6,wy-5,ww+12,wh+8);
      c.fillStyle='rgba(0,0,0,.25)';c.fillRect(wx-6,wy-5,ww+12,6);c.fillRect(wx-6,wy-5,6,wh+8);
      /* frame: white uPVC or dark aluminium */
      const dark=v<.35;c.fillStyle=dark?'#3A3C3F':'#EEEEEC';c.fillRect(wx-2,wy,ww+4,wh);
      /* glass reflecting the sky, darker towards the bottom */
      const gx=wx+4,gy=wy+4,gw=ww-4,gh=wh-8;const g=c.createLinearGradient(0,gy,0,gy+gh);g.addColorStop(0,'#A9BCCB');g.addColorStop(.45,'#5D7282');g.addColorStop(1,'#26313A');c.fillStyle=g;c.fillRect(gx,gy,gw,gh);
      c.save();c.beginPath();c.rect(gx,gy,gw,gh);c.clip();c.fillStyle='rgba(255,255,255,.13)';c.beginPath();c.moveTo(gx+gw*.15,gy);c.lineTo(gx+gw*.45,gy);c.lineTo(gx+gw*.05,gy+gh);c.lineTo(gx-gw*.25,gy+gh);c.fill();c.restore();
      /* curtains in some rooms */
      const curt=v>.55;if(curt){const cc=['rgba(214,200,172,.85)','rgba(190,196,200,.8)','rgba(170,140,120,.8)'][Math.floor(r()*3)];c.fillStyle=cc;c.fillRect(gx,gy,gw*.28,gh);c.fillRect(gx+gw*.72,gy,gw*.28,gh);
        c.fillStyle='rgba(0,0,0,.12)';for(let k=0;k<5;k++){c.fillRect(gx+k*gw*.056,gy,1.5,gh);c.fillRect(gx+gw*.72+k*gw*.056,gy,1.5,gh);}}
      /* mullion and transom */
      c.fillStyle=dark?'#3A3C3F':'#EEEEEC';c.fillRect(wx+ww/2-2,wy,4,wh);c.fillRect(wx,wy+wh*.32,ww,4);
      /* sill and the rain streaks under it */
      if(!balcony){c.fillStyle='#EFECE6';c.fillRect(wx-12,wy+wh+2,ww+24,9);const sg=c.createLinearGradient(0,wy+wh+11,0,wy+wh+19);sg.addColorStop(0,'rgba(0,0,0,.25)');sg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=sg;c.fillRect(wx-12,wy+wh+11,ww+24,8);
        for(const sx of[wx-8,wx+ww+4]){const rg=c.createLinearGradient(0,wy+wh+11,0,wy+wh+80);rg.addColorStop(0,'rgba(60,55,45,.12)');rg.addColorStop(1,'rgba(60,55,45,0)');c.fillStyle=rg;c.fillRect(sx,wy+wh+11,5,70);}}
      else{/* balcony slab and railing */
        const by=y0+F-34;c.fillStyle='#E2DFD8';c.fillRect(x0+28,by,B-56,12);c.fillStyle='rgba(0,0,0,.3)';c.fillRect(x0+28,by+12,B-56,6);
        c.fillStyle='rgba(40,40,42,.9)';c.fillRect(x0+30,by-62,B-60,5);for(let bx=x0+32;bx<x0+B-30;bx+=11)c.fillRect(bx,by-58,3,58);
        if(r()<.6){c.fillStyle='rgba(60,90,50,.9)';c.beginPath();c.ellipse(x0+48,by-14,16,13,0,0,TAU);c.fill();c.fillStyle='#8A5A40';c.fillRect(x0+38,by-8,20,8);}}
      /* AC unit on some bays */
      if(!balcony&&v>.2&&v<.42){const ax=wx+ww-58,ay=wy+wh+24;c.fillStyle='#DADADA';c.fillRect(ax,ay,64,40);c.fillStyle='#B9B9B9';c.fillRect(ax,ay+34,64,6);c.strokeStyle='#9A9A9A';c.lineWidth=2;c.beginPath();c.arc(ax+42,ay+18,13,0,TAU);c.stroke();
        for(let k=0;k<5;k++)c.fillRect(ax+6,ay+6+k*6,16,2);c.fillStyle='rgba(0,0,0,.2)';c.fillRect(ax,ay+40,64,5);}
      /* night: a share of rooms are lit */
      const lit=r();if(lit<.38){ec.fillStyle=lit<.1?'#C8DCF0':lit<.26?'#FFD49A':'#FFC27A';ec.fillRect(gx,gy,gw,gh);ec.fillStyle='#000';ec.fillRect(wx+ww/2-2,wy,4,wh);ec.fillRect(wx,wy+wh*.32,ww,4);
        if(curt){ec.fillStyle='rgba(0,0,0,.45)';ec.fillRect(gx,gy,gw*.28,gh);ec.fillRect(gx+gw*.72,gy,gw*.28,gh);}}
    }}
  /* a clean white corner for roofs, trees and props that sample (.01,.01) */
  c.fillStyle='#FFFFFF';c.fillRect(0,0,24,24);ec.fillStyle='#000';ec.fillRect(0,0,24,24);
  return [w,e];}

/* brick: same window rhythm, stone lintels and sills, real brick colours (the building tint is near white) */
function facadeBrick(){
  const S=1024,B=256,F=256;const w=document.createElement('canvas');w.width=w.height=S;const c=w.getContext('2d');
  const e=document.createElement('canvas');e.width=e.height=S;const ec=e.getContext('2d');ec.fillStyle='#000';ec.fillRect(0,0,S,S);
  const r=mulberry32(1969);c.fillStyle='#B9AFA2';c.fillRect(0,0,S,S);
  const BC=['#94452F','#A2523A','#8A3F2C','#AC5C42','#7E3A29','#9C4C36','#B06648'];const bw=26,bhh=10;
  for(let y=0,row=0;y<S;y+=bhh,row++){const off=row%2?bw/2:0;for(let x=-bw;x<S+bw;x+=bw){c.fillStyle=BC[Math.floor(r()*BC.length)];c.fillRect(x+off+1,y+1,bw-2,bhh-2);if(r()<.2){c.fillStyle='rgba(0,0,0,.12)';c.fillRect(x+off+1,y+1,bw-2,bhh-2);}}}
  for(let i=0;i<5000;i++){c.fillStyle=r()<.5?'rgba(0,0,0,.06)':'rgba(255,230,200,.05)';c.fillRect(r()*S,r()*S,1.5,1.5);}
  for(let fy=0;fy<4;fy++)for(let fx=0;fx<4;fx++){const x0=fx*B,y0=fy*F,ww=116,wh=150,wx=x0+(B-ww)/2,wy=y0+56;
    c.fillStyle='#D9D3C7';c.fillRect(wx-12,wy-18,ww+24,14);c.fillStyle='rgba(0,0,0,.18)';c.fillRect(wx-12,wy-4,ww+24,4);
    c.fillStyle='rgba(30,22,18,.7)';c.fillRect(wx-5,wy-3,ww+10,wh+6);
    c.fillStyle='#2F3133';c.fillRect(wx-1,wy,ww+2,wh);const g=c.createLinearGradient(0,wy,0,wy+wh);g.addColorStop(0,'#9DB0BE');g.addColorStop(.5,'#54677A');g.addColorStop(1,'#222B33');c.fillStyle=g;c.fillRect(wx+4,wy+4,ww-8,wh-8);
    c.fillStyle='#2F3133';for(let k=1;k<3;k++)c.fillRect(wx+k*ww/3-1.5,wy,3,wh);c.fillRect(wx,wy+wh/2-1.5,ww,3);
    c.fillStyle='rgba(255,255,255,.1)';c.fillRect(wx+8,wy+6,ww*.25,wh-14);
    c.fillStyle='#DCD6CA';c.fillRect(wx-14,wy+wh+2,ww+28,10);c.fillStyle='rgba(0,0,0,.28)';c.fillRect(wx-14,wy+wh+12,ww+28,6);
    const lit=r();if(lit<.36){ec.fillStyle=lit<.12?'#C8DCF0':'#FFC888';ec.fillRect(wx+4,wy+4,ww-8,wh-8);ec.fillStyle='#000';for(let k=1;k<3;k++)ec.fillRect(wx+k*ww/3-1.5,wy,3,wh);ec.fillRect(wx,wy+wh/2-1.5,ww,3);}}
  /* a stone band at every floor */
  for(let fy=0;fy<4;fy++){c.fillStyle='#CFC8BB';c.fillRect(0,fy*F+F-12,S,10);c.fillStyle='rgba(0,0,0,.2)';c.fillRect(0,fy*F+F-2,S,4);}
  return [w,e];}

/* shopfronts: 8 x 4 shops on a 2048 x 1024 atlas (each 4.2 m x 3.4 m) */
function facadeShops(){
  const W2=2048,H2=1024,BW=256,BH=256;const cv=document.createElement('canvas');cv.width=W2;cv.height=H2;const c=cv.getContext('2d');
  const ev=document.createElement('canvas');ev.width=W2;ev.height=H2;const e2=ev.getContext('2d');e2.fillStyle='#000';e2.fillRect(0,0,W2,H2);
  const r=mulberry32(2169);const SIGN=['#1F3A2E','#22304A','#5A1F1F','#2B2B2E','#6B4E1F','#1D4A4A','#3A2A45','#4A3A2A','#7A2E22','#24433A'];
  const AWN=[['#7A1F1F','#EDE6DA'],['#1F3B5A','#EDE6DA'],['#2D4A2F','#E8E0CC'],['#3A3A3A','#D9D2C2'],['#6B4E1F','#EFE6D2']];
  const names=(typeof SHOPNAMES!=='undefined'?SHOPNAMES:['Corner Store']).slice();for(let i=names.length-1;i>0;i--){const k=Math.floor(r()*(i+1));[names[i],names[k]]=[names[k],names[i]];}
  for(let row=0;row<4;row++)for(let b=0;b<8;b++){const x0=b*BW,y0=row*BH,nm=names[(row*8+b)%names.length];
    /* wall and pilasters */
    c.fillStyle='#CFC8BA';c.fillRect(x0,y0,BW,BH);c.fillStyle='#BDB5A6';c.fillRect(x0,y0,12,BH);c.fillRect(x0+BW-12,y0,12,BH);c.fillStyle='rgba(0,0,0,.15)';c.fillRect(x0+12,y0,3,BH);c.fillRect(x0+BW-15,y0,3,BH);
    /* fascia sign */
    const sc=SIGN[Math.floor(r()*SIGN.length)];c.fillStyle=sc;c.fillRect(x0+14,y0+8,BW-28,56);c.fillStyle='rgba(255,255,255,.08)';c.fillRect(x0+14,y0+8,BW-28,5);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x0+14,y0+61,BW-28,3);
    c.fillStyle=['#F2EBDD','#E8D9A8','#FFFFFF'][Math.floor(r()*3)];c.textAlign='center';c.textBaseline='middle';
    const [l1,l2]=String(nm).split('|');let fs=l2?27:33;c.font=`700 ${fs}px Georgia, 'Times New Roman', serif`;while(c.measureText(l1).width>BW-44&&fs>14){fs-=2;c.font=`700 ${fs}px Georgia, 'Times New Roman', serif`;}
    c.fillText(l1,x0+BW/2,y0+(l2?28:37));if(l2){c.font='500 15px Arial, sans-serif';c.globalAlpha=.8;c.fillText(l2,x0+BW/2,y0+52);c.globalAlpha=1;}
    e2.fillStyle='rgba(255,236,200,.45)';e2.fillRect(x0+14,y0+8,BW-28,56);
    let top=68;
    /* awning on about half the shops */
    if(r()<.5){const[a1,a2]=AWN[Math.floor(r()*AWN.length)];for(let k=0;k<12;k++){c.fillStyle=k%2?a2:a1;c.fillRect(x0+14+k*(BW-28)/12,y0+66,(BW-28)/12+1,24);}
      for(let k=0;k<12;k++){c.fillStyle=k%2?a2:a1;c.beginPath();c.arc(x0+14+(k+.5)*(BW-28)/12,y0+90,(BW-28)/24,0,Math.PI);c.fill();}
      const ag=c.createLinearGradient(0,y0+92,0,y0+112);ag.addColorStop(0,'rgba(0,0,0,.35)');ag.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=ag;c.fillRect(x0+14,y0+92,BW-28,20);top=96;}
    const fx0=x0+18,fx1=x0+BW-18,fy0=y0+top+4,fy1=y0+BH-4;
    const open=r()<.72;
    if(open){/* lit interior: back wall, shelves of goods, a door and display glass */
      const g=c.createLinearGradient(0,fy0,0,fy1);g.addColorStop(0,'#6E5E4A');g.addColorStop(1,'#3A3128');c.fillStyle=g;c.fillRect(fx0,fy0,fx1-fx0,fy1-fy0);
      for(let s=0;s<3;s++){const sy=fy0+18+s*((fy1-fy0-30)/3);c.fillStyle='#2A231C';c.fillRect(fx0+6,sy+22,fx1-fx0-12,3);
        for(let x=fx0+8;x<fx1-14;){const pw=Math.min(6+r()*12,fx1-14-x),ph=10+r()*12;c.fillStyle=`hsl(${Math.floor(r()*360)},${18+r()*22}%,${38+r()*24}%)`;c.fillRect(x,sy+22-ph,pw,ph);x+=pw+1+r()*3;}}
      const dx0=x0+BW*.58,dw=56;c.fillStyle='#1E1E1E';c.fillRect(dx0-3,fy0,dw+6,fy1-fy0);const dg=c.createLinearGradient(0,fy0,0,fy1);dg.addColorStop(0,'#7B6A55');dg.addColorStop(1,'#40352A');c.fillStyle=dg;c.fillRect(dx0,fy0+4,dw,fy1-fy0-4);
      c.fillStyle='#C9B48A';c.fillRect(dx0+dw-10,fy0+(fy1-fy0)*.5,4,18);
      c.fillStyle='#1E1E1E';c.fillRect(fx0,fy0,fx1-fx0,4);c.fillRect(fx0,fy1-14,fx1-fx0,14);c.fillRect(fx0+(dx0-fx0)/2-2,fy0,4,fy1-fy0);
      c.save();c.beginPath();c.rect(fx0,fy0,fx1-fx0,fy1-fy0);c.clip();c.fillStyle='rgba(255,255,255,.1)';c.beginPath();c.moveTo(fx0+20,fy0);c.lineTo(fx0+70,fy0);c.lineTo(fx0+10,fy1);c.lineTo(fx0-40,fy1);c.fill();c.restore();
      e2.fillStyle='#FFDDA8';e2.fillRect(fx0,fy0+4,fx1-fx0,fy1-fy0-18);e2.fillStyle='#000';e2.fillRect(fx0+(dx0-fx0)/2-2,fy0,4,fy1-fy0);}
    else{/* closed: roller shutter */
      c.fillStyle='#8E9296';c.fillRect(fx0,fy0,fx1-fx0,fy1-fy0);for(let y=fy0;y<fy1;y+=7){c.fillStyle='rgba(255,255,255,.12)';c.fillRect(fx0,y,fx1-fx0,2);c.fillStyle='rgba(0,0,0,.18)';c.fillRect(fx0,y+4,fx1-fx0,2);}
      c.fillStyle='#5E6266';c.fillRect(fx0,fy0,fx1-fx0,8);c.fillRect((fx0+fx1)/2-14,fy1-18,28,6);
      const sg=c.createLinearGradient(0,fy1-40,0,fy1);sg.addColorStop(0,'rgba(60,50,40,0)');sg.addColorStop(1,'rgba(60,50,40,.18)');c.fillStyle=sg;c.fillRect(fx0,fy1-40,fx1-fx0,40);}
  }
  return [cv,ev];}

function buildFacades(){
  if(FAC.done||typeof gl==='undefined'||!gl)return;FAC.done=true;
  try{const[pw,pe]=facadePlaster();TEX.wall=texFromCanvas(pw,true);TEX.wallE=texFromCanvas(pe,true);anisoTex(TEX.wall);
    const[bw,be]=facadeBrick();TEX.brick=texFromCanvas(bw,true);TEX.brickE=texFromCanvas(be,true);anisoTex(TEX.brick);
    const[sw,se]=facadeShops();TEX.shop=texFromCanvas(sw,true);TEX.shopE=texFromCanvas(se,true);anisoTex(TEX.shop);}catch(e){console.error(e);FAC.done=false;}}
{const _mtL=makeTextures;makeTextures=function(){_mtL();FAC.done=false;buildFacades();};}
try{if(typeof gl!=='undefined'&&gl&&TEX.wall)buildFacades();}catch(e){}

Object.assign(window.__oosht||{},{facadePreview:()=>{const o={};for(const[k,f]of[['plaster',facadePlaster],['brick',facadeBrick],['shops',facadeShops]]){const[a,b]=f();o[k]=a.toDataURL('image/jpeg',.85);o[k+'E']=b.toDataURL('image/jpeg',.7);}return o;}});
