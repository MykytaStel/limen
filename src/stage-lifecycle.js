export function bindStage(host,renderer,frame,resize,cleanup=()=>{}){
 let visible=false,lost=false,disposed=false;
 function sync(){renderer.setAnimationLoop(!disposed&&!lost&&visible&&!document.hidden?frame:null);}
 const intersection=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync();});
 const observer=new ResizeObserver(resize);intersection.observe(host);observer.observe(host);
 function lostContext(e){e.preventDefault();lost=true;sync();host.dataset.graphics='lost';}
 function restored(){lost=false;delete host.dataset.graphics;resize();sync();}
 renderer.domElement.addEventListener('webglcontextlost',lostContext);renderer.domElement.addEventListener('webglcontextrestored',restored);
 document.addEventListener('visibilitychange',sync);resize();
 function dispose(){if(disposed)return;disposed=true;sync();intersection.disconnect();observer.disconnect();document.removeEventListener('visibilitychange',sync);renderer.domElement.removeEventListener('webglcontextlost',lostContext);renderer.domElement.removeEventListener('webglcontextrestored',restored);window.removeEventListener('pagehide',onHide);cleanup();renderer.dispose();renderer.forceContextLoss();}
 function onHide(e){if(!e.persisted)dispose();}window.addEventListener('pagehide',onHide);return dispose;
}

export function disposeScene(scene,controls){controls.dispose();const resources=new Set();scene.traverse(o=>{if(o.geometry)resources.add(o.geometry);for(const m of (Array.isArray(o.material)?o.material:[o.material]))if(m)resources.add(m);});for(const r of resources)r.dispose();}
