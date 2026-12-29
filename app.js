{
const $=i=>document.getElementById(i),WA='https://wa.me/213670290848?text=',OFF='https://dzds.dz/ar-dz';
const wa=t=>WA+encodeURIComponent(t);
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};

/* ---- المرحلة الحالية: الموقع يغيّر رسالته وحده حسب التاريخ (توقيت الجزائر) ---- */
const T={reg:Date.parse('2027-01-04T23:59:59+01:00'),v1:Date.parse('2027-01-23T00:00:00+01:00'),v1e:Date.parse('2027-01-24T00:00:00+01:00'),v2:Date.parse('2027-02-06T00:00:00+01:00'),v2e:Date.parse('2027-02-07T00:00:00+01:00')};
const phase=n=>n<=T.reg?'reg':n<T.v1?'wait':n<T.v1e?'vote':n<T.v2?'wil':n<T.v2e?'wday':'end';
const days=n=>n==1?'يوم واحد':n==2?'يومان':n<=10?n+' أيام':n+' يومًا';
const span=ms=>{const m=Math.max(0,Math.floor(ms/6e4)),d=Math.floor(m/1440),h=Math.floor(m%1440/60);return d?days(d):h?h+' سا '+m%60+' د':m%60+' دقيقة'};
let ph='';
const tick=()=>{const n=Date.now(),p=phase(n);
 const S={reg:['23 جانفي','يوم التصويت الحضوري في بلديتك، السبت','افحص: هل تقدر تصوّت؟','سجّل'],wait:[span(T.v1-n),'باقي على التصويت الحضوري، السبت 23 جانفي','تأكّد من تصويتك','استعد'],vote:['اليوم','يوم التصويت في البلديات، احضر بنفسك','تأكّد من تصويتك','صوّت'],wil:[span(T.v2-n),'باقي على ندوة شباب الولاية، السبت 6 فيفري','ابعث أولوياتك لأحمد','أولوياتك'],wday:['اليوم','ندوة شباب ولاية تيارت','ابعث أولوياتك لأحمد','أولوياتك'],end:['شكرًا','لكل من شارك وصوّت','ابعث أولوياتك لأحمد','أولوياتك']}[p];
 $('left').textContent=S[0];$('leftTxt').textContent=S[1];$('dockTxt').textContent=p=='end'?S[0]+' '+S[1]:(p=='reg'?span(T.reg-n):S[0])+(p=='reg'?' على غلق التسجيل':p=='wait'?' على التصويت':'');
 if(p!=ph){ph=p;$('heroCta').textContent=S[2];const to=/reg|wait|vote/.test(p)?'#check':'#plan';for(const i of['topCta','dockCta','heroCta'])$(i).href=to;$('topCta').textContent=$('dockCta').textContent=S[3];drawLine()}};

/* ---- المواعيد ---- */
const DT=[['22 ديسمبر','فتح التسجيل','على المنصة الرقمية، لمدة 15 يومًا.','2026-12-22'],['4 جانفي','آخر أجل للتسجيل','الاثنين على 23:59. من لم يسجّل لا يصوّت.','2027-01-04','20270104T190000/20270104T200000','آخر أجل للتسجيل في انتخابات المجلس الأعلى للشباب'],['23 جانفي','ندوة شباب البلدية','السبت، التصويت حضوري في بلديتك.','2027-01-23','20270123/20270124','التصويت الحضوري: ندوة شباب البلدية'],['6 فيفري','ندوة شباب الولاية','السبت، انتخاب ممثلي ولاية تيارت.','2027-02-06','20270206/20270207','ندوة شباب ولاية تيارت']];
function drawLine(){const n=Date.now(),end=d=>Date.parse(d+'T23:59:59+01:00'),k=DT.findIndex((x,i)=>i&&end(x[3])>=n);
 $('line').innerHTML=DT.map((x,i)=>`<li class="${k<0||i<k?'past':i==k?'next':''}"><b>${x[0]}</b><h3>${x[1]}</h3><p>${x[2]}</p>${x[4]&&end(x[3])>=n?`<a target="_blank" rel="noopener" href="https://calendar.google.com/calendar/render?action=TEMPLATE&ctz=Africa/Algiers&dates=${x[4]}&text=${encodeURIComponent(x[5])}&details=${encodeURIComponent(OFF)}">ذكّرني في التقويم</a>`:''}</li>`).join('')}

