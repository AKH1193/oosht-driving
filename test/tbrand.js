module.exports=async(p,E,shot)=>{
  // intro frames: beat-cut close-ups and the slam
  await E(()=>{const cv=document.createElement('canvas');cv.width=1000;cv.height=460;cv.id='tcv';cv.style.cssText='position:fixed;left:0;top:0;z-index:99999';document.body.appendChild(cv);});
  for(const T of[19.0,21.0,23.4,27.5,30.5]){await E(T=>{const O=window.__oosht,c=document.getElementById('tcv').getContext('2d');O.introFilmDoom(c,1000,460,1,T);},T);await shot('br_t'+T);}
  await E(()=>document.getElementById('tcv').remove());
  await E(()=>{const O=window.__oosht;O.state='title';document.querySelectorAll('.screen').forEach(s=>s.hidden=true);document.getElementById('title').hidden=false;});
  await p.waitForTimeout(1200);await shot('br_title');
};
