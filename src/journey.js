export const chapters=[
 ['home','01','Genesis'],['archive','02','Archive'],['laboratory','04','Laboratory'],['resonance','05','Resonance'],['atlas','06','Atlas'],['emergence','07','Emergence'],['cosmos','08','Cosmos'],['observatory','11','Observatory'],['about','12','Observer']
];
export function mountJourney(){
 const nav=document.createElement('nav');nav.className='journey-nav';nav.setAttribute('aria-label','Chapter navigation');
 for(const [id,num,name] of chapters){const a=document.createElement('a');a.href='#'+id;a.textContent=num+' / '+name;nav.append(a);}
 document.querySelector('header').after(nav);
 const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){for(const a of nav.children){if(a.hash==='#'+e.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}}}},{rootMargin:'-25% 0px -50% 0px'});for(const [id] of chapters){const el=document.getElementById(id);if(el)observer.observe(el);}
}
