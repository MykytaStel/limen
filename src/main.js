import {createImmersiveWorld} from './immersive.js';
import {createSoundscape} from './audio.js';
import './style.css';
import {neighbors,searchProjects,readDiscoveries,discover} from './network.js';
const data=[['KHVYLIA','Systems','Експериментальні обчислювальні технології','Experimental computing technologies','khvylia-labs'],['NEXUS','Systems','Автономне інженерне середовище','Autonomous engineering workspace','MykytaStel/nexus'],['HERETIC WAVE','Systems','Оцінювання мовних моделей','Language model evaluation','khvylia-labs/heretic-wave'],['VARTA LAB','Research','Лабораторія сигналів та firmware','Signal and firmware laboratory','MykytaStel/varta-lab'],['OBERT','Research','Симуляція клімату та біосфери','Climate and biosphere simulation','MykytaStel/obert'],['SOVA','Research','Embedded та IoT асистент','Embedded and IoT assistant','MykytaStel/SOVA'],['PROOFKIT','Products','Нативне документування доказів','Native evidence documentation','MykytaStel/ProofKit'],['UNTIED','Products','Приватний простір відновлення','Private recovery space','MykytaStel/untied'],['NOCTONE','Products','Музичний плеєр та скроблер','Music player and scrobbler','MykytaStel/noctone'],['US RADAR','Products','Аналітика контенту','Content analytics','MykytaStel/us-radar'],['KHVYLIA RUNTIME','Systems','Експериментальне середовище виконання','Experimental runtime','MykytaStel/khvylia-runtime']];
const categoryLabel=(f,l)=>l==='uk'?({All:'Усі',Systems:'Системи',Research:'Дослідження',Products:'Продукти'}[f]??f):f;
let lang='uk',filter='All',selected=null;const $=s=>document.querySelector(s);const desc=p=>p[lang==='uk'?2:3];
const storage={getItem:k=>localStorage.getItem(k),setItem:(k,v)=>localStorage.setItem(k,v)};const discoveries=readDiscoveries(storage);let query='';
function show(i){if(!data[i])return;$('#discovery-count').textContent=discover(storage,discoveries,i)+' / '+data.length;sound.focus(i);selected=i;const p=data[i];$('#detail').hidden=false;$('#detail-content').innerHTML=`<small>${categoryLabel(p[1],lang)} / ${String(i+1).padStart(2,'0')}</small><h3>${p[0]}</h3><p>${desc(p)}</p><a href="https://github.com/${p[4]}" target="_blank" rel="noopener noreferrer">GitHub ↗</a><div class="related"><small>${lang==='uk'?'Тематичні зв’язки':'Thematic connections'}</small>${neighbors(i).map(n=>`<button data-related="${n}">${data[n][0]}</button>`).join('')}<button id="locate">${lang==='uk'?'Знайти у просторі':'Locate in space'}</button></div>`;$('#detail-content').querySelectorAll('[data-related]').forEach(b=>b.onclick=()=>show(Number(b.dataset.related)));$('#locate').onclick=()=>{if(!world)return;if(!document.body.classList.contains('exploring'))$('#explore').click();world.focus(i);};}$('#close').onclick=()=>{$('#detail').hidden=true;selected=null};
function cards(){ $('#projects').replaceChildren();data.forEach((p,i)=>{if((filter!=='All'&&p[1]!==filter)||!searchProjects(data,query).includes(i))return;const b=document.createElement('button');b.className='project';b.innerHTML=`<small>${categoryLabel(p[1],lang)} / ${String(i+1).padStart(2,'0')}</small><strong>${p[0]}</strong><span>${desc(p)}</span>`;b.onclick=()=>show(i);$('#projects').append(b)})}for(const f of ['All','Systems','Research','Products']){const b=document.createElement('button');b.dataset.category=f;b.textContent=categoryLabel(f,lang);b.setAttribute('aria-pressed',f===filter);b.onclick=()=>{filter=f;for(const el of $('#filters').children)el.setAttribute('aria-pressed',el===b);cards()};$('#filters').append(b)}cards();$('#project-search').addEventListener('input',e=>{query=e.target.value;cards()});$('#discovery-count').textContent=discoveries.size+' / '+data.length;$('#lang').onclick=()=>{lang=lang==='uk'?'en':'uk';document.documentElement.lang=lang;$('#lang').textContent=lang==='uk'?'EN':'UK';document.querySelectorAll('[data-uk]').forEach(e=>e.textContent=e.dataset[lang]);for(const b of $('#filters').children)b.textContent=categoryLabel(b.dataset.category,lang);syncLabels();cards();if(selected!==null)show(selected)};
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;$('#motion').textContent=paused?(lang==='uk'?'Відновити рух':'Resume motion'):(lang==='uk'?'Призупинити рух':'Pause motion');$('#motion').onclick=()=>{paused=!paused;$('#motion').textContent=paused?(lang==='uk'?'Відновити рух':'Resume motion'):(lang==='uk'?'Призупинити рух':'Pause motion')};

