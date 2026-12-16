module.exports=async(p,E,shot)=>{
  /* render the film offline at chosen times onto a test canvas */
  await E(()=>{const c=document.createElement('canvas');c.id='tc';c.width=1000;c.height=460;c.style.cssText='position:fixed;inset:0;z-index:999;width:1000px;height:460px';document.body.appendChild(c);});
  await p.waitForTimeout(800);
  for(const T of [1,4.5,10,13.5,18,20.5,23.5,27,30,34.5]){
    await E((T)=>{const o=window.__oosht,c=document.getElementById('tc').getContext('2d');for(let t=Math.max(0,T-.6);t<=T;t+=.05)o.introFilmDoom(c,1000,460,1,t);},T);
    await shot('di_'+T);}
};
