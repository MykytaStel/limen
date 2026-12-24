export function universe(seed=42,count=1600){
 let state=seed>>>0;const random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
 return Array.from({length:count},(_,i)=>{const r=2+random()*28,a=i%4*Math.PI/2+r*.22+(random()-.5)*.65;return [Math.cos(a)*r,(random()-.5)*2,Math.sin(a)*r];});
}
export function orbit(radius,time,phase=0){const a=time/Math.pow(radius,1.5)+phase;return [radius*Math.cos(a),0,radius*Math.sin(a)];}
