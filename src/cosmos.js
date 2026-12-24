import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {universe,orbit} from './cosmos-model.js';
export function mountCosmos(root){
 root.innerHTML='<h2>Cosmos / 08</h2><p data-uk="Процедурна галактика та орбітальна модель" data-en="Procedural galaxy and orbital model">Процедурна галактика та орбітальна модель</p><div class="cosmos-stage"></div><label>Time scale <input type="range" min="0" max="20" value="5"></label><button data-reset>Reset epoch</button><output></output>';
 const host=root.querySelector('.cosmos-stage'),out=root.querySelector('output');let renderer;
 try{renderer=new THREE.WebGLRenderer({antialias:true});}catch{out.textContent='WebGL unavailable';return;}
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));host.append(renderer.domElement);
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x080d10);const camera=new THREE.PerspectiveCamera(55,1,.1,200);camera.position.set(20,24,32);
 const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(universe().flat(),3));
 scene.add(new THREE.Points(geometry,new THREE.PointsMaterial({color:0xa8c6b1,size:.13,transparent:true,opacity:.8})));
 const sun=new THREE.Mesh(new THREE.SphereGeometry(1,32,16),new THREE.MeshBasicMaterial({color:0xffdb9b}));scene.add(sun);
 const planets=[3,5,8,12].map((r,i)=>{const ring=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({length:96},(_,j)=>new THREE.Vector3(...orbit(r,0,j*Math.PI/48)))),new THREE.LineBasicMaterial({color:0x435b50}));scene.add(ring);const mesh=new THREE.Mesh(new THREE.SphereGeometry(.25+i*.12,20,12),new THREE.MeshBasicMaterial({color:[0xb8b7ad,0x88ad99,0x93a8bf,0xcba37b][i]}));scene.add(mesh);return {r,mesh};});
 let epoch=0,previous=0,visible=false;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduced)root.querySelector('input').value=0;
 function resize(){const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();}
 new ResizeObserver(resize).observe(host);resize();
 function frame(now){const dt=previous?Math.min(.05,(now-previous)/1000):0;previous=now;epoch+=dt*Number(root.querySelector('input').value)*5;planets.forEach(({r,mesh},i)=>mesh.position.set(...orbit(r,epoch,i)));controls.update();renderer.render(scene,camera);out.textContent='Epoch '+epoch.toFixed(1)+' / '+renderer.info.render.calls+' draw calls';}
 function sync(){previous=0;renderer.setAnimationLoop(visible&&!document.hidden?frame:null);}
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(host);document.addEventListener('visibilitychange',sync);root.querySelector('[data-reset]').onclick=()=>{epoch=0;};
}
