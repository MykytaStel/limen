import {bindStage,disposeScene} from './stage-lifecycle.js';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {createFlock,stepFlock} from './flock.js';
export function mountAgentSpace(root){
 const host=document.createElement('div');host.className='cosmos-stage';root.append(host);
 let renderer;try{renderer=new THREE.WebGLRenderer({antialias:true});}catch{host.remove();return;}
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));host.append(renderer.domElement);
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x080d10);
 const camera=new THREE.PerspectiveCamera(50,1,.1,100);camera.position.set(0,13,18);
 const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;
 scene.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(18,18,18)),new THREE.LineBasicMaterial({color:0x526d60,transparent:true,opacity:.45})));
 const mesh=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.13,0),new THREE.MeshBasicMaterial({color:0xa8c6b1}),120);scene.add(mesh);
 const color=new THREE.Color();const dummy=new THREE.Object3D();let agents=createFlock(42),tick=0,last=0,visible=false,running=false;
 const button=document.createElement('button');button.textContent='Run spatial simulation';root.append(button);
 const reset=document.createElement('button');reset.textContent='Reset spatial simulation';root.append(reset);
 function render(now){if(running&&now-last>50){agents=stepFlock(agents,Number(root.querySelector('input').value)/100);tick++;last=now;}agents.forEach((a,i)=>{dummy.position.set(...a.p.map(x=>x*9));dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);color.setHSL(.42-Math.min(1,Math.hypot(...a.v)/.025)*.28,.45,.65);mesh.setColorAt(i,color);});mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;controls.update();renderer.render(scene,camera);}

 button.onclick=()=>{running=!running;button.textContent=running?'Pause spatial simulation':'Run spatial simulation';};
 reset.onclick=()=>{agents=createFlock(42);tick=0;};
 bindStage(host,renderer,render,()=>{const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();},()=>disposeScene(scene,controls));
}
