module.exports=async(p,E,shot)=>{
  await E(()=>{const cv=document.createElement('canvas');cv.width=2340;cv.height=1080;cv.id='tcv';cv.style.cssText='position:fixed;left:0;top:0;width:1000px;height:460px;z-index:99999';document.body.appendChild(cv);});
  for(const T of[2.0,3.5,5.0]){await E(T=>{const O=window.__oosht,c=document.getElementById('tcv').getContext('2d');O.introFilmDoom(c,2340,1080,2.6,T);},T);await shot('cr_'+T);}
  // also the real intro path as the app runs it
  await E(()=>document.getElementById('tcv').remove());
};
