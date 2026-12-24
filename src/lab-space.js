import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
export function createLabSpace(host){
 const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));host.append(renderer.domElement);
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x0b1210);const camera=new THREE.PerspectiveCamera(45,1,.1,100);camera.position.set(7,7,10);
 const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;const grid=new THREE.GridHelper(12,24,0x50675a,0x26372e);grid.position.y=-.15;scene.add(grid);
 const group=new THREE.Group();scene.add(group);const material=new THREE.MeshBasicMaterial({color:0xa8c6b1,wireframe:true});const geometry=new THREE.BoxGeometry(1,1,1);const mesh=new THREE.InstancedMesh(geometry,material,400);mesh.count=0;mesh.frustumCulled=false;group.add(mesh);const dummy=new THREE.Object3D();
 function update(result){let points=[];if(result.mode==='Signal')points=(result.spectrum||[]).slice(0,65).map((v,i)=>({x:(i-32)*.16,y:v*2,z:0,sx:.1,sy:Math.max(.015,v*4),sz:.3}));else if(result.mode==='Particle')points=(result.particles||[]).map(p=>({x:p.x,y:0,z:p.y,sx:.12,sy:.12,sz:.12}));else if(result.mode==='Biosphere')points=(result.cells||[]).flatMap((v,i)=>v?[{x:(i%20-9.5)*.35,y:.18,z:(Math.floor(i/20)-9.5)*.35,sx:.3,sy:.36,sz:.3}]:[]);else if(result.mode==='Neural'&&result.network)points=[result.network.hidden,[result.network.output]].flatMap((layer,i)=>layer.map((v,j)=>({x:i*3-1.5,y:1+v,z:j*1.5-(layer.length-1)*.75,sx:.5,sy:.5,sz:.5})));mesh.count=points.length;points.forEach((p,i)=>{dummy.position.set(p.x,p.y,p.z);dummy.scale.set(p.sx,p.sy,p.sz);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);});mesh.instanceMatrix.needsUpdate=true;}
 function resize(){const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
 const observer=new ResizeObserver(resize);observer.observe(host);resize();let active=false;
 function visible(value){active=value;renderer.setAnimationLoop(value?()=>{controls.update();renderer.render(scene,camera);}:null);if(value)resize();}
 return {update,visible,dispose(){visible(false);observer.disconnect();controls.dispose();geometry.dispose();material.dispose();grid.geometry.dispose();grid.material.dispose();renderer.dispose();renderer.domElement.remove();}};
}
