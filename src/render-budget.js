export function nextScale(scale,meanMs,min=.65,max=1.5){
 if(!Number.isFinite(meanMs)||meanMs<=0)return scale;
 if(meanMs>24)return Math.max(min,scale-.15);
 if(meanMs<15)return Math.min(max,scale+.05);
 return scale;
}
