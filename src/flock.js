export function createFlock(seed=42,count=120){
 let s=seed>>>0;const rand=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
 return Array.from({length:count},()=>({p:Array.from({length:3},()=>rand()*2-1),v:Array.from({length:3},()=>(rand()-.5)*.02)}));
}
export function stepFlock(agents,cohesion=.5){
 return agents.map((a,i)=>{const force=[0,0,0];let n=0;
 for(let j=0;j<agents.length;j++){if(i===j)continue;const b=agents[j],d=b.p.map((x,k)=>((x-a.p[k]+3)%2)-1),r=Math.hypot(...d);if(r<.28&&r>1e-7){n++;for(let k=0;k<3;k++)force[k]+=d[k]/r*(r<.07?-.008:cohesion*.002)+(b.v[k]-a.v[k])*.08;}}
 let v=a.v.map((x,k)=>x*.99+force[k]/Math.max(n,1));const speed=Math.hypot(...v);if(speed>.025)v=v.map(x=>x*.025/speed);return {p:a.p.map((x,k)=>((x+v[k]+3)%2)-1),v};});
}
