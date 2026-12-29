// عالم الموقع ثلاثي الأبعاد: خلفية حيّة + مشاهد مربوطة بأقسام الصفحة
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {SVGLoader} from 'three/addons/loaders/SVGLoader.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=innerWidth<820;
const cv=$('world'),R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'});
let dpr=Math.min(devicePixelRatio||1,small?1.4:1.6);
R.setPixelRatio(dpr);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.18;R.autoClear=false;R.debug.checkShaderErrors=false;
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,1,.1,80);cam.position.z=20;
const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.8;
const key=new THREE.DirectionalLight('#f3ffe8',2.2);key.position.set(5,8,9);S.add(key);
const glow=new THREE.PointLight('#8ae852',90,40);glow.position.set(-6,3,6);S.add(glow);
const C={gold:'#d6a93f',lime:'#58b243',deep:'#0a4a2a',dark:'#062a18',white:'#f4fff0',red:'#d8322f'};
const mat=(c,o={})=>new THREE.MeshPhysicalMaterial({color:c,roughness:.22,metalness:.25,clearcoat:1,clearcoatRoughness:.12,...o});
const lime=mat(C.lime,{metalness:.45,roughness:.16,emissive:'#1f7a10',emissiveIntensity:.25}),deep=mat(C.deep,{metalness:.55}),white=mat(C.white,{metalness:.05}),red=mat(C.red),gold=mat('#e3b548',{metalness:.5,roughness:.24,emissive:'#6b4700',emissiveIntensity:.35}),chrome=gold;
const mesh=(g,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);return o};
const G=(...a)=>{const g=new THREE.Group();if(a.length)g.add(...a);return g};
const poly=(p,d=.3,b=.06)=>{const s=new THREE.Shape(p.map(([x,y])=>new THREE.Vector2(x,y)));const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:5,curveSegments:10});g.center();return g};
const star=(r,k=.765)=>Array.from({length:16},(_,i)=>{const q=i%2?r*k:r,a=i*Math.PI/8;return[Math.sin(a)*q,Math.cos(a)*q]});
const tor=(r,w,a=Math.PI*2)=>new THREE.TorusGeometry(r,w,16,72,a);
const tick=[[-1.62,.02],[-1.08,.56],[-.36,-.16],[1.28,1.58],[1.84,1.02],[-.36,-1.24]];
const starRing=(r,w,d=.12)=>{const s=new THREE.Shape(star(r).map(p=>new THREE.Vector2(...p)));s.holes.push(new THREE.Path(star(r-w).map(p=>new THREE.Vector2(...p))));const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2});g.center();return g};

const M=new THREE.Object3D();

const TL=new THREE.TextureLoader(),tile=(n,src,edge='#f2fff0')=>{const s=new THREE.Shape(),w=.95,r=.34;s.moveTo(-w+r,-w);s.lineTo(w-r,-w);s.quadraticCurveTo(w,-w,w,-w+r);s.lineTo(w,w-r);s.quadraticCurveTo(w,w,w-r,w);s.lineTo(-w+r,w);s.quadraticCurveTo(-w,w,-w,w-r);s.lineTo(-w,-w+r);s.quadraticCurveTo(-w,-w,-w+r,-w);
  const g=new THREE.ShapeGeometry(s,12),uv=g.attributes.uv,p=g.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(p.getX(i)+w)/2/w,(p.getY(i)+w)/2/w);
  const tex=TL.load(src);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;const b=new THREE.ExtrudeGeometry(s,{depth:.2,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:4});
  return{n,o:G(mesh(b,mat(edge,{metalness:.3}),0,0,-.28),mesh(g,new THREE.MeshBasicMaterial({map:tex,transparent:true,toneMapped:false}),0,0,.005))}};