const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---- المؤقت الحي ليوم التصويت ---- */
const vts=document.querySelectorAll('[data-vt]'),vcs=document.querySelectorAll('[data-vc]');vcs.forEach(o=>o.innerHTML=['يوم','ساعة','دقيقة','ثانية'].map(x=>`<li><b></b>${x}</li>`).join(''));
const vote=()=>{const n=Date.now(),[to,tx]=n<=T.reg?[T.reg,'باقي على نهاية التسجيل، الاثنين 4 جانفي على 23:59']:n<T.v1?[T.v1,'باقي على يوم التصويت، السبت 23 جانفي']:n<T.v1e?[0,'اليوم يوم التصويت، احضر بنفسك']:n<T.v2?[T.v2,'باقي على ندوة شباب الولاية، السبت 6 فيفري']:[0,'شكرًا لكل من شارك وصوّت'];vts.forEach(p=>p.textContent=tx);vcs.forEach(o=>{o.hidden=!to;if(!to)return;const s=Math.max(0,Math.floor((to-n)/1e3)),v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];[...o.children].forEach((c,i)=>{const b=c.firstChild,x=String(v[i]).padStart(2,'0');if(b.textContent!==x){b.textContent=x;if(!calm)b.animate([{transform:'translateY(-55%) rotateX(80deg)',opacity:0},{transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.2,.9,.3,1)'})}})})};vote();setInterval(vote,1000);
/* ---- عدّاد الزيارات: رقم حقيقي فقط ---- */
{const vs=document.querySelectorAll('[data-visits]'),put=(b,s)=>vs.forEach(v=>{v.hidden=false;v.children[0].textContent=s;v.children[1].innerHTML=[...String(b).padStart(6,'0')].map(d=>`<i>${d}</i>`).join('')});if(/^(localhost|127\.)/.test(location.hostname))put(0,'عدد الزيارات');else if(window.VISITS_URL){let seen=0;try{seen=sessionStorage.seen;sessionStorage.seen=1}catch{}fetch(seen?window.VISITS_URL.replace('/hit/','/get/'):window.VISITS_URL).then(r=>r.ok?r.json():Promise.reject()).then(d=>{const n=+d.value;if(!Number.isFinite(n))return;const t0=performance.now(),go=t=>{const q=calm?1:Math.min(1,(t-t0)/1400),e=1-Math.pow(1-q,4);put(Math.round(n*e),'عدد الزيارات');if(q<1)requestAnimationFrame(go)};requestAnimationFrame(go)}).catch(()=>{})}}
if(window.STORE_URL){$('storeGo').hidden=false;$('storeGo').href=window.STORE_URL}

/* ---- الموقع العادي: محطات مختصرة، وأبواب الدخول إلى الرحلة ---- */
$('mini').innerHTML=window.MOMENTS.map((m,i)=>`<li><a href="rihla.html#${i+1}" data-trip><img src="img/${m.i}.webp" alt="${m.a}" loading="lazy"><span><b>${m.y}</b>${m.t}</span></a></li>`).join('');
{const d=$('doors');document.addEventListener('click',async e=>{const a=e.target.closest('a[data-trip]');if(!a||calm||e.ctrlKey||e.metaKey)return;e.preventDefault();d.style.visibility='visible';await Promise.all([...d.children].map((c,i)=>c.animate([{transform:`translateX(${i?-102:102}%)`},{transform:'none'}],{duration:620,easing:'cubic-bezier(.76,0,.2,1)',fill:'forwards'}).finished));location.href=a.href});addEventListener('pageshow',e=>{if(e.persisted){d.style.visibility='';[...d.children].forEach(c=>c.getAnimations().forEach(x=>x.cancel()))}})}
/* الفيديو يتوقف وحده عند مغادرة قسمه */
new IntersectionObserver(([e])=>{if(!e.isIntersecting)$('vid').pause()},{threshold:.15}).observe($('vid'));
/* ظهور الأقسام: لكل لوحة حركة مختلفة */
if(!calm){const FX=[[{opacity:0,transform:'perspective(1100px) translateY(90px) rotateX(-24deg)'},{opacity:1,transform:'none'}],[{opacity:0,transform:'perspective(1100px) translateX(130px) rotateY(-28deg)'},{opacity:1,transform:'none'}],[{clipPath:'polygon(50% 50%,50% 50%,50% 50%,50% 50%)',opacity:.2},{clipPath:'polygon(-20% -20%,120% -20%,120% 120%,-20% 120%)',opacity:1}],[{opacity:0,transform:'perspective(1100px) translateX(-130px) rotateY(28deg)'},{opacity:1,transform:'none'}],[{opacity:0,transform:'scale(.72) rotate(-4deg)'},{opacity:1,transform:'none'}]];
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,g=[...el.parentNode.children].indexOf(el),n=el.matches('.stage')?0:el.dataset.fx%FX.length;el.animate(el.matches('.stage')?[{opacity:0},{opacity:1}]:FX[n],{duration:900,delay:el.matches('li')?g*85:0,easing:'cubic-bezier(.16,.9,.2,1)',fill:'backwards'})}),{threshold:.12});
 document.querySelectorAll('.head,.side,.tool,.stage,.cv li,.mini li,.tcard,.path,.msg,.appbar,.screen,.cine>div,.fq,.con li,.end>div').forEach((e,i)=>{e.dataset.fx=e.matches('li')?4:i;io.observe(e)});
 const bgs=[...document.querySelectorAll('.bg')],px=()=>bgs.forEach(b=>{const r=b.parentNode.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)b.style.transform=`translate3d(0,${(r.top*-.16).toFixed(1)}px,0) scale(1.12)`});addEventListener('scroll',px,{passive:true});px()}

/* ---- فحص الأهلية ---- */
const MN=['جانفي','فيفري','مارس','أفريل','ماي','جوان','جويلية','أوت','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
let st=0,dob={};const q=$('q'),bar=document.querySelector('.bar i');
const two=(a,b)=>`<div class="opts"><button type="button" data-a="1">${a}</button><button type="button" data-a="0">${b}</button></div>`;
const backB='<button class="back" type="button" data-back>رجوع</button>';
const age=()=>2027-dob.y-(dob.m>2||(dob.m==2&&dob.d>6)?1:0);
const opt=(a,s)=>a.map(([v,t])=>`<option value="${v}"${v==s?' selected':''}>${t}</option>`).join('');
function show(focus){bar.style.width=[8,27,46,65,84][Math.min(st,4)]+'%';
 if(st==0){const r=(a,b)=>Array.from({length:Math.abs(b-a)+1},(_,i)=>a<b?a+i:a-i).map(x=>[x,x]);
  q.innerHTML=`<h3>وقتاش زدت؟</h3><p>السن المطلوب بين 18 و35 سنة يوم 6 فيفري 2027.</p><div class="dob"><div><label for="dd">اليوم</label><select id="dd">${opt([['','–'],...r(1,31)],dob.d)}</select></div><div><label for="dm">الشهر</label><select id="dm">${opt([['','–'],...MN.map((m,i)=>[i+1,m])],dob.m)}</select></div><div><label for="dy">السنة</label><select id="dy">${opt([['','–'],...r(2012,1970)],dob.y)}</select></div></div><p class="err" id="err" role="alert"></p><button class="btn dark big" type="button" id="go">التالي</button>`;
  $('go').onclick=()=>{const d=+$('dd').value,m=+$('dm').value,y=+$('dy').value,c=new Date(y,m-1,d);if(!d||!m||!y||c.getDate()!=d){$('err').textContent='اختر تاريخ ميلاد صحيحًا.';return}dob={d,m,y};const a=age();a<18||a>35?end(a<18?'young':'old'):(st=1,show(1))}}
 if(st==1)q.innerHTML='<h3>جنسيتك جزائرية، وتتمتع بحقوقك المدنية؟</h3>'+two('نعم','لا')+backB;
 if(st==2)q.innerHTML='<h3>عندك مسؤولية انتخابية في هيئات حزب سياسي؟</h3><p>الانخراط شيء، والمسؤولية المنتخبة داخل الحزب شيء آخر. السؤال عن الثانية.</p>'+two('لا','نعم')+backB;
 if(st==3)q.innerHTML='<h3>عندك مستوى تعليمي تقدر تثبتو؟</h3><p>أي مستوى مقبول: ابتدائي، متوسط، ثانوي أو جامعي.</p>'+two('نعم','لا')+backB;
 if(st==4)q.innerHTML='<h3>سجّلت في المنصة الرسمية؟</h3>'+two('نعم، سجّلت','مازال')+backB;
 if(focus){const h=q.querySelector('h3');h.tabIndex=-1;h.focus({preventScroll:true})}}
const off=t=>`<a class="btn dark big" target="_blank" rel="noopener" href="${OFF}">${t}</a>`,help=(t,m)=>`<a class="btn line big" target="_blank" rel="noopener" href="${wa(m)}">${t}</a>`,again='<button class="back" type="button" data-again>أعد الفحص</button>';
function end(k){bar.style.width='100%';const last=st;
 const R={young:['مازال ما وصلتش 18 سنة','ما تقدرش تصوّت هذه المرة، بصح صوتك يهمّ أحمد: رتّب أولوياتك وابعثها له، وخبّر خوك ولا أختك الكبيرة.','<a class="btn dark big" href="#plan">ابعث أولوياتك</a>'],
 old:['تجاوزت السن المحدد','التصويت لمن سنّه بين 18 و35. تقدر تعاون: شارك الموقع مع شاب من عائلتك.','<a class="btn dark big" href="#card">اصنع بطاقة وشاركها</a>'],
 no:['حسب إجاباتك، ما تقدرش تصوّت','هذا فحص تقريبي، والمنصة الرسمية هي التي تفصل. تأكّد منها إذا كان عندك شك.',off('المنصة الرسمية')],
 done:['كلش مليح، راك جاهز','بقى تحضر بنفسك يوم السبت 23 جانفي 2027 ومعاك بطاقة التعريف. قبلها، خبّر أصحابك.','<a class="btn dark big" href="#card">اصنع بطاقة «أنا سجّلت»</a><a class="btn line big" href="#dates">ذكّرني بالموعد</a>'],
 late:['التسجيل انغلق','آخر أجل كان 4 جانفي 2027. تقدر مازال تبعث أولوياتك لأحمد.','<a class="btn dark big" href="#plan">ابعث أولوياتك</a>'],
 todo:['تقدر تصوّت. بقى التسجيل فقط','وجّد بطاقة التعريف، وابدأ:','']}[k];
 q.innerHTML=`<h3 tabindex="-1">${R[0]}</h3><p>${R[1]}</p>`+(k=='todo'?`<ol class="steps"><li>ادخل للبوابة الرسمية dzds.dz واضغط «إنشاء حساب».</li><li>عمّر معلوماتك كما هي في البطاقة، واحفظ اسم المستخدم وكلمة المرور.</li><li>أكّد هاتفك بالرمز الذي يصلك في رسالة، ثم سجّل الدخول.</li><li>ابحث عن «المجلس»، واضغط «طلب عبر الإنترنت».</li><li>اختر ولايتك وبلديتك ومستواك الدراسي، واضغط «تأكيد التسجيل».</li><li>احتفظ بوصل التسجيل.</li></ol><div class="row">${off('ابدأ التسجيل')}${help('حصلت؟ أحمد يعاونك','السلام عليكم أحمد، حبيت نسجّل في انتخابات المجلس الأعلى للشباب وحصلت في هذه الخطوة: ')}</div>`:`<div class="row">${R[2]}</div>`)+again;
 st=last;q.querySelector('h3').focus({preventScroll:true})}
q.onclick=e=>{const b=e.target.closest('button');if(!b)return;if('back'in b.dataset){st--;show(1)}else if('again'in b.dataset){st=0;show(1)}else if(b.dataset.a){const y=b.dataset.a=='1';if(st==4)end(y?'done':ph=='reg'?'todo':'late');else if(y){st++;show(1)}else end('no')}};
show();

/* ---- الفيديو ---- */
const CH=[[0,'البداية'],[10,'التعريف بأحمد'],[25,'الدراسة والرتبة'],[40,'العمل الجمعوي'],[45,'المجسّمات والتصميم'],[55,'التطبيقات'],[80,'كيفاش تشارك'],[119,'يوم التصويت'],[131,'المساعدة في التسجيل']];
const v=$('vid'),mm=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
$('chapters').innerHTML=CH.map(([t,n])=>`<li><button type="button" data-t="${t}"><span>${mm(t)}</span>${n}</button></li>`).join('');
const cb=[...$('chapters').querySelectorAll('button')];
$('chapters').onclick=e=>{const b=e.target.closest('button');if(!b)return;const go=()=>{v.currentTime=+b.dataset.t;v.play().catch(()=>{})};if(v.readyState)go();else{v.addEventListener('loadedmetadata',go,{once:true});v.preload='auto';v.load()}
 if(innerWidth<821)v.scrollIntoView({block:'center'})};
v.ontimeupdate=()=>{const i=CH.findLastIndex(c=>v.currentTime>=c[0]);cb.forEach((b,j)=>b.classList.toggle('now',i==j))};

/* ---- الخريطة والأولويات ---- */
const AX=window.AXES,fire=(n,d)=>dispatchEvent(new CustomEvent(n,{detail:d})),li=a=>a.map(x=>`<li>${x}</li>`).join('');
let cur=0,sv=store.get('plan2')||{},pick=Array.isArray(sv.pick)?sv.pick.filter(i=>AX[i]).slice(0,3):[];$('commune').value=sv.commune||'';$('idea').value=sv.idea||'';
const swap=(el,fn)=>{fn();if(!calm)el.animate([{opacity:.2,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'})};
const addB=()=>{const k=pick.indexOf(cur);$('axAdd').textContent=k<0?'أضفها إلى أولوياتي':'أولويتك رقم '+(k+1)+'، احذفها';$('axAdd').classList.toggle('sel',k>=0)};
const axis=i=>{cur=i;swap($('axis'),()=>{const a=AX[i];$('axN').textContent=`${i+1} من ${AX.length}`;$('axT').textContent=a.t;$('axD').textContent=a.d;$('axP').innerHTML=li(a.p);$('axMore').hidden=!a.link;if(a.link)$('axMore').href='#'+a.link;addB()})};
const plan=note=>{addB();$('picked').innerHTML=pick.length?pick.map((i,k)=>`<li><button type="button" data-i="${i}"><b>${k+1}</b>${AX[i].t}</button></li>`).join(''):'<li class="no">اختر من الخريطة ما يهمّك، حتى 3 محاور.</li>';
 const c=$('commune').value.trim(),d=$('idea').value.trim();
 $('send').href=wa('السلام عليكم أحمد'+(c?'، أنا من '+c:'')+'.'+(pick.length?'\nأولوياتي:\n'+pick.map((i,k)=>`${k+1}. ${AX[i].t}`).join('\n'):'')+(d?'\n\n'+d:''));
 $('sendNote').textContent=note||'تراجع الرسالة في واتساب قبل إرسالها.';store.set('plan2',{pick,commune:$('commune').value,idea:$('idea').value})};
$('axAdd').onclick=()=>{const k=pick.indexOf(cur);let n='';if(k>=0)pick.splice(k,1);else if(pick.length<3){pick.push(cur);burst($('axAdd'))}else n='اخترت 3 محاور. احذف واحدًا لتبدّله.';plan(n)};
$('picked').onclick=e=>{const b=e.target.closest('button');if(b)to('axis',+b.dataset.i,axis)};
const gl=()=>document.documentElement.classList.contains('gl');
const to=(ev,i,fb)=>gl()?fire(ev+':to',i):fb(i);
document.querySelectorAll('.nav3').forEach(b=>b.onclick=()=>gl()?fire('axis:go',+b.dataset.go):axis((cur+ +b.dataset.go+AX.length)%AX.length));
addEventListener('axis',e=>axis(e.detail));axis(0);$('commune').oninput=$('idea').oninput=()=>plan();plan();

/* ---- الرسكلة ---- */
const waste=i=>swap($('flow'),()=>{const w=window.WASTE[i];$('wN').textContent=w.n;$('wA').textContent=w.a;$('wB').textContent=w.b;$('wJ').textContent=w.j});addEventListener('waste',e=>waste(e.detail));waste(0);
const model=i=>swap($('mod'),()=>{const m=window.MODELS[i];$('mN').innerHTML=`<bdi>${m.n}</bdi><small>${m.c}</small>`;$('mA').textContent=m.a;$('mS').textContent=m.s;$('mJ').textContent=m.j});addEventListener('model',e=>model(e.detail));model(0);
$('aiGo').href=wa('السلام عليكم أحمد، يهمّني التكوين في مهارات الذكاء الاصطناعي. مستواي: ');
$('recGo').href=wa('السلام عليكم أحمد، عندي فكرة لمشروع رسكلة النفايات: ');
const appN=i=>swap($('appNow'),()=>{const a=window.APPS[i];$('appNow').innerHTML=`<b>${a.n}</b>${a.d}`});addEventListener('app',e=>appN(e.detail));appN(0);
$('dropB').onclick=()=>{fire('drop');burst($('dropB'))};

/* ---- تفاعلات عامة ---- */
function burst(el){if(calm)return;const r=el.getBoundingClientRect();for(let i=0;i<18;i++){const s=document.createElement('i');s.className='spark';s.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px`;document.body.append(s);const a=i/18*6.283,d=70+Math.random()*90;s.animate([{transform:'rotate(45deg) scale(1)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) rotate(260deg) scale(0)`,opacity:0}],{duration:700+Math.random()*400,easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish=()=>s.remove()}}
document.addEventListener('pointermove',e=>{const c=e.target.closest?.('.btn,.holo');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--x1',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px');
 if(calm||e.pointerType=='touch')return;const a=(e.clientX-r.left)/r.width-.5,b=(e.clientY-r.top)/r.height-.5;
 if(c.matches('.btn'))c.style.translate=`${a*10}px ${b*8}px`;else if(c.matches('.holo'))c.style.transform=`rotateY(${a*26}deg) rotateX(${-b*22}deg)`},{passive:true});
document.addEventListener('pointerout',e=>{const c=e.target.closest?.('.btn,.holo');if(c&&!c.contains(e.relatedTarget)){c.style.translate='';c.style.transform=''}});


/* ---- بطاقة المشاركة ---- */
const cv=document.createElement('canvas');cv.width=1080;cv.height=1350;const x=cv.getContext('2d');let kind='reg',face=null,blob=null,url='';
const fit=(t,max,size)=>{do x.font=`800 ${size}px Alexandria, Tahoma`;while(x.measureText(t).width>max&&(size-=4)>40)};
const txt=(t,X,Y,c,max,s)=>{x.fillStyle=c;fit(t,max,s);x.fillText(t,X,Y)};
function draw(){const n=$('cname').value.trim();x.direction='rtl';x.textAlign='center';x.textBaseline='alphabetic';
 const gr=x.createLinearGradient(0,0,1080,1350);gr.addColorStop(0,'#a6f573');gr.addColorStop(1,'#6fd13a');x.fillStyle=gr;x.fillRect(0,0,1080,1350);x.fillStyle='#14753b';x.beginPath();x.moveTo(0,1010);x.lineTo(1080,850);x.lineTo(1080,1350);x.lineTo(0,1350);x.fill();
 if(kind=='reg'){x.fillStyle='#fff';x.strokeStyle='#06301b';x.lineWidth=26;x.beginPath();x.roundRect(320,455,440,420,44);x.fill();x.stroke();x.strokeStyle='#c62f2d';x.lineWidth=78;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(400,665);x.lineTo(515,785);x.quadraticCurveTo(620,570,840,425);x.stroke();
  txt(n||'اسمك هنا',540,190,'#06301b',960,150);txt('سجّلت، وصوتي يوصل',540,330,'#06301b',960,104);txt('وأنت؟ سجّل قبل 4 جانفي',540,1090,'#fff',960,104);txt('التصويت السبت 23 جانفي 2027',540,1200,'#d6ffb5',900,66)}
 else{if(face)x.drawImage(face,235,390,610,610*face.height/face.width);x.fillStyle='#14753b';x.beginPath();x.moveTo(0,1040);x.lineTo(1080,960);x.lineTo(1080,1350);x.lineTo(0,1350);x.fill();
  txt((n||'اسمك هنا')+' يدعم',540,150,'#06301b',980,104);txt('جيلالي أحمد',540,305,'#06301b',980,176);txt('صوت صادق لشباب تيارت',540,1140,'#fff',960,100);txt('المجلس الأعلى للشباب، 23 جانفي 2027',540,1240,'#d6ffb5',960,60)}
 x.strokeStyle='#ffffff';x.lineWidth=8;x.beginPath();x.roundRect(30,30,1020,1290,34);x.stroke();
 cv.toBlob(b=>{blob=b;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b);$('out').src=url;$('dl').href=url},'image/jpeg',.92)}
$('cname').oninput=draw;
document.querySelector('.seg').onclick=e=>{const b=e.target.closest('button');if(!b)return;kind=b.dataset.k;for(const o of b.parentNode.children)o.setAttribute('aria-pressed',o==b);draw()};
$('share').onclick=async()=>{const f=new File([blob],'sawti-youssal.jpg',{type:'image/jpeg'});try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f],text:'سجّل قبل 4 جانفي: '+OFF});return}throw 0}catch(e){if(e?.name=='AbortError')return;$('cardNote').textContent='المشاركة المباشرة غير متاحة في هذا المتصفح. احفظ الصورة ثم انشرها.'}};
draw();document.fonts?.load('800 100px Alexandria','جيلالي').then(draw).catch(()=>{});
fetch('img/ahmed.webp').then(r=>r.blob()).then(createImageBitmap).then(b=>{face=b;draw()}).catch(()=>{});

tick();setInterval(tick,2e4);
new IntersectionObserver(([e])=>document.querySelector('.dock').classList.toggle('show',!e.isIntersecting)).observe($('heroCta'));
}
