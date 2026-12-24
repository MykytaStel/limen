export function mountPresentation(){
 const sections=[...document.querySelectorAll('main section')];const titles={archive:'02 / ENGINEERING ARCHIVE',laboratory:'04 / EXPERIMENTAL SYSTEMS',resonance:'05 / SIGNAL & SOUND',atlas:'06 / KNOWLEDGE GRAPH',emergence:'07 / COLLECTIVE DYNAMICS',cosmos:'08 / ORBITAL SPACE',observatory:'11 / INSTRUMENTATION',about:'20 / THE OBSERVER'};
 for(const section of sections){if(!titles[section.id])continue;const label=document.createElement('div');label.className='chapter-label';label.textContent=titles[section.id];section.prepend(label);}
 const progress=document.createElement('div');progress.className='reading-progress';progress.setAttribute('aria-hidden','true');document.body.append(progress);
 let pending=false;function update(){pending=false;const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform='scaleX('+Math.max(0,Math.min(1,max>0?scrollY/max:0))+')';}
 addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(update);}},{passive:true});addEventListener('resize',update);update();
}