/* ---------- ربط المشاهد بالأقسام ---------- */
const stages=[];let vw=1,vh=1,wpp=1;
const bind=(id,g,size,up)=>{const el=$(id);if(!el)return;S.add(g);stages.push({el,g,size,up})};
const ptr={x:.5,y:.5,sx:.5,sy:.5};
addEventListener('pointermove',e=>{ptr.x=e.clientX/innerWidth;ptr.y=e.clientY/innerHeight},{passive:true});

/* ---------- 1. الواجهة: وردة زليج مجسّمة تتركّب قطعة قطعة ---------- */
{const D=Math.PI/180,po=(v)=>v.map(([r,a])=>[Math.sin(a*D)*r,Math.cos(a*D)*r]),piece=(p,m,z,d=.16)=>{const cx=p.reduce((a,b)=>a+b[0],0)/p.length,cy=p.reduce((a,b)=>a+b[1],0)/p.length,sh=new THREE.Shape(p.map(([x,y])=>new THREE.Vector2(cx+(x-cx)*.965,cy+(y-cy)*.965))),g=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelSize:.03,bevelThickness:.05,bevelSegments:3});g.translate(-cx,-cy,0);const o=mesh(g,m,cx,cy,z);o.userData={x:cx,y:cy,z,r:Math.hypot(cx,cy),q:Math.random()*6};return o};
 const cream=mat('#f7f3e4',{metalness:.05,roughness:.28}),em=mat('#0a8350',{metalness:.3}),leaf=mat('#5cb247',{metalness:.25}),dk=mat('#05472d',{metalness:.35}),st=(R,r,n=16)=>po(Array.from({length:n},(_,i)=>[i%2?r:R,i*360/n]));
 const out=[piece(st(3.72,3.12,32),cream,-.62,.1),piece(st(3.62,3,32),em,-.5)],pc=[];
 for(let i=0;i<8;i++){const a=i*45,h=a+22.5;pc.push(piece(po([[1.62,a],[2.08,a-19],[2.78,a-13],[3.2,a],[2.78,a+13],[2.08,a+19]]),gold,-.2),piece(po([[2.14,h],[2.66,h-10],[3.4,h],[2.66,h+10]]),leaf,-.22),piece(po([[.75,h],[1.38,h-20],[2.02,h],[1.38,h+20]]),cream,-.12))}
 pc.push(piece(st(1.68,.76),dk,.02),piece(st(.62,.34),gold,.22));
 const g=G(...out,...pc),spin=G(g),rg=mesh(tor(3.98,.035),gold,0,0,-.5);
 bind('heroStage',G(spin,rg),small?8.6:8.7,(t,dt)=>{const T=calm?9:t;g.children.forEach(o=>{const u=o.userData,q=Math.min(1,Math.max(0,(T-.12-u.r*.16)/1.1)),e=1-Math.pow(1-q,4),w=Math.sin(T*1.1-u.r*1.5)*.05*q;const m=window.__magic||0,b=m*(.1+.07*Math.sin(T*2.6-u.r*1.8+u.q));o.position.set(u.x*(1+(1-e)*1.4+b),u.y*(1+(1-e)*1.4+b),u.z+(1-e)*7+w+m*.35*Math.sin(T*3-u.r*2));let fl=0;if(m>.01&&u.r>.5){let f=(T/4.2-(4-u.x)/15)%1;if(f<0)f++;f=Math.min(1,f/.34);fl=f*f*(3-2*f)*Math.PI*2*m}o.rotation.set((1-e)*u.q,(1-e)*2.4+fl,0);o.scale.setScalar(Math.max(.001,e))});{const n=window.__magic||0;g.userData.a=(g.userData.a||0)-dt*(.045+n*.32);g.rotation.z=g.userData.a}spin.rotation.set((ptr.sy-.5)*.42,(ptr.sx-.5)*.55,0)});}

