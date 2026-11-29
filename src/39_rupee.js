/* ================= WISE CITY: rupees you can see. Cash drops show what they are worth: a few coins (steel ₹1 and ₹2,
   brass ₹5, two-tone ₹10, twelve-sided ₹20), a fan of notes in their real colours (₹10 chocolate, ₹20 green-yellow,
   ₹50 fluorescent blue, ₹100 lavender, ₹200 bright yellow) or rubber-banded bricks of stone-grey ₹500s with a green glow.
   Coins clink, notes rustle, and the money counter climbs ================= */
const NOTEC={10:[.55,.33,.2],20:[.74,.8,.34],50:[.32,.76,.95],100:[.74,.64,.9],200:[1,.78,.2],500:[.7,.7,.66]};
const CASHM=new Map();
function coinGeo(mb,x,y,z,kind){const r=kind==='20'?.11:kind==='10'?.1:.09;
  if(kind==='20'){mb.cyl(x,y,z,r,.02,'z',12,[.84,.68,.3],[.84,.68,.3],.3);mb.cyl(x,y,z-.003,r*.6,.024,'z',12,[.82,.82,.84],[.82,.82,.84],.3);}
  else if(kind==='10'){mb.cyl(x,y,z,r,.02,'z',16,[.86,.7,.3],[.86,.7,.3],.3);mb.cyl(x,y,z-.003,r*.62,.024,'z',16,[.8,.8,.82],[.8,.8,.82],.3);}
  else if(kind==='5')mb.cyl(x,y,z,r,.02,'z',16,[.9,.72,.28],[.9,.72,.28],.35);
  else mb.cyl(x,y,z,r,.018,'z',16,[.78,.79,.82],[.82,.83,.86],.3);}
function noteGeo(mb,col,a,dy){mb.save();mb.rotY(a);mb.tr(0,dy,0);mb.box(0,0,0,.42,.012,.2,col);mb.box(0,.007,0,.14,.004,.12,col.map(v=>v*.82));mb.box(.13,.007,0,.05,.004,.05,[.92,.92,.88]);mb.restore();}
function cashMesh(amt){const tier=amt<=50?'c'+Math.min(5,Math.max(2,Math.round(amt/10))):amt<500?'n'+(amt>=200?200:amt>=100?100:amt>=50?50:20):'b'+Math.min(3,Math.ceil(amt/1500));
  let m=CASHM.get(tier);if(m)return m;const mb=new MB();
  if(tier[0]==='c'){const n=+tier.slice(1);const kinds=['20','10','5','2','1'];for(let i=0;i<n;i++){coinGeo(mb,(i-(n-1)/2)*.17,Math.sin(i*1.7)*.05,0,kinds[i%5]);}}
  else if(tier[0]==='n'){const top=+tier.slice(1);const set=[top,top,top===200?100:50,top>=100?50:20,10];
    /* notes tilted upright so the fan reads from the street camera */
    mb.save();mb.rotX(-1.1);set.forEach((d,i)=>noteGeo(mb,NOTEC[d]||NOTEC[100],(i-2)*.32,i*.013));mb.restore();
    coinGeo(mb,.24,-.16,.05,'10');}
  else{const n=+tier.slice(1);for(let i=0;i<n;i++){const y=-.12+i*.13,a=i*.35;mb.save();mb.rotY(a);mb.box(0,y,0,.42,.12,.2,NOTEC[500]);mb.box(0,y,0,.425,.03,.205,[.85,.84,.8]);
      mb.box(-.1,y,0,.02,.125,.21,[.5,.32,.18]);mb.box(.1,y,0,.02,.125,.21,[.5,.32,.18]);mb.box(0,y+.062,0,.12,.004,.12,[.62,.6,.58]);mb.restore();}}
  m=mb.mesh();CASHM.set(tier,m);return m;}
/* sounds: coins clink, notes rustle, a fat bundle does both with a little arcade chime */
function cashSfx(amt){try{if(amt<=50||amt>=500)for(let i=0;i<(amt>=500?3:4);i++)setTimeout(()=>Snd.tone([2400+Math.random()*900,3300+Math.random()*700],.07,'triangle',.07),i*55);
  if(amt>50)Snd.burst(.22,3800,.7,.16,'bandpass');if(amt>=500)setTimeout(()=>Snd.tone([880,1320],.16,'square',.06),140);}catch(e){}
  MONEY.flash=1;}
/* the counter climbs instead of jumping */
const MONEY={v:null,flash:0};
function moneyShown(){const w=profile.wallet||0;if(MONEY.v==null)MONEY.v=w;const d=w-MONEY.v;if(Math.abs(d)<1)MONEY.v=w;else MONEY.v+=d>0?Math.max(1,d*.25):d*.5;return MONEY.v;}
setInterval(()=>{const e=document.querySelector('#gStat .money');if(!e)return;if(MONEY.flash>0){MONEY.flash=Math.max(0,MONEY.flash-.2);e.style.transform=`scale(${1+MONEY.flash*.12})`;e.style.color=MONEY.flash>0?'#B8FFC4':'';}},50);
/* victims and cash vans drop a mix: loose change and a few notes, or the bundles */
{const _dc=dropCash;dropCash=function(x,y,amt){if(amt>=120&&amt<500){const c=10+Math.floor(Math.random()*4)*10;_dc(x+.6,y-.4,c);_dc(x,y,amt-c);}else _dc(x,y,amt);};}
Object.assign(window.__oosht||{},{cashMesh,cashSfx,dropCash:(x,y,a)=>dropCash(x,y,a)});
