export const zones=[
 {id:'genesis',label:'Genesis',position:[0,0,0],color:0xaac8b5},
 {id:'systems',label:'Systems',position:[-9,1,-7],color:0x9ebfae},
 {id:'research',label:'Research',position:[9,2,-8],color:0xc9ac84},
 {id:'products',label:'Products',position:[0,-3,-15],color:0xb4a6ca}
];
export function artifactPosition(index,total,radius=3.2){
 if(!Number.isInteger(index)||!Number.isInteger(total)||total<1||index<0||index>=total)throw new RangeError('Invalid artifact index');
 const angle=index/total*Math.PI*2;
 return [Math.cos(angle)*radius,Math.sin(angle*2)*.7,Math.sin(angle)*radius];
}
export function graphicsBudget(width,dpr){return {pixelRatio:Math.min(Math.max(dpr||1,1),width<650?1:1.5),stars:width<650?700:2200};}
