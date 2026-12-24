export function mountInterface(projects,select){
 const dialog=document.createElement('dialog');dialog.className='command-palette';dialog.setAttribute('aria-label','LIMEN navigation');dialog.innerHTML='<form method="dialog"><button aria-label="Close">×</button></form><h2 data-uk="Навігація" data-en="Navigation">Навігація</h2><input type="search" aria-label="Search" placeholder="Project / chapter"><div class="command-results"></div>';document.body.append(dialog);
 const input=dialog.querySelector('input'),results=dialog.querySelector('.command-results');
 const chapters=[...document.querySelectorAll('.journey-nav a')].map(a=>({name:a.textContent,action:()=>{if(document.body.classList.contains('exploring'))document.querySelector('#explore').click();location.hash=a.hash;}}));
 const entries=[...chapters,...projects.map((p,i)=>({name:p[0],action:()=>select(i)}))];
 function render(){results.replaceChildren();for(const entry of entries.filter(e=>e.name.toLowerCase().includes(input.value.toLowerCase()))){const b=document.createElement('button');b.textContent=entry.name;b.onclick=()=>{dialog.close();entry.action();};results.append(b);}}
 const trigger=document.createElement('button');trigger.textContent='⌘ K';trigger.setAttribute('aria-label','Open navigation');document.querySelector('header nav').append(trigger);
 function open(){if(dialog.open)return;const uk=document.documentElement.lang==='uk';input.placeholder=uk?'Проєкт / розділ':'Project / chapter';input.setAttribute('aria-label',uk?'Пошук':'Search');dialog.querySelector('form button').setAttribute('aria-label',uk?'Закрити':'Close');input.value='';render();dialog.showModal();input.focus();}
 trigger.onclick=open;input.oninput=render;input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();results.querySelector('button')?.click();}});
 document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open();}});
}
