import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {createAgents,stepAgents} from './emergence.js';
export function mountAgentSpace(root){
 const host=document.createElement('div');host.className='cosmos-stage';root.append(host);
 let renderer;try{renderer=new THREE.WebGLRenderer({antialias:true});}catch{host.remove();return;}
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));host.append(renderer.domElement);
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x080d10);
 const camera=new THREE.PerspectiveCamera(50,1,.1,100);camera.position.set(0,13,18);
 const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;
 scene.add(new THREE.GridHelper(20,20,0x526d60,0x263a30));
 const mesh=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.13,0),new THREE.MeshBasicMaterial({color:0xa8c6b1}),120);scene.add(mesh);
 const dummy=new THREE.Object3D();let agents=createAgents(42),tick=0,last=0,visible=false,running=false;
 const button=document.createElement('button');button.textContent='Run spatial simulation';root.append(button);
 const reset=document.createElement('button');reset.textContent='Reset spatial simulation';root.append(reset);
 function render(now){if(running&&now-last>50){agents=stepAgents(agents,Number(root.querySelector('input').value)/100);tick++;last=now;}agents.forEach((a,i)=>{dummy.position.set(a.x*9,Math.hypot(a.vx,a.vy)*65+.2,a.y*9);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);});mesh.instanceMatrix.needsUpdate=true;controls.update();renderer.render(scene,camera);}
 function sync(){renderer.setAnimationLoop(visible&&!document.hidden?render:null);}
 button.onclick=()=>{running=!running;button.textContent=running?'Pause spatial simulation':'Run spatial simulation';};
 reset.onclick=()=>{agents=createAgents(42);tick=0;};
 new ResizeObserver(()=>{const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();}).observe(host);
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync();}).observe(host);document.addEventListener('visibilitychange',sync);
}