/* ---------- عجلة ثلاثية الأبعاد تُسحب باليد ---------- */
function Wheel({stage,items,rad,y=0,tilt=.32,auto=3.8,face=false,ev,label=true,lift=1.15}){
 const el=$(stage),g=new THREE.Group(),n=items.length,st=Math.PI*2/n;g.rotation.x=tilt;
 let rot=0,to=0,cur=0,drag=null,idle=0,touched=false;
 const L=items.map((it,i)=>{g.add(it.o);it.o.userData.s=it.o.scale.x;if(!label)return null;const b=document.createElement('button');b.type='button';b.className='tag';b.textContent=it.n;b.onclick=()=>{touched=true;go(i)};el.append(b);return b});
 const set=i=>{i=(i%n+n)%n;if(i!=cur||set.f){set.f=0;cur=i;dispatchEvent(new CustomEvent(ev,{detail:i}))}};set.f=1;
 const go=i=>{let d=-i*st-to;d=((d+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;to+=d;set(i)};
 el.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;drag={x:e.clientX,r:to,m:0};touched=true;el.setPointerCapture(e.pointerId);el.classList.add('grab')});
 el.addEventListener('pointermove',e=>{if(!drag)return;const d=e.clientX-drag.x;drag.m=Math.max(drag.m,Math.abs(d));to=drag.r+d*Math.min(.009,3.2/el.clientWidth);set(Math.round(-to/st))});
 const up=()=>{if(!drag)return;drag=null;el.classList.remove('grab');to=Math.round(to/st)*st;set(Math.round(-to/st))};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 addEventListener(ev+':go',e=>{touched=true;go(cur+e.detail)});addEventListener(ev+':to',e=>{touched=true;go(e.detail)});
 const V=new THREE.Vector3();
 return{g,update(t,dt,s){if(!touched&&!calm&&!drag){idle+=dt;if(idle>auto){idle=0;go(cur+1)}}
  rot+=(to-rot)*(1-Math.pow(.0009,dt));g.rotation.y=(ptr.sx-.5)*.12;
  const box=el.getBoundingClientRect();
  items.forEach((it,i)=>{const a=i*st+rot,f=(Math.cos(a)+1)/2,o=it.o,z=.62+.5*Math.pow(f,3);o.position.set(Math.sin(a)*rad,y+Math.sin(t*1.1+i)*.09+Math.pow(f,6)*.35,Math.cos(a)*rad);
   o.rotation.y=face?a:Math.sin(t*.7+i)*.45+(1-f)*a*.4;o.scale.setScalar(o.userData.s*z);it.tick?.(t,f);
   if(L[i]){V.set(0,-lift,0).applyMatrix4(o.matrixWorld).project(cam);const px=(V.x+1)/2*vw-box.left,py=(1-V.y)/2*vh-box.top;L[i].style.transform=`translate(${px.toFixed(1)}px,${py.toFixed(1)}px) translate(-50%,0) scale(${(.72+.32*f).toFixed(3)})`;const v=small?Math.pow(f,3):Math.pow(f,1.6);L[i].style.opacity=v<.34?0:1;L[i].style.pointerEvents=v<.34?'none':'auto';L[i].style.zIndex=Math.round(f*20);L[i].classList.toggle('on',i==cur)}})}}}

/* ---------- 2. خريطة البرنامج ---------- */
const arc=(r,a0,a1,w=.2,d=.2)=>{const s=new THREE.Shape(),k=.34;s.absarc(0,0,r+w,a0,a1,false);const e=(rr,a)=>s.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);e(r+w+.2,a1);e(r,a1+k);e(r-w-.2,a1);s.absarc(0,0,r-w,a1,a0,true);const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:4,curveSegments:24});g.translate(0,0,-d/2);return g};
const loopIcon=(r,w,m)=>G(...[0,1,2].map(i=>mesh(arc(r,i*2.0944+.2,i*2.0944+1.72,w,.18),m)));
const cyl=(a,b,h,s=28)=>new THREE.CylinderGeometry(a,b,h,s),box=(x,y,z,r=.08)=>new RoundedBoxGeometry(x,y,z,4,r),ball=(r,d=28)=>new THREE.SphereGeometry(r,d,d);

