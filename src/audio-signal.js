let energy=0;
export function publishSpectrum(bins){energy=bins.length?bins.reduce((s,x)=>s+x,0)/(255*bins.length):0;return energy;}
export function audioEnergy(){return energy;}
