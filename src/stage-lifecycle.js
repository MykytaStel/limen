export function bindStage(host,renderer,frame,resize){
 let visible=false,lost=false,disposed=false;
 function sync(){renderer.setAnimationLoop(!disposed&&!lost&&visible&&!document.hidden?frame:null);}
 const intersection=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync();});
 const observer=new ResizeObserver(resize);intersection.observe(host);observer.observe(host);
 function lostContext(e){e.preventDefault();lost=true;sync();host.dataset.graphics='lost';}
 function restored(){lost=false;delete host.dataset.graphics;resize();sync();}
 renderer.domElement.addEventListener('webglcontextlost',lostContext);renderer.domElement.addEventListener('webglcontextrestored',restored);
 document.addEventListener('visibilitychange',sync);resize();
 return ()=>{disposed=true;sync();intersection.disconnect();observer.disconnect();document.removeEventListener('visibilitychange',sync);renderer.domElement.removeEventListener('webglcontextlost',lostContext);renderer.domElement.removeEventListener('webglcontextrestored',restored);renderer.dispose();};
}
