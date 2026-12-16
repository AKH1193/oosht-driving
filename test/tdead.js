module.exports=async(p,E,shot)=>{
  const r=await E(()=>{const o=window.__oosht,P=o.P;P.type='rocket';P.skin=null;for(let i=0;i<5;i++)o.update(.05);const T=P.type;
    o.LIFE.hp=8;P.s=15;o.crash(15,'wall');const a={T,st:o.state,dead:o.LIFE.dead,hp:o.LIFE.hp,foot:o.FOOT.on,hosp:!document.querySelector('#hospScr').hidden};
    o.input.jy=1;const x=P.x;for(let i=0;i<30;i++)o.update(.05);o.input.jy=0;a.moved=Math.abs(P.x-x);return a;});
  console.log(JSON.stringify(r));};
