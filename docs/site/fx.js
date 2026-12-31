// Sürüşdürəndə işləyən səhnələr: xəritə, radar, cərimə, şəhərlər, musiqi. Yalnız ekranda görünən səhnə çəkilir.
{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=x=>(x=cl(x),x*x*(3-2*x)),out=x=>1-(1-cl(x))**3,mix=(a,b,k)=>a+(b-a)*k,back=x=>{x=cl(x);return 1+2.4*(x-1)**3+1.4*(x-1)**2};
const topOf=e=>e.getBoundingClientRect().top+scrollY;
let vw=0,vh=0,box={};const T=window.FX;
if(still)document.documentElement.classList.add('still');
const smm=x=>(x=cl(x),x*x*x*(x*(6*x-15)+10)),cap=(l,k,p,at)=>l.forEach((e,i)=>{const o=k[i];e.style.opacity=o;e.style.visibility=o>.01?'':'hidden';e.style.transform=`translateY(calc(${e.dataset.c||'0%'} + ${(p<at[i]?1:-1)*(1-o)*46}px))`;e.style.filter=o>.99?'none':`blur(${(1-o)*14}px)`});
const place=()=>{vw=innerWidth;vh=$('#m1 .stick').offsetHeight||innerHeight;for(const id of['m1','r1','f1','c','mu'])box[id]={t:topOf($('#'+id)),h:$('#'+id).offsetHeight}};
const seen=(id,y,m=80)=>box[id].t<y+vh+m&&box[id].t+box[id].h>y-m,
// Səhnə: v – görünmə (əvvəlki səhnə sönəndə bu yanır), p – öz gedişi, i və o – giriş və çıxış.
act=(id,y)=>{const b=box[id],a=.6*vh,s=y-b.t,e=b.h-vh,i=cl(s/a),o=cl((s-e+a)/a);return{i,o,v:still?1:sm(i*1.15)*(1-sm(o*1.15)),p:cl((s-a*.7)/(e-a*1.45))}};

/* ---- 1. Xəritə: world.js (three.js) çəkir, burada yalnız sürət, kamera və telefon çərçivəsi ---- */
const cv=$('#map'),dev=$('.dev'),bez=$('.bez'),mbg=$('.mbg'),osm=$('#m1 .osm'),hero=$('.hero'),hcs=$$('.hc'),skyb=$('.sky.b'),shade=$('.shade'),turns=T.turns,arc=$('#arc'),num=$('#num'),tm=$('#tm'),tn=$('#tn'),ta=$('#ta'),dial=$('.dial'),turn=$('.turn'),lim=$('.lim'),hot=$('.hot'),caps=$$('#m1 .caps>div'),ARC=2*Math.PI*70*.75;
let world,asked,pos=318,push=0,mt=0,sd=.016,lastTurn,fade=1;
const ask=()=>{if(asked)return;asked=1;const e=document.createElement('script');e.src=T.base+'world.js';e.onload=()=>makeWorld(cv,window.MAPDATA,T.base+'m/').then(w=>{world=w;w.draw(pos,0,0,{x:0,y:0,w:vw,h:vh},0);cv.classList.add('on');window.worldOk=1}).catch(()=>cv.classList.add('on'));document.body.append(e)};
if(!window.HOLD)addEventListener('load',()=>setTimeout(ask,900));
function m1(dt,y,dy){ask();const{p,i:si,o:so}=act('m1',y),small=vw<821,vin=sm(si*1.1),vo=sm(so*1.25),V=still?1:vin*(1-vo);if(V<.004){cv.style.opacity=0;caps.forEach(e=>e.style.visibility='hidden');bez.style.opacity=shade.style.opacity=mbg.style.opacity=osm.style.opacity=0;[dial,turn,lim].forEach(e=>e.style.visibility='hidden');if(si<=0)return}
// Addım hamarlanır: kadr gecikəndə də maşın sıçramır.
sd=mix(sd,dt,.14);mt+=sd;push=mix(push,cl(dy*3.2,0,34),1-Math.exp(-sd*3));const v0=world?world.speed(pos):50;pos+=(mix(13,34,cl((v0-23)/31))+push)*sd;const END=world?world.END:1600;if(pos>END)pos=70;fade=Math.min(sm((pos-70)/10),sm((END-pos)/12));
const q=smm((p-.17)/.2),u=small?Math.min((vw-64)/328,(vh-292)/690):Math.min(1.06,(vh-150)/690);dev.style.setProperty('--u',u+'px');
const W=328*u,H=690*u,X=small?(vw-W)/2:vw/2+Math.min(300,vw*.2)-W/2,Yy=small?vh-H-42:(vh-H)/2+26,r={x:X*q,y:Yy*q,w:mix(vw,W,q),h:mix(vh,H,q)},R=48*u*Math.min(1,q*2);
cv.style.clipPath=q<.001?'none':`inset(${r.y}px ${vw-r.x-r.w}px ${vh-r.y-r.h}px ${r.x}px round ${R}px)`;Object.assign(dev.style,{left:r.x+'px',top:r.y+'px',width:r.w+'px',height:r.h+'px',visibility:q>.5?'':'hidden'});bez.style.opacity=sm((q-.55)/.4)*(1-vo);shade.style.opacity=(1-q)*V;mbg.style.opacity=q*(1-vo);osm.style.opacity=V;
if(world){world.draw(pos,mt,smm((p-.13)/.27),r,dt,(1-q)*Math.sin(mt*.23)*.10);cv.style.opacity=fade*V}else cv.style.opacity=V;
const over=sm((p-.74)/.08)*sm(.5+.95*Math.sin(mt*1.1)),v=Math.round(mix(v0+Math.sin(pos/19)*1.2,71,over)),bad=v>60;num.textContent=v;arc.style.stroke=bad?'#ff3347':'#ffb14a';hot.style.opacity=cl((v-57)/9)*(1-vo);arc.style.strokeDasharray=`${ARC*v/120} 999`;
const t=turns.find(t=>t.s>pos-6)||turns.at(-1),m=Math.max(0,Math.round((t.s-pos)/10)*10);tm.textContent=m>0?m+T.m:T.now;if(t!=lastTurn){lastTurn=t;tn.textContent=t.n;ta.style.transform=t.d=='l'?'scaleX(-1)':t.d=='s'?'rotate(-90deg)':'none'}
const ui=(e,k,x,yy,s)=>{const a=back(cl((p-k)/.07)),o=cl(a*1.5)*(1-vo);e.style.opacity=o;e.style.visibility=o>.01?'':'hidden';e.style.transform=`translate(${x}px,${yy}px) scale(${(.6+.4*a)*s})`},b=smm((p-.44)/.1)*(1-smm((p-.66)/.08)),c=smm((p-.72)/.1);
ui(dial,.35,-c*(small?0:84),c*8,1+c*(small?.12:.3));ui(turn,.375,-b*(small?0:150),-b*(small?6:14),1+b*(small?.05:.26));if(c>0)turn.style.opacity=(1-c)*(1-vo);ui(lim,.4,-c*(small?0:84),-c*(small?8:22),1+c*(small?.05:.2));
cap(caps,[sm((si-.45)/.5)*(1-sm((p-.13)/.07)),sm((p-.38)/.06)*(1-sm((p-.64)/.05)),sm((p-.71)/.06)*(1-vo)],p,[0,.44,.77])}
if(!still)caps.forEach(e=>e.dataset.c=matchMedia('(max-width:820px)').matches?'0%':'-50%');

/* ---- 2. Radar: maşın gedir, radar yaxınlaşır, sürət düşür ---- */
const rc=$('.road'),lns=$$('.road .ln'),c1=$('.car'),c2=$('.car2'),bm=$('.beam'),gp=$('.gap'),po=$('.post'),sp=$('.spd'),isl=$('.isl'),ib=$('.isl b'),is=$('.isl span'),PER=9.5;let rt=0,run=0;
function r1(dt){rt+=dt;const s=rt%PER/PER,w=rc.clientWidth,v=78-20*sm((s-.24)/.26)+20*sm((s-.9)/.1);run+=dt*v*6.2;lns.forEach(e=>e.style.transform=`translate3d(${-run*(+e.dataset.k)%(+e.dataset.w)}px,0,0)`);
const x0=gp.offsetLeft,far=w+60,pw=po.offsetWidth,k=cl(s/.8),x=mix(far,-pw-60,.45*k+.55*sm(k)*k),d=x+pw/2-x0,m=Math.max(0,Math.round(d/(far-x0)*50)*10),near=out(1-Math.abs(d-40)/170);
po.style.transform=`translate3d(${x}px,0,0) scale(${1+.1*near})`;const g1=cl((d-30)/60)*sm(s/.06);gp.style.width=cl(d,0,w-x0)+'px';gp.style.opacity=g1;c1.style.transform=`translate3d(${Math.sin(rt*.7)*5}px,${Math.sin(rt*1.3)*2}px,0) rotate(${Math.sin(rt*.7)*.5}deg)`;
const n=Math.round(v),bad=n>60;sp.textContent=n+T.kmh;sp.style.background=bad?'#e3232c':'#1d9e63';const o=(rt*.21+.35)%1;c2.style.transform=`translate3d(${mix(w+80,-320,o)}px,0,0) scaleX(-1)`;bm.style.opacity=.8+.1*Math.sin(rt*3);
const on=back((s-.05)/.09)*(1-sm((s-.84)/.06));isl.style.opacity=cl(on*1.6);isl.style.transform=`translateX(-50%) translateY(${(1-on)*-40}px) scale(${mix(.55,1,on)},${mix(.7,1,on)})`;ib.textContent=m>0?T.radar+m+T.rm:T.pass;is.textContent=bad?T.slow:T.ok}

/* ---- 3. Cərimə axtarışı özü yazılır, ətrafda nişanlar üzür ---- */
const qs=$('#qs'),rb=$('.res'),rn=$('.res b'),rs2=$('.res span'),re=$('.res em'),ch=$$('.chips button'),sg=$$('.sg').map(e=>({e,k:+e.dataset.k,r:+e.dataset.r}));let ft=0,fi=0;
function f1(dt,y){ft+=dt;const Q=T.fines[fi],q=Q[0],n=cl(Math.floor((ft-.35)/.085),0,q.length);qs.textContent=q.slice(0,n);const a=ft-.35-q.length*.085-.15,p=back(a/.5)*(1-sm((ft-5.4)/.35));rb.style.opacity=cl(p*1.4);rb.style.transform=`translate3d(0,${(1-p)*46}px,0) scale(${mix(.94,1,p)})`;re.textContent=Math.round(Q[2]*out((a-.1)/.9))+' ₼';if(rn.textContent!=Q[1]){rn.textContent=Q[1];rs2.textContent=Q[3]}
ch.forEach((b,i)=>b.setAttribute('aria-pressed',i==fi));if(ft>5.8){ft=0;fi=(fi+1)%T.fines.length}
const c=(y+vh/2-box.f1.t-box.f1.h/2)/vh;sg.forEach(s=>s.e.style.transform=`translate3d(0,${c*s.k*-300+Math.sin(ft+s.r)*5}px,0) rotate(${c*s.r+s.r*.2}deg)`)}
ch.forEach((b,i)=>b.onclick=()=>{fi=i;ft=0});

/* ---- 4. Şəhərlər: saat irəli gedir, maşın bir şəhərdən o birinə keçir ---- */
const csec=$('#c .stick'),aiS=$('.ai'),veil=$('#c .veil'),ims=$$('#c .ims .im'),bls=$$('#c .bls .im'),blw=$('#c .bls'),cars=$('.cars'),ci=$$('.cars img'),cn=$('#c h3 span'),dg=$$('.clk i'),strip=$('.dock .pick>div'),cb=$$('.dock .pick button'),day=$('.day'),knob=$('.day b'),dl=$$('.dl span'),TM=['morning','day','sunset','night'],ST=T.stops,air=$('#air'),ax=air.getContext('2d');let ct=0,mid=[];
dg.forEach(e=>e.textContent='01234567890'.split('').join('\n'));const drops=[...Array(130)].map((_,i)=>({x:(i*.6180339)%1,y:(i*.7548776)%1,z:.4+(i*.5698402)%1*.6}));
const load=i=>{for(const k of[i-1,i,i+1,i+2])if(ims[k]&&!ims[k].dataset.k){ims[k].dataset.k=1;const n=ST[k][0]+'_'+TM[ST[k][2]]+'.webp';ims[k].style.backgroundImage=`url(${T.base+n})`;bls[k].style.backgroundImage=`url(${T.base}b/${n})`;const o=new Image;o.src=T.base+n;o.decode?.().catch(()=>0)}};
function c4(y,dt){ct+=dt;const{p,i:si,o:so,v:V}=act('c',y),x=p*(ST.length-1),i=Math.min(ST.length-2,x|0),f=x-i,k=cl((f-.6)/.4),n=k<.5?i:i+1,A=ST[i],B=ST[i+1];load(i);const zi=1.03+.1*f+Math.pow(k,2.2)*1.1,zn=1.03+(1-sm(k))*-.03+(1-k)*.0;
for(let j=0;j<ST.length;j++){const on=j==n;ims[j].style.display=on?'block':'none';if(on)ims[j].style.transform=`scale(${j==i?zi:zn})`;const nb=k>0&&(j==i||j==i+1);bls[j].style.display=nb?'block':'none';if(nb){bls[j].style.zIndex=j==i?2:1;bls[j].style.opacity=j==i?1-sm((k-.32)/.36):1;bls[j].style.transform=`scale(${j==i?Math.min(zi,1.9):zn+.02})`}}
csec.style.setProperty('--v',still?1:V);csec.style.setProperty('--n',still?1:sm((si-.4)/.6)*(1-sm(so*2)));if(aiS)aiS.style.opacity=1-sm(si*1.3);if(V<.004&&!still){csec.style.visibility='hidden';return}csec.style.visibility='';blw.style.opacity=Math.max(sm(k/.3)*(1-sm((k-.66)/.34)),1-sm((si-.35)/.65),sm(so*1.6))*(still?0:1);if(!k){bls[i].style.display='block';bls[i].style.opacity=1;bls[i].style.transform=`scale(${zi})`}
const h=mix(A[1],B[1],f<.12?0:f>.96?1:sm((f-.12)/.84)),M=h*60+.001,rl=(v,n)=>{const w=Math.floor(v),r=v-w;return[w%n,sm((r-.5)/.5)]};
// Rəqəm yalnız dəyişəndə fırlanır, dayananda düz durur.
const[o1,c1_]=rl(M,10),t1=Math.floor(M/10)%6,c2_=o1==9?c1_:0,h0=Math.floor(M/60)%24,c3_=t1==5?c2_:0,h1=h0%10,c4_=h1==9||h0==23?c3_:0;
[[h0/10|0,c4_],[h1,c3_],[t1,c2_,6],[o1,c1_]].forEach(([d,q,w],i)=>dg[i].style.transform=`translate3d(0,${-(w&&d==5?(q<.5?5+q:q-1):d+q)*1.16}em,0)`);
const e=Math.abs(1-2*k),tx=cb[n].textContent;if(cn.textContent!=tx)cn.textContent=tx;cn.style.opacity=k>0&&k<1?sm(e*1.3-.2):1;cn.style.filter=k>0&&k<1?`blur(${(1-e)*18}px)`:'none';cn.style.transform=`scale(${k<.5?1+k*.5:1-(1-k)*.3})`;
const pi=A[2],pj=B[2],w=sm((k-.3)/.4);veil.style.opacity=V*mix([.62,.5,.8,1][pi],[.62,.5,.8,1][pj],w);ci.forEach((o,q)=>o.style.opacity=pi==pj?q==pi?1:0:q==pi?(w<.5?1:2-2*w):q==pj?Math.min(1,2*w):0);const go=Math.sin(Math.PI*k);cars.style.transform=`translate3d(${Math.sin(ct*.8)*4}px,${Math.sin(ct*9)*.9*(1+go*2)-go*18}px,0) rotate(${Math.sin(ct*.8)*.25}deg) scale(${1-go*.1})`;
knob.style.transform=`translate3d(${cl((h-6)/18)*day.offsetWidth}px,0,0)`;day.classList.toggle('n',h>20.6);const pt=h<11?0:h<17.5?1:h<20.6?2:3;dl.forEach((o,q)=>o.classList.toggle('v',q==pt));cb.forEach((o,q)=>o.setAttribute('aria-pressed',q==n));
if(!mid.length)mid=cb.map(b=>b.offsetLeft-strip.offsetLeft+b.offsetWidth/2);const m0=cb[0].offsetWidth?mid:mid;strip.style.transform=`translate3d(${-mix(m0[i],m0[i+1],sm(k))+strip.parentNode.clientWidth/2-(m0.z||0)}px,0,0)`;
// Yağış, günəş tozu, keçiddə sürət xətləri
const aw=air.clientWidth,ah=air.clientHeight;if(air.width!=aw||air.height!=ah){air.width=aw;air.height=ah}ax.clearRect(0,0,aw,ah);const rain=i==0?1-sm(k*1.6):0,dust=(pt==2?1:0)*(1-go);
if(rain>.01){ax.strokeStyle=`rgba(235,240,255,${.5*rain})`;ax.lineWidth=1.3;ax.beginPath();for(const d of drops){const Y=(d.y+ct*d.z*1.5)%1.1*ah,X=((d.x-ct*.05*d.z+Y/ah*-.05)%1+1)%1*aw;ax.moveTo(X,Y);ax.lineTo(X-3*d.z,Y+24*d.z)}ax.stroke()}
if(dust>.01){for(const d of drops.slice(0,46)){const X=(d.x+ct*.012*d.z)%1*aw,Y=((d.y-ct*.018*d.z)%1+1)%1*ah,r=(1+d.z*2.4);ax.fillStyle=`rgba(255,226,170,${dust*.55*(.5+.5*Math.sin(ct*1.4+d.x*40))})`;ax.beginPath();ax.arc(X,Y,r,0,7);ax.fill()}}
if(go>.02){ax.lineCap='round';for(const d of drops){const a=d.x*6.283,z=(d.y+ct*.9*d.z+k*1.4)%1,r0=mix(.10,1,z*z)*Math.hypot(aw,ah)*.62,L=r0*.16;ax.strokeStyle=`rgba(255,236,214,${go*.5*z})`;ax.lineWidth=.6+z*2.4;ax.beginPath();ax.moveTo(aw/2+Math.cos(a)*r0,ah*.6+Math.sin(a)*r0);ax.lineTo(aw/2+Math.cos(a)*(r0+L),ah*.6+Math.sin(a)*(r0+L));ax.stroke()}}}
const to=y=>window.lenis?lenis.scrollTo(y,{duration:1.4}):scrollTo({top:y,behavior:'smooth'});cb.forEach((b,n)=>b.onclick=()=>to(box.c.t+vh*.42+(box.c.h-vh*1.87)*Math.min(1,(n+.12)/(ST.length-1))));

/* ---- 5. Musiqi: üz qabıqları, dalğa, sözlər, siyahı ---- */
const COL=[['#ff5a8a','#7a2ab4','#ffb14a'],['#1fb0d8','#0f5fba','#4fe0c0'],['#ff8a6a','#9a3aa4','#ffc98a'],['#ff3d8a','#5a4bff','#ff8a3a'],['#ff4f9a','#6a1ab4','#ffb55a'],['#ff7a45','#d92b6a','#ffcf5c'],['#1fa87a','#0a6a8a','#b8e06a']],cvs=$$('.cv'),flow=$('.flow'),ply=$('.ply'),lyr=$('.lyr'),lst=$('.lst'),bars=$$('.bars i'),lines=$$('.lyr p').map(p=>({p,w:$$('s',p)})),rows=$$('.rw'),ur=$('#ur'),au=$$('.aura i'),mc=$$('#mu .caps>div'),wv=$('#wave'),wx=wv.getContext('2d'),sn=$('#sn'),lk=$('.lk'),t0=$('#t0');let mtt=0,song=-1,lt=0,ut=0;
const msec=$('#mu .stick');function mus(dt,y){mtt+=dt;const{p,i:si,o:so,v:V}=act('mu',y),small=vw<821,b=sm((p-.29)/.08)*(1-sm((p-.6)/.06)),c=sm((p-.66)/.08),bc=smm((p-.27)/.12);
msec.style.setProperty('--v',still?1:V);const U=still?1:sm((si-.45)/.55)*(1-sm(so*1.8));if(V<.004&&!still){msec.style.visibility='hidden';return}msec.style.visibility='';
const g=mtt/3.4+p*3,fl=Math.floor(g)+smm((g%1-.55)/.45),cur=((Math.round(fl)%7)+7)%7;if(cur!=song){song=cur;sn.textContent=T.songs[cur];au.forEach((e,i)=>e.style.backgroundColor=COL[cur][i])}lk.classList.toggle('v',g%1>.1&&g%1<.72);
const S=cvs[0].offsetWidth;cvs.forEach((e,i)=>{let d=((i-fl+3.5)%7+7)%7-3.5;const a=Math.abs(d),s=Math.sign(d),n=cl(a),op=cl(3.1-a);e.style.transform=`translate3d(${s*(n*S*.74+Math.max(0,a-1)*S*.42)}px,${Math.sin(mtt*1.3+i)*3}px,${-n*150-Math.max(0,a-1)*90}px) rotateY(${-s*n*52}deg)`;e.style.zIndex=10-Math.round(a*2);e.style.opacity=op});
const en=out((si-.2)/.8);flow.style.transform=small?`translate3d(0,${-bc*70}px,0) scale(${1-bc*.35})`:`translate3d(${-bc*vw*.235}px,${bc*vh*.02}px,0) scale(${mix(.9,1,en)*(1-bc*.12)})`;flow.style.opacity=(small?1-sm(bc*1.6):1)*U;ply.style.transform=small?`translate3d(0,${bc*60}px,0) scale(${1-bc*.1})`:`translate3d(${-bc*vw*.235}px,${(1-en)*60}px,0)`;ply.style.opacity=(small?1-sm(bc*1.6):1)*U;flow.style.visibility=ply.style.visibility=small&&bc>.7?'hidden':'';
const pr=(mtt/40+.2)%1;bars.forEach((e,i)=>{const n=i/bars.length,h=.16+.84*Math.abs(Math.sin(i*1.7)*Math.sin(i*.61+1)*.6+Math.sin(mtt*5.2+i*.9)*.22+Math.sin(mtt*3.1+i*.37)*.22);e.style.transform=`scaleY(${Math.min(1,h)})`;e.classList.toggle('v',n<pr)});const se=Math.floor(pr*222);t0.textContent=(se/60|0)+':'+String(se%60).padStart(2,'0');
const pan=(e,k,dir)=>{e.style.opacity=k*U;e.style.visibility=k*U>.01?'':'hidden';e.style.transform=`translate3d(${small?0:(1-k)*90*dir}px,${small?(1-k)*60:0}px,0) scale(${mix(.92,1,k)})`};pan(lyr,b,p<.45?1:-1);pan(lst,c,1);
if(b>.4){lt+=dt;let a=lt/.42;const all=lines.reduce((s,l)=>s+l.w.length+1,0);if(a>all+3){lt=0;a=0}let n=0,act=0;for(const l of lines){for(const w of l.w)w.classList.toggle('v',a>n++);if(a>n-l.w.length-.6)act=l;n++}lines.forEach(l=>l.p.classList.toggle('v',l==act))}
if(c>.3)ut+=dt;else if(c<.02)ut=0;const n=cl(Math.floor(ut/.045),0,T.url.length);ur.textContent=T.url.slice(0,n);rows.forEach((e,i)=>{const k=back((ut-T.url.length*.045-.25-i*.16)/.6);e.style.opacity=cl(k*1.3);e.style.transform=`translate3d(0,${(1-k)*50}px,0) scale(${mix(.9,1,k)})`});
au.forEach((e,i)=>e.style.transform=`translate3d(${Math.sin(mtt*.4+i*2)*7}%,${Math.cos(mtt*.33+i)*7}%,0) scale(${1+.08*Math.sin(mtt*2.1+i)})`);
const w=wv.clientWidth,h=wv.clientHeight;if(wv.width!=w||wv.height!=h){wv.width=w;wv.height=h}wx.clearRect(0,0,w,h);for(let j=0;j<4;j++){wx.beginPath();for(let x=0;x<=w+12;x+=12){const n=x/w,e=Math.sin(n*Math.PI),Y=h*(.52+j*.07)+Math.sin(n*(5+j*1.6)+mtt*(1.1+j*.25))*h*.13*e+Math.sin(n*17+mtt*3+j)*h*.028*e*(1+Math.sin(mtt*4));x?wx.lineTo(x,Y):wx.moveTo(x,Y)}wx.strokeStyle=`rgba(255,255,255,${.34-j*.07})`;wx.lineWidth=2.4-j*.4;wx.stroke()}
cap(mc,[sm((si-.5)/.5)*(1-sm((p-.26)/.05)),sm((p-.33)/.05)*(1-sm((p-.58)/.05)),sm((p-.65)/.05)*(1-sm(so*1.8))],p,[0,.42,.7])}

/* ---- Səs köməkçisi, plitələr, başlıq sözləri ---- */
const vq=$('#vq');let vt=0,vi=0;const orb=dt=>{vt+=dt;const q=T.ask[vi],n=Math.floor((vt-.3)/.045);vq.textContent=q.slice(0,cl(n,0,q.length));vq.style.opacity=1-sm((vt-3.4)/.3);if(vt>3.8){vt=0;vi=(vi+1)%T.ask.length}};
$$('.g div').forEach(e=>{e.onpointermove=v=>{const r=e.getBoundingClientRect();e.style.setProperty('--mx',v.clientX-r.left+'px');e.style.setProperty('--my',v.clientY-r.top+'px');e.style.setProperty('--o',1)};e.onpointerleave=()=>e.style.setProperty('--o',0)});
const wo=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');wo.unobserve(x.target)}}),{rootMargin:'0px 0px -12% 0px'});$$('.x h2,.f h2,.all h2,.end h2').forEach(h=>{h.innerHTML=h.textContent.split(' ').map((w,i)=>`<span style="--w:${(i*.07).toFixed(2)}s">${w}</span>`).join(' ');h.classList.remove('rv');h.classList.add('bw');wo.observe(h)});

const gl=$$('.glow i'),aiB=$('.ai .ph');let last=0,Y=scrollY;
if(!still&&!window.HOLD&&window.Lenis&&matchMedia('(pointer:fine)').matches){document.documentElement.style.scrollBehavior='auto';window.lenis=new Lenis({lerp:.105});addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]'),t=a&&$(a.getAttribute('href'));if(t){e.preventDefault();lenis.scrollTo(t,{offset:t.id=='f'?box.m1.t-scrollY+vh*.7-t.getBoundingClientRect().top:t.id=='c'?vh*.7:-70})}})}
const frame=(t,force)=>{const dt=cl((t-last)/1000,0,.05);last=t;const d=scrollY-Y,Y0=Y;Y+=force||Math.abs(d)<.3?d:d*(1-Math.exp(-dt*(window.lenis?26:11)));const y=Y;
if(!still){const si=cl((y-box.m1.t)/(.6*vh));skyb.style.opacity=sm(si*1.6);hcs.forEach(e=>e.style.opacity=1-sm(si*2.2));hero.style.visibility=si>=.98?'hidden':''}if(seen('m1',y,0))m1(dt,y,Y-Y0);if(seen('r1',y))r1(dt);if(seen('f1',y,200))f1(dt,y);if(seen('c',y,vh*2))c4(y,dt);if(seen('mu',y))mus(dt,y);if(aiB){const r=aiB.getBoundingClientRect();if(r.top<vh&&r.bottom>0)orb(dt)}gl.forEach((e,i)=>e.style.transform=`translate3d(${Math.sin(t/5200+i*2)*40}px,${y*[.12,-.08,.1,-.06][i%4]+Math.cos(t/6100+i)*30}px,0)`);$('.bar').classList.toggle('s',scrollY>24)};
const herot=()=>hero.style.top=Math.min(0,vh-hero.offsetHeight)+'px';place();herot();addEventListener('resize',()=>{mid=[];place();herot()});addEventListener('load',place);document.fonts?.ready.then(place);window.fxFrame=frame;window.fxPlace=place;window.fxPos=s=>pos=s;
if(still){frame(16,1);addEventListener('scroll',()=>frame(performance.now(),1),{passive:true})}else if(!window.HOLD){const loop=t=>{window.lenis?.raf(t);frame(t);requestAnimationFrame(loop)};requestAnimationFrame(loop)}}
