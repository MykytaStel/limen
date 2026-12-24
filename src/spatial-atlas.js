import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {links} from './network.js';
export function mountSpatialAtlas(root,projects,select){
 const host=document.createElement('div');host.className='cosmos-stage';root.append(host);
 let renderer;try{renderer=new THREE.WebGLRenderer({antialias:true});}catch{host.remove();return;}
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));host.append(renderer.domElement);
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x080d10);
 const camera=new THREE.PerspectiveCamera(50,1,.1,100);camera.position.set(0,9,19);
 const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;
 const geometry=new THREE.IcosahedronGeometry(.48,1),nodes=projects.map((p,i)=>{const a=i*2.399963;const mesh=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({color:p[1]==='Systems'?0x9bc6ae:p[1]==='Research'?0xb4c1d0:0xd0ba92,wireframe:true}));mesh.position.set(Math.cos(a)*6,(i%3-1)*2,Math.sin(a)*6);mesh.userData.index=i;scene.add(mesh);return mesh;});
 for(const [a,b] of links){if(!nodes[a]||!nodes[b])continue;scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([nodes[a].position,nodes[b].position]),new THREE.LineBasicMaterial({color:0x526d60})));}
 const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();let down;
 renderer.domElement.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];});
 renderer.domElement.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)return;const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(pointer,camera);const hit=ray.intersectObjects(nodes)[0];if(hit)select(hit.object.userData.index);});
 new ResizeObserver(()=>{const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();}).observe(host);
 let visible=false;function sync(){renderer.setAnimationLoop(visible&&!document.hidden?()=>{controls.update();renderer.render(scene,camera);}:null);}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync();}).observe(host);document.addEventListener('visibilitychange',sync);
}