const icons=[
 ()=>G(mesh(box(1.3,.86,.42,.12),lime),mesh(tor(.27,.065,Math.PI),chrome,0,.43),mesh(box(1.34,.1,.46,.04),deep,0,.02),mesh(box(.2,.24,.5,.05),chrome)),
 ()=>loopIcon(.55,.15,lime),
 ()=>{const b=mesh(new THREE.LatheGeometry([[0,.95],[.16,.75],[.29,.4],[.32,0],[.26,-.4],[.18,-.55],[0,-.55]].map(p=>new THREE.Vector2(...p)),32),white),f=[0,1,2].map(i=>{const m=mesh(poly([[0,.3],[.34,-.25],[.3,-.5],[0,-.25]],.05,.02),lime);m.position.set(Math.cos(i*2.094)*.36,-.35,Math.sin(i*2.094)*.36);m.rotation.y=-i*2.094;return m});const g=G(b,...f,mesh(ball(.13),lime,0,.28,.24),mesh(new THREE.ConeGeometry(.17,.5,20),mat('#ffd27a',{emissive:'#ff8a2a',emissiveIntensity:1.6}),0,-.8));g.children.at(-1).rotation.x=Math.PI;g.rotation.z=-.45;return G(g)},
 ()=>G(mesh(box(1,1,.24,.1),deep),mesh(box(.56,.56,.34,.06),lime),...[...Array(16)].map((_,i)=>{const s=i>>2,k=(i%4-1.5)*.22,h=.6;return mesh(box(s<2?.2:.07,s<2?.07:.2,.08,.02),chrome,s==0?h:s==1?-h:k,s<2?k:s==2?h:-h)})),
 ()=>{const c=mesh(new THREE.ConeGeometry(.42,.95,40),lime,0,-.42);c.rotation.x=Math.PI;return G(mesh(ball(.5),lime,0,.28),c,mesh(ball(.22),white,0,.3,.36))},
 ()=>G(mesh(new THREE.LatheGeometry([[0,-.02],[.2,.04],[.42,.3],[.5,.75],[.45,.75],[.36,.34],[0,.12]].map(p=>new THREE.Vector2(...p)),40),lime),mesh(cyl(.07,.1,.4),lime,0,-.2),mesh(box(.62,.2,.5,.05),deep,0,-.5),(()=>{const m=mesh(tor(.24,.05),chrome,-.5,.44);return m})(),mesh(tor(.24,.05),chrome,.5,.44)),
 ()=>{const s=new THREE.Shape();s.moveTo(0,.85);s.quadraticCurveTo(.4,.6,.72,.6);s.quadraticCurveTo(.75,-.35,0,-.85);s.quadraticCurveTo(-.75,-.35,-.72,.6);s.quadraticCurveTo(-.4,.6,0,.85);const g=new THREE.ExtrudeGeometry(s,{depth:.2,bevelEnabled:true,bevelSize:.07,bevelThickness:.07,bevelSegments:5});g.center();const k=mesh(poly(tick,.2,.06),white,0,0,.26);k.scale.setScalar(.27);return G(mesh(g,lime),k)},
 ()=>G(mesh(cyl(.08,.13,.6),mat('#8a6434'),0,-.5),mesh(new THREE.IcosahedronGeometry(.5,1),mat('#4fae35',{flatShading:true}),0,.1),mesh(new THREE.IcosahedronGeometry(.34,1),mat(C.lime,{flatShading:true}),.3,.42,.12),mesh(new THREE.IcosahedronGeometry(.3,1),mat('#6fcb42',{flatShading:true}),-.32,.38,.05)),
];
{const names=window.AXES.map(a=>a.s||a.t),root=new THREE.Group();
 const items=icons.map((f,i)=>{const ic=f(),rim=mesh(tor(.98,.06),mat(C.gold,{metalness:.9,roughness:.2,emissive:'#7a5200',emissiveIntensity:.4}),0,-.92),base=mesh(cyl(.95,1.05,.16,48),mat('#ffffff',{metalness:.1}),0,-.98);rim.rotation.x=Math.PI/2;const m=rim.material;return{o:G(ic,rim,base),n:names[i],tick:(t,f)=>{ic.rotation.y=Math.sin(t*.8+i)*.5;m.emissiveIntensity=.2+.6*Math.pow(f,8)}}});
 const w=Wheel({stage:'mapStage',items,rad:4.55,y:1.5,tilt:.4,ev:'axis',lift:1.2});root.add(w.g);
 // خريطة الجزائر الحقيقية من موشورات سداسية
 const pts=(window.MAP.path.match(/-?[\d.]+ -?[\d.]+/g)||[]).map(p=>p.split(' ').map(Number)),inside=(x,y)=>{let c=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const[a,b]=pts[i],[d,e]=pts[j];if((b>y)!=(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
 const k=.0104,sp=small?31:25,hx=[],[tx,ty]=window.MAP.tiaret;for(let r=0,y=0;y<window.MAP.h;r++,y+=sp*.866)for(let x=(r%2)*sp/2;x<window.MAP.w;x+=sp)if(inside(x,y))hx.push([(x-450)*k,(y-449)*k,Math.hypot(x-tx,y-ty)]);
 const mp=new THREE.InstancedMesh(new THREE.CylinderGeometry(sp*k*.54,sp*k*.54,1,6),mat('#ffffff',{metalness:.5,roughness:.28}),hx.length),col=new THREE.Color(),near=Math.min(...hx.map(h=>h[2]));
 hx.forEach((h,i)=>{col.set(h[2]<sp*.9?'#ffc53a':'#0f8a52').lerp(new THREE.Color('#05472d'),h[2]<sp*.9?0:Math.min(1,h[2]/620));mp.setColorAt(i,col)});mp.frustumCulled=false;w.g.add(mp);
 const T=new THREE.Vector3((tx-450)*k,0,(ty-449)*k),beam=mesh(cyl(.09,.16,2.9,20),new THREE.MeshBasicMaterial({color:'#e0332c',transparent:true,opacity:.75,depthWrite:false}),T.x,1.4,T.z),halo=mesh(tor(.5,.045),new THREE.MeshBasicMaterial({color:'#e0332c',transparent:true}),T.x,.9,T.z);halo.rotation.x=Math.PI/2;w.g.add(beam,halo);
 // شعاع من تيارت إلى المحور المختار
 const PN=40,lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(PN*3),3));const pl=new THREE.Points(lg,new THREE.PointsMaterial({color:'#e0332c',size:.17,transparent:true,depthWrite:false}));pl.frustumCulled=false;w.g.add(pl);
 let sel=0;addEventListener('axis',e=>sel=e.detail);const A=new THREE.Vector3(),B=new THREE.Vector3(0,3.4,-1.5);
 const place=t=>{hx.forEach((h,i)=>{const hot=h[2]<sp*.9,H=hot?1.5+Math.sin(t*2)*.12:.28+.17*(1+Math.sin(h[2]*.021-t*1.7));M.position.set(h[0],H/2-1.1,h[1]);M.rotation.set(0,Math.PI/6*0,0);M.scale.set(.93,H,.93);M.updateMatrix();mp.setMatrixAt(i,M.matrix)});mp.instanceMatrix.needsUpdate=true};
 place(0);mp.instanceColor.needsUpdate=true;
 bind('mapStage',root,small?11.2:11.8,(t,dt,s)=>{w.update(t,dt,s);place(t);beam.material.opacity=.7+.15*Math.sin(t*2.4);const q=t*.7%1;halo.scale.setScalar(1+q*3);halo.material.opacity=1-q;
  A.copy(items[sel].o.position);A.y-=.9;for(let i=0;i<PN;i++){const u=((i/PN+t*.35)%1),v=1-u;lg.attributes.position.setXYZ(i,v*v*T.x+2*v*u*B.x+u*u*A.x,v*v*.6+2*v*u*B.y+u*u*A.y,v*v*T.z+2*v*u*B.z+u*u*A.z)}lg.attributes.position.needsUpdate=true})}

/* ---------- 3. الرسكلة ---------- */
{const lathe=(p,m)=>mesh(new THREE.LatheGeometry(p.map(a=>new THREE.Vector2(...a)),36),m);
 const bottle=G(lathe([[0,-.95],[.36,-.95],[.4,-.85],[.36,-.5],[.4,-.2],[.38,.2],[.3,.45],[.13,.7],[.13,.88],[0,.88]],mat('#bff4ff',{transparent:true,opacity:.72,roughness:.05})),mesh(cyl(.17,.17,.18),lime,0,.95),mesh(cyl(.415,.415,.4),lime,0,0));
 const kr=mat('#c79a5e',{clearcoat:.1,roughness:.75,metalness:0}),fp=(x,r)=>{const m=mesh(box(.62,.04,1.02,.01),kr,x,.62);m.rotation.z=r;return m},carton=G(mesh(box(1.15,1.05,1.02,.03),kr,0,0,0),fp(-.78,.5),fp(.78,-.5),mesh(box(1.17,.16,1.04,.01),mat('#e2c08c',{clearcoat:.1,roughness:.7,metalness:0}),0,.1));
 const can=G(lathe([[0,-.8],[.36,-.8],[.45,-.68],[.45,.66],[.36,.8],[0,.78]],chrome),mesh(cyl(.456,.456,.75),mat(C.red,{metalness:.7}),0,0),mesh(box(.2,.03,.3,.01),chrome,0,.82));
 const ap=G(mesh(ball(.62),mat('#d23b2c'),0,-.08),mesh(cyl(.035,.05,.34),mat('#6b4a26'),0,.6),(()=>{const l=mesh(ball(.24),lime,.24,.72);l.scale.set(1,.28,.55);l.rotation.z=.5;return l})());ap.children[0].scale.y=.9;
 const items=[bottle,carton,can,ap].map((o,i)=>({o:G(o),n:window.WASTE[i].n,tick:(t,f)=>{o.rotation.y=t*.6;o.rotation.z=Math.sin(t+i)*.12}}));
 const core=loopIcon(1.25,.32,lime);core.position.y=.2;
 const w=Wheel({stage:'recStage',items,rad:3.5,y:0,tilt:.24,ev:'waste',lift:1.35});w.g.add(core);
 let k=0;addEventListener('waste',()=>k=1);bind('recStage',G(w.g),small?8.6:9,(t,dt,s)=>{w.update(t,dt,s);k*=Math.pow(.08,dt);core.rotation.z-=dt*(.5+k*7);core.rotation.y=Math.sin(t*.5)*.35;core.scale.setScalar(1+k*.14)})}

/* ---------- مشروع الذكاء الاصطناعي: كرة عصبية حولها أهم النماذج ---------- */
{const ico=new THREE.IcosahedronGeometry(1.55,2),V=[],u=new Set(),p=ico.attributes.position;for(let i=0;i<p.count;i++){const a=[p.getX(i),p.getY(i),p.getZ(i)],k=a.map(x=>x.toFixed(2)).join();if(!u.has(k)){u.add(k);V.push(new THREE.Vector3(...a))}}
 const lm=new THREE.LineBasicMaterial({color:'#e8c566',transparent:true,opacity:.55}),net=G(new THREE.LineSegments(new THREE.WireframeGeometry(ico),lm)),dots=new THREE.InstancedMesh(ball(.055,10),new THREE.MeshBasicMaterial({color:'#ffe08a'}),V.length),core=G();net.add(dots);dots.frustumCulled=false;
 const gm=[new THREE.IcosahedronGeometry(.62,0),new THREE.OctahedronGeometry(.7,0),new THREE.OctahedronGeometry(.62,1),new THREE.DodecahedronGeometry(.6,0),new THREE.TorusKnotGeometry(.38,.13,90,14),new THREE.TetrahedronGeometry(.78,0)],cl=['#f4efdd','#d6a93f','#5cc4e0','#5cb247','#e0483f','#f4efdd'];
 const items=window.MODELS.map(m=>{const t=tile(m.n,`img/ai-${m.n.toLowerCase()}.webp`,'#e9c25a');t.tick=T=>{t.o.rotation.x=Math.sin(T*.9)*.06};return t});
 const w=Wheel({stage:'aiStage',items,rad:3.6,y:-.35,tilt:.2,face:true,ev:'model',lift:1.3});w.g.add(net,core);
 /* شعار المجلس مجسّمًا في قلب الكرة */
 fetch('img/mark.svg').then(q=>q.text()).then(s=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=628;c.height=780;c.getContext('2d').drawImage(im,0,0,628,780);const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;
  const face=new THREE.MeshBasicMaterial({map:tx,toneMapped:false}),side=mat('#0b7a45',{metalness:.35}),back=mat('#ffffff',{metalness:.02,emissive:'#ffffff',emissiveIntensity:.35}),g=G();
  for(const p of new SVGLoader().parse(s).paths)for(const sh of SVGLoader.createShapes(p)){const mk=(d,b)=>new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelThickness:6,bevelSize:b,bevelSegments:3,curveSegments:6}),a=mk(60,2),u=a.attributes.uv,o=a.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,(o.getX(i)-30)/628,(o.getY(i)-30)/780);g.add(new THREE.Mesh(a,[face,side]));const e=new THREE.Mesh(mk(34,20),back);e.position.z=13;g.add(e)}
  tx.flipY=false;g.children.forEach(m=>{m.position.x-=344;m.position.y-=420;m.position.z-=30});g.scale.set(.0027,-.0027,.0027);core.add(g)};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.replace('<svg ','<svg width="628" height="780" '))});
 net.position.y=core.position.y=1.7;net.position.z=core.position.z=-1.2;let k=0;addEventListener('model',()=>k=1);
 bind('aiStage',G(w.g),small?8.6:8.9,(t,dt,s)=>{w.update(t,dt,s);k*=Math.pow(.05,dt);net.rotation.set(t*.12,t*.2,0);core.rotation.set(Math.sin(t*.7)*.08,Math.sin(t*.8)*.55+k*3,0);core.scale.setScalar(1+k*.2+Math.sin(t*2)*.03);lm.opacity=.4+k*.6;V.forEach((v,i)=>{M.position.copy(v);M.rotation.set(0,0,0);M.scale.setScalar(.6+.9*Math.pow(.5+.5*Math.sin(t*2.2+i*1.7),4)+k);M.updateMatrix();dots.setMatrixAt(i,M.matrix)});dots.instanceMatrix.needsUpdate=true})}

