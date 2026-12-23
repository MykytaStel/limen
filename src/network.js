// Curated thematic relationships, not live telemetry or software dependencies.
export const links=[[0,1],[0,2],[0,10],[1,10],[2,5],[3,5],[3,4],[4,0],[6,7],[8,10],[9,2]];
export function neighbors(index){return links.flatMap(([a,b])=>a===index?[b]:b===index?[a]:[]);}
export function signalPhase(time,index){return ((time*.22+index*.137)%1+1)%1;}
export function searchProjects(projects,query){const q=query.trim().toLowerCase();return projects.map((p,i)=>({p,i})).filter(({p})=>p.slice(0,4).join(' ').toLowerCase().includes(q)).map(({i})=>i);}
export function readDiscoveries(storage){try{const value=JSON.parse(storage.getItem('limen-discoveries')||'[]');return new Set(Array.isArray(value)?value.filter(i=>Number.isInteger(i)&&i>=0&&i<11):[]);}catch{return new Set();}}
export function discover(storage,set,index){set.add(index);try{storage.setItem('limen-discoveries',JSON.stringify([...set]));}catch{}return set.size;}
