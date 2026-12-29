{
// e is how far down the picture the ribbon ends and sw its width, both in widths of the medal.
// under: the ribbon goes behind the medal instead of through a slot in front of it. Medals and ribbons are drawings of the real ones.
const MEDALS=[
 {city:'New York',year:2022,img:'new-york-22',e:.165,sw:0.4},
 {city:'Chicago',year:2023,img:'chicago',back:'chicago-back',e:0.36,sw:0.46,under:1},
 {city:'Tokyo',year:2024,img:'tokyo',e:0.37,sw:0.41,under:1},
 {city:'New York',year:2024,img:'new-york-24',e:.165,sw:0.4},
 {city:'London',year:2025,img:'london',e:0.36,sw:0.42,under:1},
 {city:'Berlin',year:2025,img:'berlin',e:.265,sw:.38},
 {city:'Philadelphia',year:2026,img:'philadelphia',e:0.24,sw:0.42,under:1},
];
const rack=document.querySelector('#rack'),toss=document.querySelector('#medal'),back=document.querySelector('#back'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(c,p)=>{const e=document.createElement('div');e.className=c;p.append(e);return e};
const M=MEDALS.map(m=>{const e=document.createElement('div');e.className='med';for(const k of['e','sw'])e.style.setProperty('--'+k,m[k]);
 const strap=(c,n)=>{el('strap '+c,e).dataset.rib=n},d=document.createElement('div');d.className='disc';strap('b',m.back||m.img);strap('f',m.img);if(m.under)e.append(d);else e.insertBefore(d,e.lastChild);
 const i=new Image();i.alt='';i.draggable=false;d.append(i);
 rack.append(e);return{e,d,a:0,v:0,b:0,u:0,x:0,y:0,vx:0,vy:0,wait:0,k:1,px:0,py:0,L:0,row:0}});
// the pictures are fetched when the tossed medal is a couple of screens away
let got=false;const load=()=>{if(got)return;got=true;rack.querySelectorAll('.strap').forEach(e=>e.style.setProperty('--rib',`url("${new URL('img/ribbon-'+e.dataset.rib+'-2.webp',document.baseURI)}")`));M.forEach((m,i)=>m.d.firstChild.src=`img/medals/p4-${MEDALS[i].img}.webp`)};
new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){load();o.disconnect()}},{rootMargin:'200% 0px'}).observe(toss);
rack.setAttribute('aria-label','Marathon medals, hanging: '+MEDALS.map(m=>m.city+' '+m.year).join(', '));
let open=false,w=0,run=0,last=0,held=null,top0=0;
// the pegs are out of sight, above the top of the window; on a narrow screen every other medal hangs lower
let two=false;const DROP=[0,.035,-.02,.03,-.005,.04,-.015];
function place(){const W=document.documentElement.clientWidth,H=innerHeight;two=W<=820;
 const probe=el('',rack);probe.style.width='var(--w)';w=probe.offsetWidth;probe.remove();
 const gap=two?(W-w-10)/6:Math.min(w*1.15,(W-24-w)/6),x0=(W-gap*6)/2;
 M.forEach((m,i)=>{m.row=two?i%2:0;m.px=x0+gap*i;m.py=-H*.12;m.L=H*((two?(m.row?.7:.4):.53)+DROP[i])-m.py-w*.55;m.e.style.zIndex=m.row?0:1;m.e.style.setProperty('--L',m.L+'px')});draw()}
