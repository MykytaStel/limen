import {recommend,frameStats} from './observer-model.js';
export function mountObservatory(root,projects){
 const ids=['laboratory','resonance','atlas','emergence','cosmos'];let visits={};try{visits=JSON.parse(localStorage.getItem('limen.visits')||'{}')||{};}catch{}
 root.innerHTML='<h2>Observatory / 11</h2><p>Local session telemetry</p><button data-measure>Measure frame timing</button><button data-gpu>Probe WebGPU</button><button data-clear>Clear local history</button><button data-export>Export session</button><pre></pre><h3>Suggested exploration</h3><a data-next></a><h3>Project index</h3><div data-index></div>';
 const out=root.querySelector('pre'),next=root.querySelector('[data-next]');let metrics=null,gpu='Not probed';
 function update(){const id=recommend(visits,ids);next.href='#'+id;next.textContent=id;out.textContent=JSON.stringify({frameTiming:metrics,webgpu:gpu,visits},null,2);}
 const seen=new Set();const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.intersectionRatio>=.4&&!seen.has(e.target.id)){seen.add(e.target.id);visits[e.target.id]=(Number(visits[e.target.id])||0)+1;try{localStorage.setItem('limen.visits',JSON.stringify(visits));}catch{}update();}else if(e.intersectionRatio<.4)seen.delete(e.target.id);}},{threshold:.4});ids.forEach(id=>{const el=document.getElementById(id);if(el)observer.observe(el);});
 root.querySelector('[data-measure]').onclick=()=>{const b=root.querySelector('[data-measure]');b.disabled=true;let prev=0,samples=[];function sample(t){if(document.hidden){b.disabled=false;return;}if(prev)samples.push(t-prev);prev=t;if(samples.length<120)requestAnimationFrame(sample);else{metrics=frameStats(samples);b.disabled=false;update();}}requestAnimationFrame(sample);};
 root.querySelector('[data-gpu]').onclick=async()=>{try{gpu=navigator.gpu?(await navigator.gpu.requestAdapter()?'Adapter available':'No adapter'):'Unsupported';}catch{gpu='Probe failed';}update();};
 root.querySelector('[data-clear]').onclick=()=>{visits={};try{localStorage.removeItem('limen.visits');}catch{}update();};
 root.querySelector('[data-export]').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify({metrics,gpu,visits},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='limen-session.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 for(const p of projects){const a=document.createElement('a');a.href='https://github.com/'+p[4];a.textContent=p[0];a.target='_blank';a.rel='noopener noreferrer';root.querySelector('[data-index]').append(a);}update();
}
