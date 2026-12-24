import * as THREE from 'three';
export function createMonolith(){
 const group=new THREE.Group();
 const shape=new THREE.Shape();shape.moveTo(-.78,-2.4);shape.lineTo(.55,-2.4);shape.lineTo(1.03,-1.5);shape.lineTo(.7,2.35);shape.lineTo(-.35,2.65);shape.lineTo(-1.02,1.35);shape.closePath();
 const geometry=new THREE.ExtrudeGeometry(shape,{depth:.85,bevelEnabled:true,bevelThickness:.12,bevelSize:.12,bevelSegments:3,steps:1});geometry.center();
 const material=new THREE.MeshStandardMaterial({color:0x24282a,metalness:.72,roughness:.38});
 const stone=new THREE.Mesh(geometry,material);stone.rotation.y=.3;group.add(stone);
 const seam=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-.22,-2.1,.57),new THREE.Vector3(.12,-.5,.57),new THREE.Vector3(-.18,.45,.57),new THREE.Vector3(.22,2.1,.57)]),new THREE.LineBasicMaterial({color:0xe4d4af}));stone.add(seam);
 const plinth=new THREE.Mesh(new THREE.CylinderGeometry(1.7,2.1,.22,64),new THREE.MeshStandardMaterial({color:0x17191b,roughness:.85}));plinth.position.y=-2.85;group.add(plinth);
 for(let i=0;i<3;i++){const ring=new THREE.Mesh(new THREE.RingGeometry(2.1+i*.45,2.115+i*.45,96),new THREE.MeshBasicMaterial({color:0xaaa18b,transparent:true,opacity:.22,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=-2.72;group.add(ring);}
 return group;
}
