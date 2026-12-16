module.exports=async(p,E,shot)=>{
  await p.waitForTimeout(4000);
  console.log(await E(()=>{const o=window.__oosht;const A=o.getAgents();let r=0,l=0;
    for(const a of A){if(a.w.oneway)continue;const i=a.i,j=a.i+a.dir,w=a.w;const ax=w.pts[2*i],ay=w.pts[2*i+1],bx=w.pts[2*j],by=w.pts[2*j+1];const L=Math.hypot(bx-ax,by-ay)||1;const dx=(bx-ax)/L,dy=(by-ay)/L;
      const ox=a.x-ax,oy=a.y-ay;const side=ox*(-dy)+oy*dx; /* + = right of travel when forward is (dx,dy) with x east,y south */
      if(side>0.3)r++;else if(side<-0.3)l++;}
    return 'right '+r+' left '+l;}));
  await E(()=>{window.__oosht.CAM.mode='far';});await p.waitForTimeout(1500);await shot('rht');
};
