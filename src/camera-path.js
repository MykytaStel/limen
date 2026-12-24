export function smoothstep(t){const x=Math.max(0,Math.min(1,t));return x*x*(3-2*x);}
export function flightPoint(start,end,t,lift=0){const u=smoothstep(t);return start.map((v,i)=>v+(end[i]-v)*u+(i===1?Math.sin(Math.PI*u)*lift:0));}
