// Hərəkət yalnız transform və opacity ilədir ki, telefonda da axıcı olsun. "Hərəkəti azalt" açıqdırsa, dayanır.
(()=>{const q=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches,base=document.currentScript.src.replace(/site\.js.*/,'');
const bar=q('.bar')[0],sky=q('.sky')[0],h=q('.h')[0],ph=q('.ph').map(el=>({el,p:1}));
q('.f>div:first-child>*,.all>h2,.g>div,.end').forEach(e=>{e.classList.add('rv');e.style.setProperty('--d',Math.min([...e.parentNode.children].indexOf(e),5)*.07+'s')});
const io=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});q('.rv').forEach(e=>io.observe(e));
let y=scrollY,run=0;const top=e=>{let t=0;for(;e;e=e.offsetParent)t+=e.offsetTop;return t},place=()=>ph.forEach(x=>{x.t=top(x.el);x.h=x.el.offsetHeight});
// Mövqe barmağın arxasınca yumşaq gəlir: hər kadrda fərqin bir hissəsi qət olunur.
function draw(){const d=scrollY-y;y+=Math.abs(d)<.3?d:d*.16;const v=innerHeight;if(y<v*1.2){sky.style.transform=`scale(${1+y/v*.16})`;h.style.transform=`translate3d(0,${-y*.35}px,0)`;h.style.opacity=Math.max(0,1-y/(v*.6))}
for(const x of ph){const p=Math.min(1,Math.max(0,(y+v-x.t)/(v*.35+x.h*.6)));const e=1-(1-p)**3;if(e!=x.p){x.p=e;x.el.style.setProperty('--p',e.toFixed(4))}}
if(scrollY!=y)requestAnimationFrame(draw);else run=0}
const go=()=>{bar.classList.toggle('s',scrollY>24);if(!still&&!run){run=1;requestAnimationFrame(draw)}};
addEventListener('scroll',go,{passive:true});addEventListener('resize',()=>{place();go()});addEventListener('load',()=>{place();go()});place();go();
})()
