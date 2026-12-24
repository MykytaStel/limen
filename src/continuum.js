export function chapterAt(items,anchor){return items.find(x=>x.top<=anchor&&x.bottom>anchor)?.id??null;}
export function mountContinuum(world){
 const sections=[...document.querySelectorAll('main section')];let current=null,pending=false;
 const zones={home:0,archive:1,laboratory:2,resonance:2,atlas:1,emergence:2,cosmos:0,observatory:2,about:3};
 function update(){pending=false;if(document.body.classList.contains('exploring'))return;
 const id=chapterAt(sections.map(el=>({id:el.id,top:el.getBoundingClientRect().top,bottom:el.getBoundingClientRect().bottom})),innerHeight*.45);
 if(!id||id===current)return;current=id;document.body.dataset.chapter=id;world?.travel(zones[id]??0);world?.visible?.(id==='home');
 for(const a of document.querySelectorAll('.journey-nav a')){if(a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(update);}}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
 document.querySelector('#explore').addEventListener('click',()=>{current=null;if(document.body.classList.contains('exploring'))world?.visible?.(true);else schedule();});
 schedule();
}
export function lazyMount(root,mount){if(!root)return;const observer=new IntersectionObserver(entries=>{if(!entries.some(e=>e.isIntersecting))return;observer.disconnect();try{mount();for(const el of root.querySelectorAll('[data-uk][data-en]'))el.textContent=el.dataset[document.documentElement.lang==='en'?'en':'uk'];}catch(e){console.warn('Chapter initialization failed',root.id,e);const p=document.createElement('p');p.textContent='Interactive experience unavailable.';root.append(p);}},{rootMargin:'400px'});observer.observe(root);}
