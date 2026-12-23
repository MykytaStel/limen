export function createSoundscape(button) {
  let context, master, voices=[], enabled=false, pending=false;
  function stop(){enabled=false; if(context){const t=context.currentTime;master.gain.cancelScheduledValues(t);master.gain.setTargetAtTime(0,t,.12);const old=context;setTimeout(()=>{if(!enabled&&context===old)old.suspend().catch(()=>{});},800);}button.setAttribute('aria-pressed','false');button.textContent='Sound / OFF';}
  async function start(){if(pending)return;pending=true;try{
    if(!context){context=new AudioContext();master=context.createGain();master.gain.value=0;master.connect(context.destination);
      for(const [frequency,volume] of [[55,.22],[82.41,.12],[110,.08],[164.81,.04]]){const oscillator=context.createOscillator(),gain=context.createGain();oscillator.type='sine';oscillator.frequency.value=frequency;gain.gain.value=volume;oscillator.connect(gain).connect(master);oscillator.start();voices.push(oscillator);}
    }
    await context.resume();enabled=true;master.gain.cancelScheduledValues(context.currentTime);master.gain.setTargetAtTime(.12,context.currentTime,.4);button.textContent='Sound / ON';button.setAttribute('aria-pressed','true');
  }catch{button.textContent='Sound unavailable';}finally{pending=false;}}
  button.addEventListener('click',()=>enabled?stop():start());
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  return {focus(index){if(!enabled)return;voices.forEach((v,i)=>v.frequency.setTargetAtTime([55,82.41,110,164.81][i]*Math.pow(2,(index%5)/12),context.currentTime,.5));}};
}
