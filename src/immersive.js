import {createMonolith} from './monolith.js';
import {disposeScene} from './stage-lifecycle.js';
import {createHorizons} from './horizons.js';
import {flightPoint} from './camera-path.js';
import {createArtifact} from './artifacts.js';
import {createAtmosphere} from './atmosphere.js';
import {nextScale} from './render-budget.js';
import {audioEnergy} from './audio-signal.js';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {zones,artifactPosition,graphicsBudget} from './world-layout.js';
import {links,signalPhase} from './network.js';
export function createImmersiveWorld(canvas,projects,onSelect,onStatus){
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x080a0c);scene.fog=new THREE.FogExp2(0x080a0c,.025);
 const camera=new THREE.PerspectiveCamera(48,1,.1,180);camera.position.set(0,5,17);
 const controls=new OrbitControls(camera,canvas);controls.enableDamping=true;controls.enablePan=false;controls.minDistance=4;controls.maxDistance=40;
 const atmosphere=createAtmosphere(renderer,scene,camera);let scale=graphicsBudget(innerWidth,devicePixelRatio).pixelRatio,frames=0,frameSum=0,lost=false,visible=true,disposed=false;
 const clock=new THREE.Clock(),objects=[],groups=[],target=new THREE.Vector3(),destination=new THREE.Vector3();let moving=false,paused=false,zoneIndex=0;
 const budget=graphicsBudget(innerWidth,devicePixelRatio);
 const stars=new Float32Array(budget.stars*3);for(let i=0;i<stars.length;i++)stars[i]=(Math.random()-.5)*150;
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(stars,3));scene.add(new THREE.Points(geometry,new THREE.PointsMaterial({color:0xa6bcb3,size:.055,transparent:true,opacity:.7})));
 const horizons=createHorizons(scene);const monument=createMonolith();monument.position.set(3.1,0,0);scene.add(monument);let flight=null;function beginFlight(){flight={start:camera.position.toArray(),look:controls.target.toArray(),time:0};moving=true;}
 const shader=new THREE.ShaderMaterial({uniforms:{time:{value:0},energy:{value:0},tint:{value:new THREE.Color(0xaac8b5)}},vertexShader:`varying vec3 p;varying vec3 n;void main(){p=position;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float time;uniform float energy;uniform vec3 tint;varying vec3 p;varying vec3 n;void main(){float rim=pow(1.-abs(n.z),2.);float wave=.5+.5*sin(p.y*18.+sin(p.x*7.+time)*2.-time);gl_FragColor=vec4(tint*(.3+wave*.7+energy*1.5),.15+rim*.65);}`,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
 zones.forEach((zone,z)=>{
   const group=new THREE.Group();group.position.fromArray(zone.position);scene.add(group);groups.push(group);if(z===0)group.visible=false;
   const material=shader.clone();material.uniforms.tint.value.setHex(zone.color);
   const core=new THREE.Mesh(new THREE.IcosahedronGeometry(z===0?1.65:1.1,3),material);group.add(core);
   const cage=new THREE.Mesh(new THREE.IcosahedronGeometry(z===0?1.8:1.25,1),new THREE.MeshBasicMaterial({color:zone.color,wireframe:true,transparent:true,opacity:.28}));group.add(cage);
   for(let i=0;i<3;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(2.1+i*.6,.012,6,96),new THREE.MeshBasicMaterial({color:zone.color,transparent:true,opacity:.45}));ring.rotation.set(.7+i*.5,i*.7,0);group.add(ring);}
   const entries=projects.map((p,i)=>({p,i})).filter(({p})=>p[1].toLowerCase()===zone.id);
   entries.forEach(({i},j)=>{const node=createArtifact(i,zone.color);node.position.fromArray(artifactPosition(j,entries.length));node.userData.index=i;group.add(node);objects.push(node);
   const line=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),node.position.clone()]);group.add(new THREE.Line(line,new THREE.LineBasicMaterial({color:zone.color,transparent:true,opacity:.22})));});
 });
 const byIndex=new Map(objects.map(o=>[o.userData.index,o]));
 const signals=links.map(([a,b])=>{const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));const line=new THREE.Line(geometry,new THREE.LineBasicMaterial({color:0x8eae9a,transparent:true,opacity:.24}));line.frustumCulled=false;scene.add(line);const pulse=new THREE.Mesh(new THREE.SphereGeometry(.065,8,6),new THREE.MeshBasicMaterial({color:0xd9ffe5}));scene.add(pulse);return {a:byIndex.get(a),b:byIndex.get(b),line,pulse};}).filter(s=>s.a&&s.b);
 const start=new THREE.Vector3(),end=new THREE.Vector3();let elapsed=0;
 function updateSignals(dt){elapsed+=dt;scene.updateMatrixWorld(true);signals.forEach((s,i)=>{s.a.getWorldPosition(start);s.b.getWorldPosition(end);const p=s.line.geometry.attributes.position;p.setXYZ(0,start.x,start.y,start.z);p.setXYZ(1,end.x,end.y,end.z);p.needsUpdate=true;s.pulse.position.copy(start).lerp(end,signalPhase(elapsed,i));});}
 function travel(index){if(!zones[index])return;zoneIndex=index;horizons.select(zones[index].color);target.fromArray(zones[index].position);monument.visible=index===0;if(index===0)target.x=innerWidth>650?0:3.1;destination.copy(target).add(new THREE.Vector3(0,index===0?1:3,index===0?12:10));beginFlight();if(paused){camera.position.copy(destination);controls.target.copy(target);moving=false;controls.update();}}
 function resize(){renderer.setPixelRatio(scale);renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();atmosphere.resize(innerWidth,innerHeight);}
 addEventListener('resize',resize);resize();
 const ray=new THREE.Raycaster();let down;
 canvas.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];moving=false;});
 canvas.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>7)return;const r=canvas.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),camera);const hit=ray.intersectObjects(objects,false)[0];if(hit)onSelect(hit.object.userData.index);});
 function frame(){const raw=clock.getDelta(),dt=Math.min(raw,.05);if(raw>0&&raw<.25){frames++;frameSum+=raw*1000;}if(frames>=120){const cap=graphicsBudget(innerWidth,devicePixelRatio).pixelRatio;const next=nextScale(scale,frameSum/frames,Math.min(.65,cap),cap);if(Math.abs(next-scale)>.01){scale=next;resize();}frames=0;frameSum=0;}if(!paused){monument.visible=zoneIndex===0;monument.rotation.y+=dt*.045;groups.forEach((g,i)=>{g.visible=i!==0;g.rotation.y+=dt*(i===zoneIndex?.055:.025);g.children[0].material.uniforms.time.value+=dt;g.children[0].material.uniforms.energy.value=audioEnergy();});objects.forEach(o=>o.rotation.y+=dt*.3);}if(moving){flight.time+=dt;const t=Math.min(1,flight.time/1.8);camera.position.fromArray(flightPoint(flight.start,destination.toArray(),t,2));controls.target.fromArray(flightPoint(flight.look,target.toArray(),t));if(t===1)moving=false;}horizons.update(paused?0:dt);updateSignals(paused?0:dt);controls.update();atmosphere.render();}
 function sync(){clock.getDelta();renderer.setAnimationLoop(disposed||lost||document.hidden||!visible?null:frame);}sync();document.addEventListener('visibilitychange',sync);
 function contextLost(e){e.preventDefault();lost=true;sync();onStatus('WEBGL / LOST');}
 function contextRestored(){if(disposed)return;lost=false;resize();sync();onStatus('WEBGL / ONLINE');}
 canvas.addEventListener('webglcontextlost',contextLost);canvas.addEventListener('webglcontextrestored',contextRestored);
 function dispose(){if(disposed)return;disposed=true;sync();removeEventListener('resize',resize);document.removeEventListener('visibilitychange',sync);canvas.removeEventListener('webglcontextlost',contextLost);canvas.removeEventListener('webglcontextrestored',contextRestored);removeEventListener('pagehide',onHide);atmosphere.dispose();disposeScene(scene,controls);shader.dispose();renderer.dispose();renderer.forceContextLoss();}
 function onHide(e){if(!e.persisted)dispose();}addEventListener('pagehide',onHide);
 onStatus('WEBGL / ONLINE');
 return {travel,dispose,visible(value){visible=value;sync();},network(value){signals.forEach(s=>{s.line.visible=value;s.pulse.visible=value;});},focus(index){const node=byIndex.get(index);if(!node)return;node.getWorldPosition(target);destination.copy(target).add(new THREE.Vector3(0,1.5,5));beginFlight();if(paused){camera.position.copy(destination);controls.target.copy(target);moving=false;controls.update();}},pause(value){paused=value;if(paused&&moving){camera.position.copy(destination);controls.target.copy(target);moving=false;controls.update();}}};
}
