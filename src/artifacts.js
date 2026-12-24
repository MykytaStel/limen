import * as THREE from 'three';
export function artifactGeometry(index){
 switch(index%11){
 case 0:return new THREE.IcosahedronGeometry(.42,2);
 case 1:return new THREE.TorusKnotGeometry(.29,.085,96,12,2,3);
 case 2:return new THREE.OctahedronGeometry(.48,1);
 case 3:return new THREE.TorusGeometry(.36,.09,12,64);
 case 4:return new THREE.SphereGeometry(.43,32,20);
 case 5:return new THREE.BoxGeometry(.62,.62,.62,2,2,2);
 case 6:return new THREE.DodecahedronGeometry(.42);
 case 7:return new THREE.CapsuleGeometry(.23,.45,8,20);
 case 8:return new THREE.TorusKnotGeometry(.28,.065,96,12,3,5);
 case 9:return new THREE.CylinderGeometry(.15,.43,.7,6);
 default:return new THREE.TetrahedronGeometry(.49,1);
 }
}
export function createArtifact(index,color){
 const geometry=artifactGeometry(index);
 const mesh=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color,metalness:.65,roughness:.32,emissive:color,emissiveIntensity:.13}));
 const edges=new THREE.LineSegments(new THREE.EdgesGeometry(geometry,24),new THREE.LineBasicMaterial({color,transparent:true,opacity:.32}));mesh.add(edges);return mesh;
}
