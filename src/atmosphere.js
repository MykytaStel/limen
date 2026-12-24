import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
export function createAtmosphere(renderer,scene,camera){
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
 scene.add(new THREE.HemisphereLight(0xc4d8d2,0x272b24,1.6));
 const key=new THREE.DirectionalLight(0xe4eadc,2.4);key.position.set(8,12,6);scene.add(key);
 const rim=new THREE.DirectionalLight(0x91b4a5,1.8);rim.position.set(-9,3,-8);scene.add(rim);
 let composer=null;
 if(innerWidth>750){try{composer=new EffectComposer(renderer);composer.addPass(new RenderPass(scene,camera));composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),.55,.55,.8));composer.addPass(new OutputPass());}catch{composer?.dispose();composer=null;}}
 return {resize(w,h){if(composer){composer.setPixelRatio(renderer.getPixelRatio());composer.setSize(w,h);}},render(){if(composer)composer.render();else renderer.render(scene,camera);},dispose(){if(composer){for(const pass of composer.passes)pass.dispose?.();composer.dispose();}}};
}