const draw=()=>{for(const m of M){m.e.style.transform=`translate(${(m.px+m.x).toFixed(2)}px,${(m.py+m.y).toFixed(2)}px) scale(${m.k.toFixed(4)}) rotate(${m.a.toFixed(5)}rad)`;m.d.style.transform=`rotate(${m.b.toFixed(5)}rad)`}};
const cx=m=>m.px+m.x-Math.sin(m.a)*(m.L+w*.55);
// each medal is a pendulum, its disc swings a little on its own, and neighbours knock into each other
function step(h){for(const m of M){if(m.wait>0){m.wait-=h;continue}
  let acc;if(m===held){const g=Math.max(-.7,Math.min(.7,Math.atan2(m.px-m.tx,Math.max(30,m.ty-m.py))));acc=(g-m.a)*300-m.v*26}else acc=-11*Math.sin(m.a)-m.v*2.3;
  m.v+=acc*h;m.a+=m.v*h;m.u+=(-110*m.b-13*m.u-acc*.3)*h;m.b=Math.max(-.6,Math.min(.6,m.b+m.u*h));
  m.vx+=(-m.x*75-m.vx*13)*h;m.x+=m.vx*h;m.vy+=(-m.y*75-m.vy*13)*h;m.y+=m.vy*h;m.k+=(1-m.k)*Math.min(1,h*6)}
 for(let n=two?2:1,i=n;i<M.length;i++){const p=M[i-n],q=M[i];if(p.wait>0||q.wait>0||Math.abs(p.y-q.y)>w*.5||Math.abs(p.x)+Math.abs(q.x)>w*.6)continue;const over=w*.96-(cx(q)-cx(p));if(over<=0)continue;
  const r=p.L+w*.55,fix=over/r/2;if(p!==held)p.a+=q===held?fix*2:fix;if(q!==held)q.a-=p===held?fix*2:fix;
  const rel=q.v-p.v;if(rel>0){const j=rel*.6;if(p===held)q.v-=j;else if(q===held)p.v+=j;else{q.v-=j;p.v+=j}p.u-=rel*.15;q.u+=rel*.15}}}
function tick(t){let d=Math.min(.05,(t-last)/1000||.016);last=t;for(;d>0;d-=.004)step(Math.min(d,.004));draw();
 run=open&&(held||M.some(m=>m.wait>0||Math.abs(m.a)+Math.abs(m.v)+Math.abs(m.b)+Math.abs(m.u)>.004||Math.abs(m.x)+Math.abs(m.y)>.3))?requestAnimationFrame(tick):0}
const wake=()=>{if(!run&&open&&!calm){last=performance.now();run=requestAnimationFrame(tick)}};
function set(o){if(o===open)return;open=o;
 if(o){top0=scrollY;load();place();
  M.forEach((m,i)=>Object.assign(m,{a:0,b:0,u:0,x:0,vx:0,vy:0,k:1,wait:calm?0:.06+Math.abs(i-3)*.07,y:calm?0:-(m.py+m.L+w*1.3),v:calm?0:(i%2?1:-1)*(.16+(i*31%7)*.03)}));draw()}
 else held=null;
 rack.classList.toggle('open',o);rack.inert=!o;toss.setAttribute('aria-expanded',o);document.body.classList.toggle('reading',o);dispatchEvent(new Event('scroll'));wake()}
toss.addEventListener('click',e=>{if(!open&&!document.body.classList.contains('reading')){e.stopPropagation();set(true);if(!e.detail)back.focus({preventScroll:true})}});
document.addEventListener('click',e=>{if(open&&!e.target.closest?.('.med')){const k=!e.detail;set(false);if(k)toss.focus({preventScroll:true})}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&open){set(false);toss.focus({preventScroll:true})}});
addEventListener('resize',()=>{if(open)place()});
addEventListener('scroll',()=>{if(open&&Math.abs(scrollY-top0)>innerHeight*.4)set(false)},{passive:true});
// a medal can be pulled and let go; a pointer that sweeps past sets it swinging
M.forEach(m=>{m.e.onpointerdown=e=>{if(e.button||calm)return;held=m;m.tx=e.clientX;m.ty=e.clientY;m.e.classList.add('held');m.e.setPointerCapture(e.pointerId);wake()};
 m.e.onpointermove=e=>{if(held===m){m.tx=e.clientX;m.ty=e.clientY;wake()}else if(!held&&e.pointerType==='mouse'&&!calm){m.v-=Math.max(-.12,Math.min(.12,e.movementX*.006));m.v=Math.max(-.55,Math.min(.55,m.v));wake()}};
 m.e.onpointerup=m.e.onpointercancel=()=>{if(held===m){held=null;m.e.classList.remove('held');wake()}}});
}
