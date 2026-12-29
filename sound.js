// أصوات هادئة مولّدة بالكامل داخل المتصفح: نغمة خلفية دافئة ونقرات ناعمة. لا ضجيج ولا أصوات حادة.
export function makeSound(ctx){
 let A,out,on=false,water,pad;const now=()=>A.currentTime,NT=[146.83,220,293.66,369.99,440,587.33,739.99,880];
 const filt=(t,f)=>{const b=A.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=.3;return b};
 function init(){A=ctx||new(window.AudioContext||window.webkitAudioContext)();out=A.createGain();out.gain.value=0;const lp=filt('lowpass',2200),dl=A.createDelay(1),fb=A.createGain(),w=A.createGain();dl.delayTime.value=.42;fb.gain.value=.3;w.gain.value=.2;out.connect(lp);lp.connect(A.destination);lp.connect(dl);dl.connect(fb).connect(dl);dl.connect(w).connect(A.destination);
  pad=A.createGain();pad.gain.value=0;const pf=filt('lowpass',520);pad.connect(pf).connect(out);for(const[f,d,g]of[[146.83,0,.5],[146.83,5,.4],[220,-4,.3],[293.66,3,.16]]){const o=A.createOscillator(),q=A.createGain();o.type='triangle';o.frequency.value=f;o.detune.value=d;q.gain.value=g;o.connect(q).connect(pad);o.start()}
  const l=A.createOscillator(),m=A.createGain();l.frequency.value=.07;m.gain.value=90;l.connect(m).connect(pf.frequency);l.start();
  const n=A.sampleRate*5,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);let p=0;for(let i=0;i<n;i++){p=.985*p+.015*(Math.random()*2-1);d[i]=p*3}const k=A.sampleRate*.5|0;for(let i=0;i<k;i++)d[i]=d[i]*(i/k)+d[n-k+i]*(1-i/k);const s=A.createBufferSource();s.buffer=b;s.loop=true;s.loopEnd=(n-k)/A.sampleRate;water=A.createGain();water.gain.value=0;s.connect(filt('lowpass',900)).connect(water).connect(out);s.start()}
 /* جرس ناعم: دخول بطيء قليلًا وخفوت طويل */
 function bell(f,t,v){for(const[k,g,d]of[[1,1,1.9],[2,.18,1.1]]){const o=A.createOscillator(),e=A.createGain();o.frequency.value=f*k;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v*g,t+.035);e.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(e).connect(out);o.start(t);o.stop(t+d+.05)}}
 const ok=()=>A&&on;
 return{
  toggle(v){if(!A)init();on=v??!on;A.resume?.();const t=now();out.gain.cancelScheduledValues(t);out.gain.setTargetAtTime(on?.5:0,t,on?.9:.2);pad.gain.setTargetAtTime(on?.13:0,t,1.6);return on},
  get on(){return on},
  air(speed,near){if(ok())water.gain.setTargetAtTime(near*near*.1,now(),.8)},
  station(i){if(!ok())return;const t=now()+.05;[[2,4,5],[1,3,4],[2,3,5],[4,3,2],[3,4,5],[4,5,6],[2,4,6]][i%7].forEach((n,k)=>bell(NT[n],t+k*.3,.12-.02*k))},
  gate(){if(!ok())return;const t=now();[0,1,2,4].forEach((n,k)=>bell(NT[n],t+k*.22,.09))},
  whoosh(){if(!ok())return;const t=now();bell(NT[1],t,.05);bell(NT[4],t+.16,.045)},
  magic(){if(!ok())return;const t=now();[4,5,6,7].forEach((n,k)=>bell(NT[n],t+k*.11,.035))},
  click(){if(ok())bell(NT[5],now(),.04)}}}