/* ---------- 4. عجلة التطبيقات ---------- */
{const items=window.APPS.map(a=>tile(a.n,`img/app-${a.i}.webp`));
 const w=Wheel({stage:'appStage',items,rad:4.3,tilt:.16,face:true,ev:'app',lift:1.3,auto:3});bind('appStage',G(w.g),small?10.4:9.6,(t,dt,s)=>w.update(t,dt,s))}

/* ---------- 5. صندوق الاقتراع ---------- */
{const b=mesh(box(4.2,3,3,.18),mat('#ffffff',{metalness:.08,roughness:.2})),lid=mesh(box(4.5,.42,3.3,.14),lime,0,1.6),slit=mesh(box(1.9,.06,.3,.02),new THREE.MeshBasicMaterial({color:'#02110a'}),0,1.82),k=mesh(poly(tick,.16,.07),red,0,-.1,1.56);k.scale.setScalar(.72);
 const P=[...Array(7)].map(()=>{const m=G(mesh(box(1.35,1.7,.04,.015),white),(()=>{const q=mesh(poly(tick,.06,.03),red,0,.1,.06);q.scale.setScalar(.26);return q})());m.visible=false;m.userData.t=9;return m}),g=G(b,lid,slit,k,...P);let ix=0,sq=0,au=0;
 const drop=()=>{const p=P[ix++%P.length];p.userData={t:0,x:(Math.random()-.5)*4,r:(Math.random()-.5)*3};p.visible=true};addEventListener('drop',()=>{drop();sq=1;au=-9});
 bind('boxStage',G(g),8.4,(t,dt)=>{au+=dt;if(au>1.7&&!calm){au=0;drop()}sq*=Math.pow(.02,dt);g.rotation.set(.3,-.42+Math.sin(t*.4)*.16+(ptr.sx-.5)*.5,0);g.position.y=-1.2;g.scale.set(1+sq*.05,1-sq*.07,1+sq*.05);
  P.forEach(p=>{const u=p.userData;if(u.t>1.6){p.visible=false;return}u.t+=dt;const f=Math.min(1,u.t/.95),e=1-Math.pow(1-f,3);p.position.set(u.x*(1-e),6.2-3.35*e-Math.max(0,u.t-.95)*4.6,0);p.rotation.set((1-e)*1.4,(1-e)*u.r,(1-e)*u.r*.5);if(u.t>1.5)p.visible=false})})}

