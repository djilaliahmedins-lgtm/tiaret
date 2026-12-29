// خلفية الموقع: تحليق ثلاثي الأبعاد مُصيَّر في بلندر، يتقدّم مع التمرير، وفوقه بتلات دفلى تطير
// للخفة: تُحمّل الصور القريبة من مكان الزائر فقط، وتُفك خارج الخيط الرئيسي، ويُحتفظ بعدد قليل منها في الذاكرة
{const c=document.getElementById('scene'),x=c.getContext('2d',{alpha:false}),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,save=calm||navigator.connection?.saveData,N=160,small=innerWidth<820,STEP=save?32:small?3:2,KEEP=small?7:9;
let W,H,o,gen=0,cur=0,mx=0,my=0,sx=0,sy=0,last=0,drawn=0,busy=0,dirty=1;const L=Math.floor((N-1)/STEP),bm=new Map(),blob=new Map(),wait=new Set();
const url=i=>`media/bg/${o}_${String(i*STEP).padStart(3,'0')}.webp`;
async function get(i,g){if(i<0||i>L||bm.has(i)||wait.has(i))return;wait.add(i);busy++;try{let b=blob.get(i);if(!b){b=await(await fetch(url(i))).blob();if(g!=gen)return;blob.set(i,b)}const m=await createImageBitmap(b);if(g!=gen){m.close();return}bm.set(i,m);dirty=1}catch{}finally{wait.delete(i);busy--}}
/* الأقرب أولًا، ثم نقاط متباعدة حتى تكون هناك صورة جاهزة دائمًا */
function feed(){const k=Math.round(cur/STEP),g=gen;for(let d=0;d<=KEEP&&busy<4;d++){get(k+d,g);if(d)get(k-d,g)}for(let i=0;i<=L&&busy<3;i+=8)get(i,g);for(const[i,m]of bm)if(Math.abs(i-k)>KEEP+3&&i%8){m.close();bm.delete(i)}}
function size(){const n=innerWidth<innerHeight?'port':'land';if(!W||innerWidth!=c._w||Math.abs(innerHeight-c._h)>140){c._w=innerWidth;c._h=innerHeight;const k=Math.min(1,1600/innerWidth);W=c.width=Math.round(innerWidth*k);H=c.height=Math.round(c.clientHeight*k)}if(n!=o){o=n;gen++;wait.clear();busy=0;bm.forEach(m=>m.close());bm.clear();blob.clear()}dirty=1}
const near=i=>{for(let d=0;d<=L;d++){if(bm.has(i-d))return bm.get(i-d);if(bm.has(i+d))return bm.get(i+d)}};
const P=calm?[]:Array.from({length:small?8:14},()=>({x:Math.random(),y:Math.random(),z:.4+Math.random()*.9,a:Math.random()*6,s:.3+Math.random()}));
let max=1;const measure=()=>max=Math.max(1,document.documentElement.scrollHeight-innerHeight);setInterval(measure,1500);measure();
function draw(t){if(!document.hidden)requestAnimationFrame(draw);const to=Math.min(1,Math.max(0,scrollY/max))*(N-1),mov=Math.abs(to-cur)>.4;
 if(t-drawn<(mov?15:calm?500:32)&&!dirty)return;const dt=Math.min(.05,(t-last)/1e3||0);last=drawn=t;dirty=0;cur+=(to-cur)*(1-Math.pow(.004,dt));if(Math.abs(to-cur)>30)cur=to;feed();
 sx+=(mx-sx)*.07;sy+=(my-sy)*.07;const m=near(Math.round(cur/STEP));
 if(!m){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#a9c9e6');g.addColorStop(.6,'#dfe9ea');g.addColorStop(1,'#a8c46f');x.fillStyle=g;x.fillRect(0,0,W,H)}
 else{const z=1.06+(calm?0:Math.sin(t/7e3)*.012),s=Math.max(W/m.width,H/m.height)*z,w=m.width*s,h=m.height*s;x.drawImage(m,(W-w)/2-sx*W*.022,(H-h)/2-sy*H*.02,w,h)}
 for(const p of P){p.x+=dt*(.018+.02*p.z)+Math.sin(t/900+p.a)*.0004;p.y+=dt*.035*p.z;p.a+=dt*p.s;if(p.x>1.05)p.x=-.05;if(p.y>1.05){p.y=-.05;p.x=Math.random()}
  const r=W*.0075*p.z+3;x.save();x.translate(p.x*W,p.y*H);x.rotate(p.a);x.scale(1,.35+.65*Math.abs(Math.cos(p.a*1.7)));x.fillStyle=p.s>.8?'#f06fa6':'#ffb3d1';x.beginPath();x.moveTo(0,-r);x.quadraticCurveTo(r*1.1,-r*.4,0,r);x.quadraticCurveTo(-r*1.1,-r*.4,0,-r);x.fill();x.restore()}}
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});addEventListener('resize',()=>{size();measure()});document.addEventListener('visibilitychange',()=>document.hidden||requestAnimationFrame(draw));size();requestAnimationFrame(draw)}
