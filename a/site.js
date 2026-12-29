const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],D=document.documentElement;D.classList.add('js');
$('.burger').onclick=e=>{const o=D.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
$$('.mm a').forEach(a=>a.onclick=()=>{D.classList.remove('open');$('.burger').setAttribute('aria-expanded',false)});
document.addEventListener('click',e=>$$('.nav details[open]').forEach(d=>d.contains(e.target)||(d.open=false)));
const io=new IntersectionObserver(a=>a.forEach(x=>x.isIntersecting&&(x.target.classList.add('in'),io.unobserve(x.target))),{rootMargin:'0px 0px -8% 0px'});$$('.rv').forEach(x=>io.observe(x));
// профессия
const G={монтажник:'монтажников',сборщик:'сборщиков',замерщик:'замерщиков',кладовщик:'кладовщиков'},sel=$('#job');
const pick=j=>{if(sel)sel.value=j};
$$('.chips button').forEach(b=>b.onclick=()=>{$$('.chips button').forEach(x=>x.setAttribute('aria-pressed',x===b));const j=b.dataset.j,r=$('.role');r.classList.add('out');setTimeout(()=>{r.textContent=G[j];r.classList.remove('out')},220);pick(j)});
const v=$('.hv video');if(v&&!matchMedia('(prefers-reduced-motion:reduce)').matches){v.play().catch(()=>{});new IntersectionObserver(a=>a[0].isIntersecting?v.play().catch(()=>{}):v.pause()).observe(v)}
// калькулятор
const n=$('#n'),h=$('#h'),days=$('.days');let calc='';
const pl=(x,a,b,c)=>x%10==1&&x%100!=11?a:x%10>1&&x%10<5&&(x%100<10||x%100>20)?b:c;
if(n){days.innerHTML='<i></i>'.repeat(90);const T=[...days.children];const go=()=>{const N=+n.value,H=+h.value,s=N*H,d=Math.round(s/8);[n,h].forEach(x=>x.style.setProperty('--p',(x.value-x.min)/(x.max-x.min)*100+'%'));$('#no').textContent=N;$('#ho').textContent=H;
$('.res').innerHTML=`${s} ${pl(s,'час','часа','часов')} в год.<br><b>${d} ${pl(d,'рабочий день','рабочих дня','рабочих дней')}</b> Вашего мастера`;T.forEach((t,i)=>{t.style.transitionDelay=i%15*12+'ms';t.classList.toggle('on',i<d)});calc=`Новичков в год: ${N}, часов мастера на одного: ${H}, всего ${s}.`};
n.oninput=h.oninput=go;go();T.forEach(t=>t.classList.remove('on'));new IntersectionObserver((a,o)=>a[0].isIntersecting&&(go(),o.disconnect()),{threshold:.3}).observe(days)}
// урок
$$('button.vid').forEach(b=>b.onclick=()=>{const d=document.createElement('div');d.className='vid';d.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.v}?autoplay=1&rel=0" title="Пример урока" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;b.replaceWith(d)});
$$('.qz button').forEach(b=>b.onclick=()=>{const q=b.closest('.qz');if(b.dataset.ok!==undefined){$$('button',q).forEach(x=>x.classList.remove('no'));b.classList.add('ok');$$('.chk>div',q)[0].classList.add('on');$('.say',q).textContent='Верно. Теперь новичок делает это на объекте, а наставник смотрит.'}else{b.classList.add('no');$('.say',q).textContent='Нет. Новичок возвращается к уроку и смотрит ещё раз.'}});
$$('.chk .nas').forEach(x=>{x.onclick=()=>x.setAttribute('aria-checked',x.classList.toggle('on'));x.onkeydown=e=>{if(e.key==' '||e.key=='Enter'){e.preventDefault();x.click()}}});
// шаги
const li=$$('.st li'),im=$$('.pic img');if(li.length){const f=()=>{const m=innerHeight*.5;let k=0;li.forEach((l,i)=>{if(l.getBoundingClientRect().top<m)k=i});li.forEach((l,i)=>l.classList.toggle('on',i==k));im.forEach((l,i)=>l.classList.toggle('on',i==k))};addEventListener('scroll',f,{passive:true});f()}
// сравнение на телефоне
$$('.seg button').forEach(b=>b.onclick=()=>{$$('.seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.cmp [data-c]').forEach(c=>c.classList.toggle('show',c.dataset.c===b.dataset.c))});
// нижняя полоса
const bar=$('.bar'),z=$('#zayavka');if(bar){const f=()=>bar.classList.toggle('on',scrollY>innerHeight*.7&&!(z&&z.getBoundingClientRect().top<innerHeight*.8));addEventListener('scroll',f,{passive:true});f()}
// форма: в прототипе ничего не отправляет
const F=$('#form');if(F)F.onsubmit=e=>{e.preventDefault();let ok=true;['name','contact'].forEach(k=>{const i=F.elements[k],g=i.value.trim().length>1;i.closest('.f').classList.toggle('bad',!g);i.setAttribute('aria-invalid',!g);if(!g&&ok){i.focus();ok=false}});const c=F.elements.ok;c.closest('.f').classList.toggle('bad',!c.checked);if(!c.checked)ok=false;if(!ok)return;
$('.msg').textContent='Это прототип: форма заполнена верно, заявка никуда не отправлена. '+calc};
