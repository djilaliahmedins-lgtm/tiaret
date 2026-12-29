// لمسة سحرية على الصورة: ميلان ثلاثي الأبعاد، ضوء يتبع المؤشر، ونجوم زليج تتطاير. وأصوات الموقع.
import{makeSound}from'./sound.js';
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,snd=makeSound();
const sb=$('sndb'),paint=()=>{sb.setAttribute('aria-pressed',snd.on);sb.innerHTML='الصوت<span>: '+(snd.on?'مفتوح':'مغلق')+'</span>'};
sb.onclick=()=>{snd.toggle();paint();if(snd.on){snd.air(0,0);snd.station(0)}};
const vid=$('vid');vid.addEventListener('play',()=>{if(snd.on){snd.toggle(false);paint();vid._s=1}});vid.addEventListener('pause',()=>{if(vid._s){vid._s=0;snd.toggle(true);paint()}});
addEventListener('pass',()=>snd.whoosh());document.addEventListener('click',e=>{if(e.target.closest('a[data-trip]'))snd.gate();else if(e.target.closest('button,.btn')&&e.target!=sb)snd.click()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&snd.on){snd.toggle(false);snd._b=1}else if(!document.hidden&&snd._b){snd._b=0;snd.toggle(true)}});
const box=$('mebox'),host=box.parentNode,c=$('magic'),x=c.getContext('2d');let P=[],run=0,on=0,last=0,mag=0,px=0,py=0,off=0,W=0,H=0,k=1;
const CO=['#ffe27a','#f4b92b','#8cf053','#ffffff','#1fbf66','#ff8fc0'];
function star(r,n=8){x.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n,q=i%2?r*.55:r;x[i?'lineTo':'moveTo'](Math.sin(a)*q,Math.cos(a)*q)}x.closePath();x.fill()}
function size(){const r=c.getBoundingClientRect();k=Math.min(devicePixelRatio||1,1.5);W=r.width;H=r.height;c.width=W*k;c.height=H*k}
const add=(X,Y,v,up=0)=>{const a=Math.random()*6.28,s=v*(.3+Math.random());P.push({X,Y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-up,r:2.5+Math.random()*7,a:Math.random()*6,w:(Math.random()-.5)*7,l:1,d:.55+Math.random()*.7,c:CO[Math.random()*CO.length|0],n:Math.random()<.45?8:4})};
function loop(t){const dt=Math.min(.04,(t-last)/1e3||0);last=t;mag+=((on?1:0)-mag)*(1-Math.pow(.02,dt));window.__magic=mag;x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,W,H);
 if(on&&Math.random()<.22){const a=t/420,R=Math.min(W,H)*.43;add(W/2+Math.cos(a)*R,H*.47+Math.sin(a)*R,26,18);add(W/2-Math.cos(a)*R,H*.47-Math.sin(a)*R,26,18)}
 P=P.filter(p=>(p.l-=dt*p.d)>0);for(const p of P){p.vy+=dt*60;p.vx*=.985;p.X+=p.vx*dt;p.Y+=p.vy*dt;p.a+=p.w*dt;x.save();x.translate(p.X,p.Y);x.rotate(p.a);x.scale(1,.4+.6*Math.abs(Math.cos(p.a*1.6)));x.globalAlpha=Math.min(1,p.l*1.8);x.fillStyle=p.c;x.shadowColor=p.c;x.shadowBlur=9;star(p.r*(.5+p.l*.6),p.n);x.restore()}
 if(on||P.length||mag>.01)requestAnimationFrame(loop);else{run=0;window.__magic=0}}
const go=()=>{if(!run){run=1;last=performance.now();requestAnimationFrame(loop)}};
function move(e){const r=box.getBoundingClientRect(),q=c.getBoundingClientRect(),u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height;box.style.setProperty('--mx',u*100+'%');box.style.setProperty('--my',v*100+'%');box.style.setProperty('--ry',((u-.5)*16).toFixed(1)+'deg');box.style.setProperty('--rx',((.5-v)*9).toFixed(1)+'deg');box.style.setProperty('--shx',((.5-u)*70).toFixed(0)+'px');box.style.setProperty('--shy',((.5-v)*30).toFixed(0)+'px');const X=e.clientX-q.left,Y=e.clientY-q.top;if(Math.hypot(X-px,Y-py)>9){for(let i=0;i<1;i++)add(X,Y,60,20);px=X;py=Y}}
function start(e){if(calm)return;clearTimeout(off);if(!on){size();on=1;box.classList.add('on');box.style.setProperty('--sc',1.035);snd.magic();const q=c.getBoundingClientRect();for(let i=0;i<20;i++)add(e.clientX-q.left,e.clientY-q.top,230,60)}move(e);go()}
function stop(){on=0;box.classList.remove('on');for(const p of['--rx','--ry','--sc','--shx','--shy'])box.style.removeProperty(p)}
box.addEventListener('pointerenter',e=>e.pointerType=='mouse'&&start(e));box.addEventListener('pointermove',e=>on&&move(e));box.addEventListener('pointerleave',e=>e.pointerType=='mouse'&&stop());
box.addEventListener('pointerdown',e=>{if(e.pointerType!='mouse'){start(e);clearTimeout(off);off=setTimeout(stop,2600)}});