/* ---------- الحلقة ---------- */
const fit=()=>{vw=innerWidth;vh=innerHeight;R.setPixelRatio(dpr);R.setSize(vw,vh,false);cam.aspect=vw/vh;cam.updateProjectionMatrix();wpp=2*20*Math.tan(cam.fov*Math.PI/360)/vh;};
addEventListener('resize',fit);fit();
let last=performance.now(),t=0,acc=0,fr=0;
function frame(now){if(now-last<12){requestAnimationFrame(frame);return}const dt=Math.min(.05,(now-last)/1e3);acc+=now-last;last=now;t+=calm?0:dt;ptr.sx+=(ptr.x-ptr.sx)*.06;ptr.sy+=(ptr.y-ptr.sy)*.06;
 glow.position.set((ptr.sx-.5)*16,(.5-ptr.sy)*9,6);
 for(const s of stages){const r=s.el.getBoundingClientRect(),on=r.bottom>-60&&r.top<vh+60;s.g.visible=on;if(!on)continue;const k=Math.min(r.width,r.height*1.25)*wpp/s.size;s.g.scale.setScalar(k);s.g.position.set((r.left+r.width/2-vw/2)*wpp,-(r.top+r.height/2-vh/2)*wpp,0);s.g.updateMatrixWorld();s.up(t,dt,k)}
 {const any=stages.some(s=>s.g.visible);if(any||frame._w){R.clear();if(any)R.render(S,cam);frame._w=any}}
 // تخفيف تلقائي على الأجهزة الضعيفة
 if(++fr%50==0){const ms=acc/50;acc=0;if(fr>60&&ms>26&&dpr>.75){dpr=Math.max(.75,dpr*.8);fit()}document.documentElement.dataset.ms=ms.toFixed(1)}
 if(!document.hidden)requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){last=performance.now();requestAnimationFrame(frame)}});
R.compileAsync?.(S,cam)?.catch?.(()=>{});requestAnimationFrame(frame);document.documentElement.classList.add('gl');
// تمرير ناعم
if(!calm&&matchMedia('(hover:hover)').matches)import('https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.mjs').then(({default:L})=>{const l=new L({lerp:.11,anchors:false});const go=n=>{l.raf(n);requestAnimationFrame(go)};requestAnimationFrame(go);document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1),el=$(id);if(!el)return;e.preventDefault();l.resize();l.scrollTo(id=='top'?0:el.getBoundingClientRect().top+scrollY-72,{duration:1.25,easing:x=>1-Math.pow(1-x,4)});history.replaceState(null,'','#'+id)})}).catch(()=>{});
