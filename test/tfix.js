module.exports=async(p,E,shot)=>{
  const r=await E(()=>{const o=window.__oosht,P=o.P,W=o.W,out={};
    const walk=()=>{const x=P.x,y=P.y;let best=0;for(let d=0;d<4;d++){P.x=x;P.y=y;o.CAM.yaw=d*Math.PI/2;o.input.jx=0;o.input.jy=1;for(let i=0;i<20;i++)o.update(.05);best=Math.max(best,Math.hypot(P.x-x,P.y-y));}o.input.jy=0;return +best.toFixed(2);};
    /* A: death crash on a bike, then discharge, then walk */
    P.type='rocket';P.skin=null;o.LIFE.hp=8;P.s=15;o.crash(15,'wall');out.A_state=o.state;document.querySelector('#hsBtn').click();out.A_after=o.state;out.A_walk=walk();
    /* B: stand inside a tree collider */
    let tree=null;for(const[,a]of W.tG){for(const t of a){if(!t.col&&!t.pole&&t.r&&t.r>=.4){tree=t;break;}}if(tree)break;}
    if(tree){P.x=tree.x+.1;P.y=tree.y;out.B_walk=walk();}
    /* C: random exits from a car at 40 spots near buildings */
    let stuck=0,tried=0;const rnd=(()=>{let s=11;return()=>{s=(s*16807)%2147483647;return s/2147483647;};})();
    for(let k=0;k<200&&tried<40;k++){const s=W.segs[Math.floor(rnd()*W.segs.length)];if(s.w.br)continue;const t=rnd()*s.len,dx=(s.bx-s.ax)/s.len,dy=(s.by-s.ay)/s.len,off=s.w.hw-1;
      const x=s.ax+dx*t+dy*off,y=s.ay+dy*t-dx*off;if(o.inBuilding(x,y))continue;
      if(o.FOOT.on){o.FOOT.parked=null;o.goFoot(null,true);}
      /* get into a fresh car here */
      o.FOOT.on=false;P.type='hatch';P.skin=null;P.x=x;P.y=y;P.h=s.h;P.s=0;P.len=4;P.wid=1.8;o.LIFE.dead=false;o.LIFE.hp=100;
      o.exitVehicle();if(!o.FOOT.on)continue;tried++;const w=walk();if(w<.5)stuck++;}
    out.C={tried,stuck};
    /* D: pedestrians inside buildings over 20 s */
    let inside=0,tot=0;for(let i=0;i<200;i++){o.update(.1);if(i%10)continue;for(const q of o.peds()){if(q.state==='down')continue;tot++;if(o.inBuilding(q.x,q.y))inside++;}}
    out.D={tot,inside};out.hz=W.hz.length;
    return out;});
  console.log(JSON.stringify(r));};
