module.exports=async(p,E,shot)=>{await p.waitForTimeout(6000);
  console.log(JSON.stringify(await E(()=>{const O=window.__oosht;const m={};for(const p of O.peds()){const k=p.state+'/'+(p.kind||'')+(p.mis?'/mis':'')+(p.gang?'/g':'');m[k]=(m[k]||0)+1;}return {m,dens:O.densK('ped'),anim:0};})));};