const sound=createSoundscape($('#sound'));
let world;
try{world=createImmersiveWorld($('#world'),data,show,status=>$('#status').textContent=status);world.pause(paused);}catch(e){$('#status').textContent='STATIC MODE';console.warn(e);}
$('#motion').addEventListener('click',()=>world?.pause(paused));
document.querySelectorAll('[data-zone]').forEach(b=>b.addEventListener('click',()=>{world?.travel(Number(b.dataset.zone));document.querySelectorAll('[data-zone]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));}));
$('#explore').addEventListener('click',()=>{document.body.classList.toggle('exploring');const active=document.body.classList.contains('exploring');$('#explore').textContent=active?(lang==='uk'?'Вийти зі світу':'Exit world'):(lang==='uk'?'Увійти у світ':'Enter world');$('#explore').setAttribute('aria-pressed',String(active));if(active)window.scrollTo(0,0);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('exploring'))$('#explore').click();});

$('#network').onclick=()=>{const b=$('#network'),active=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(active));b.textContent=(lang==='uk'?'Мережа / ':'Network / ')+(active?(lang==='uk'?'УВІМК':'ON'):(lang==='uk'?'ВИМК':'OFF'));world?.network(active);};
if(!world){$('#explore').disabled=true;$('#network').disabled=true;document.querySelectorAll('[data-zone]').forEach(b=>b.disabled=true);}

import {mountLab} from './laboratory.js';
lazyMount($('#laboratory'),()=>mountLab($('#laboratory')));

import {mountResonance} from './resonance.js';
import {mountAtlas} from './atlas.js';
import {mountEmergence} from './emergence.js';
lazyMount($('#resonance'),()=>mountResonance($('#resonance')));

import {mountCosmos} from './cosmos.js';
import {mountObservatory} from './observatory.js';
lazyMount($('#cosmos'),()=>mountCosmos($('#cosmos')));

import {mountSpatialAtlas} from './spatial-atlas.js';
import {mountCompute} from './gpu-compute.js';
lazyMount($('#atlas'),()=>{mountAtlas($('#atlas'),data,show);mountSpatialAtlas($('#atlas'),data,show);});lazyMount($('#observatory'),()=>{mountObservatory($('#observatory'),data);mountCompute($('#observatory'));});

import {mountAgentSpace} from './agent-space.js';
import {mountJourney} from './journey.js';
lazyMount($('#emergence'),()=>{mountEmergence($('#emergence'));mountAgentSpace($('#emergence'));});mountJourney();

import './editorial.css';
import {mountInterface} from './interface.js';
import {mountPresentation} from './presentation.js';
mountInterface(data,show);mountPresentation();

import {mountContinuum,lazyMount} from './continuum.js';
mountContinuum(world);

import './exhibit.css';

import {mountHistory} from './release-history.js';
mountHistory($('#archive'));

function syncLabels(){const uk=lang==='uk',active=document.body.classList.contains('exploring');$('#motion').textContent=paused?(uk?'Відновити рух':'Resume motion'):(uk?'Призупинити рух':'Pause motion');$('#explore').textContent=active?(uk?'Вийти зі світу':'Exit world'):(uk?'Увійти у світ':'Enter world');const b=$('#network');b.textContent=(uk?'Мережа / ':'Network / ')+(b.getAttribute('aria-pressed')==='true'?(uk?'УВІМК':'ON'):(uk?'ВИМК':'OFF'));$('#project-search').placeholder=uk?'Пошук проєктів':'Search projects';}syncLabels();

import './reconstruction.css';
