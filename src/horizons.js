import * as THREE from 'three';
export function createHorizons(scene){
 const root=new THREE.Group();scene.add(root);
 const material=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{tint:{value:new THREE.Color(0x55796c)},time:{value:0}},vertexShader:'varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p; uniform vec3 tint; uniform float time; void main(){vec3 d=normalize(p);float band=exp(-abs(d.y+.12+sin(d.x*4.+time*.025)*.09)*7.);float haze=.5+.5*sin(d.x*12.+d.z*9.);gl_FragColor=vec4(vec3(.012,.016,.019)+tint*band*(.035+.045*haze),1.);}'});
 const sky=new THREE.Mesh(new THREE.SphereGeometry(78,48,24),material);root.add(sky);
 const rings=new THREE.Group();root.add(rings);
 for(let i=0;i<7;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(13+i*3,.018,5,128),new THREE.MeshBasicMaterial({color:0x789489,transparent:true,opacity:.12-i*.012}));ring.rotation.x=Math.PI/2;ring.position.y=-6;rings.add(ring);}
 const goal=new THREE.Color(0x55796c);
 return {select(color){goal.setHex(color);},update(dt){material.uniforms.time.value+=dt;material.uniforms.tint.value.lerp(goal,1-Math.exp(-dt*2));rings.rotation.y+=dt*.015;}};
}
