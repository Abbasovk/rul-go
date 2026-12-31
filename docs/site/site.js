// Hərəkət yalnız transform və opacity ilədir ki, telefonda da axıcı olsun. "Hərəkəti azalt" açıqdırsa, dayanır.
(()=>{const q=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches,base=document.currentScript.src.replace(/site\.js.*/,'');
const bar=q('.bar')[0],sky=q('.sky')[0],h=q('.h')[0],ph=q('.ph').map(el=>({el,p:1}));
q('.f>div:first-child>*,.city>h2,.city>p,.scr,.pick,.all>h2,.g>div,.end').forEach(e=>{e.classList.add('rv');e.style.setProperty('--d',Math.min([...e.parentNode.children].indexOf(e),5)*.07+'s')});
const io=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});q('.rv').forEach(e=>io.observe(e));
let y=scrollY,run=0;const top=e=>{let t=0;for(;e;e=e.offsetParent)t+=e.offsetTop;return t},place=()=>ph.forEach(x=>{x.t=top(x.el);x.h=x.el.offsetHeight});
// Mövqe barmağın arxasınca yumşaq gəlir: hər kadrda fərqin bir hissəsi qət olunur.
function draw(){const d=scrollY-y;y+=Math.abs(d)<.3?d:d*.16;const v=innerHeight;if(y<v*1.2){sky.style.transform=`translate3d(0,${y*.32}px,0) scale(${1+y/v*.08})`;h.style.transform=`translate3d(0,${y*.18}px,0)`;h.style.opacity=Math.max(0,1-y/(v*.8))}
for(const x of ph){const p=Math.min(1,Math.max(0,(y+v-x.t)/(v*.35+x.h*.6)));const e=1-(1-p)**3;if(e!=x.p){x.p=e;x.el.style.setProperty('--p',e.toFixed(4))}}
if(scrollY!=y)requestAnimationFrame(draw);else run=0}
const go=()=>{bar.classList.toggle('s',scrollY>24);if(!still&&!run){run=1;requestAnimationFrame(draw)}};
addEventListener('scroll',go,{passive:true});addEventListener('resize',()=>{place();go()});addEventListener('load',()=>{place();go()});place();go();
let c='baku',t='sunset';const s=q('.scr')[0],lay=q('.scr i'),name=s.querySelector('h3');let on=0;
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;c=b.dataset.c||c;t=b.dataset.t||t;const k=c+'_'+t,i=new Image;
q('[data-c]').forEach(b=>{const o=b.dataset.c==c;b.setAttribute('aria-pressed',o);if(o)name.textContent=b.textContent});q('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t==t));
i.onload=()=>{if(k!=c+'_'+t)return;const n=1-on;lay[n].style.backgroundImage=`url(${i.src})`;lay[n].classList.add('v');lay[on].classList.remove('v');on=n};i.src=base+k+'.webp'})})()
