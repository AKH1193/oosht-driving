module.exports=async(p,E,shot)=>{const r=await E(()=>{const o=window.__oosht;return {st:o.state,x:o.P.x,y:o.P.y,type:o.P.type};});console.log(JSON.stringify(r));await shot('smoke');};
