/* headless test harness: node test/lab.js test/<script>.js  (script: module.exports=async(page,E,shot)=>{}) */
const {chromium}=require('playwright');const path=require('path');
(async()=>{const script=require(path.resolve(process.argv[2]));
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
  const p=await b.newPage({viewport:{width:1000,height:460},deviceScaleFactor:1});
  p.on('pageerror',e=>console.log('PAGEERR',e.message,(e.stack||'').split('\n').slice(1,3).join(' ')));
  p.on('console',m=>{if(m.type()==='error'&&!/vibrate|net::|Failed to load/.test(m.text()))console.log('CONSOLE',m.text().slice(0,200));});
  await p.addInitScript(()=>{try{if(!sessionStorage.getItem('lab')){sessionStorage.setItem('lab','1');
    localStorage.setItem('oosht.profile',JSON.stringify({wallet:5000,opened:1,name:'Tony',vehicle:'hatch',owned:['hatch','auto','splendor']}));
    localStorage.setItem('oosht.settings',JSON.stringify({sound:false,haptics:'off',gfx:'balanced',tod:'noon'}));}}catch(e){}});
  await p.goto('file://'+path.resolve(__dirname,'index.html'));
  await p.waitForFunction(()=>window.__oosht&&window.__oosht.startDrive,null,{timeout:30000});
  await p.evaluate(()=>{if(window.__oosht.skipIntro)window.__oosht.skipIntro();window.__oosht.startDrive({demo:true,label:'Demo city'});});
  await p.waitForFunction(()=>window.__oosht.state==='play',null,{timeout:90000});
  await p.evaluate(()=>{const s=document.querySelector('#splash');if(s)s.hidden=true;});await p.waitForTimeout(500);
  const E=(fn,arg)=>p.evaluate(fn,arg);const shot=n=>p.screenshot({path:path.resolve(__dirname,n+'.png')});
  try{await script(p,E,shot);}catch(e){console.log('TESTERR',e.message.slice(0,400));}
  await b.close();})();
