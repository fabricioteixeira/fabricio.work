{
// Bottom of the pile first. H, D and T are height, depth and thickness (about 22 units to a centimetre); r, x and y are how each book lies in the closed pile, o its offset in the stack.
// Covers are those of the editions in Fab's list. The spines are drawn here from each cover's colours and lettering (f), not photographed.
const BOOKS=[
 {title:'1Q84',go:'10357575-1q84',by:'Haruki Murakami',cover:'1q84-2',f:'sans',H:540,D:350,T:92,bg:'#d8cdcc',fg:'#141212',fs:76,r:-3,x:24,y:14,o:-6},
 {title:'INFINITO VÃO',go:'111467841-infinito-v-o',by:'Casa da Arquitectura',who:'Fernando Serapião and Guilherme Wisnik',cover:'infinito-2',f:'sans',H:603,D:462,T:58,bg:'#8d8e90',fg:'#0b0b0b',fs:44,r:-1.5,x:6,y:0,o:4},
 {title:'CAPS LOCK',go:'57570873-caps-lock',by:'Ruben Pater',cover:'capslock-2',f:'tall',H:506,D:321,T:62,bg:'#0d0a09',fg:'#f2a91f',fs:50,r:2,x:-6,y:6,o:16},
 {title:'Asterios Polyp',go:'4070095-asterios-polyp',by:'David Mazzucchelli',cover:'asterios-2',f:'sans',H:596,D:454,T:50,bg:'#54298a',fg:'#ffffff',fs:32,r:-2.5,x:-12,y:-4,o:-14},
 {title:'a máquina de fazer espanhóis',go:'7776251-a-m-quina-de-fazer-espanh-is',by:'valter hugo mãe',cover:'maquina',H:517,D:321,T:42,bg:'#6a583b',fg:'#f3e8ca',fs:27,r:1,x:10,y:8,o:18},
 {title:'Ensaio sobre a cegueira',go:'54121.Ensaio_Sobre_a_Cegueira',by:'José Saramago',cover:'saramago-3',H:466,D:299,T:44,bg:'#d9ab08',fg:'#15130f',fs:29,r:-1,x:0,y:4,o:-12},
 {title:'In Praise of Shadows',go:'34473.In_Praise_of_Shadows',by:'Tanizaki',who:'Jun’ichirō Tanizaki',cover:'shadows',H:473,D:301,T:22,bg:'#0b0b0b',fg:'#f4f4f2',fs:16,r:1.5,x:4,y:0,o:22},
 {title:'No one belongs here more than you.',go:'113429.No_One_Belongs_Here_More_Than_You',by:'Miranda July',cover:'july-2',f:'light',H:473,D:311,T:38,bg:'#fcef2b',fg:'#111',fs:22,r:-1,x:4,y:6,o:-20},
 {title:'Design as Art',go:'6095883-design-as-art',by:'Bruno Munari',cover:'munari-2',f:'sans',H:436,D:264,T:34,bg:'#f4f4f2',fg:'#111',fs:20,r:6,x:76,y:46,o:10},
 {title:'What I talk about when I talk about running',go:'2195464.What_I_Talk_About_When_I_Talk_About_Running',by:'Murakami',who:'Haruki Murakami',cover:'running-2',f:'wide',H:431,D:286,T:36,bg:'#efdd80',fg:'#d2301c',fs:13.5,r:-1,x:0,y:0,o:-14},
 {title:'ANDO',go:'28089049',by:'TASCHEN',who:'Masao Furuyama',cover:'ando-2',f:'futura',H:572,D:463,T:32,bg:'#ece4d8',fg:'#161412',fs:24,r:2,x:0,y:0,o:-4},
];
const pile=document.querySelector('#pile'),shelf=document.querySelector('#shelf'),back=document.querySelector('#back'),stand=document.querySelector('#stand');
const face=(c,...kids)=>{const f=document.createElement('i');f.className=c;f.append(...kids);return f};
const words=(tag,t)=>{const e=document.createElement(tag);e.textContent=t;return e};
const els=BOOKS.map((b,i)=>{const e=document.createElement('a');e.href='https://www.goodreads.com/book/show/'+b.go;e.target='_blank';e.rel='noopener';e.draggable=false;e.setAttribute('aria-label',b.title+', '+(b.who||b.by)+', on Goodreads');e.className='book'+(b.f?' '+b.f:'');
 for(const k of['H','D','T','fs'])e.style.setProperty('--'+k,b[k]+'px');e.style.setProperty('--sm',Math.min(18,b.fs*.8)+'px');e.style.setProperty('--bg',b.bg);e.style.setProperty('--fg',b.fg);
 const cover=b.cover?face('cover'):face('cover',words('b',b.title),words('small',b.by));if(b.cover)cover.style.backgroundImage=`url(img/book-${b.cover}.jpg)`;
 e.append(face('under'),face('edge fore'),face('edge head'),face('edge foot'),face('spine',words('b',b.title),words('small',b.by)),cover);
 e.onpointerenter=v=>{if(v.pointerType==='mouse'&&open){e.classList.add('now');at(i,1)}};e.onpointerleave=()=>{if(open)at(i,0)};e.onfocus=()=>{if(open&&e.matches(':focus-visible')){e.classList.add('now');at(i,1)}};e.onblur=()=>{if(open)at(i,0)};
 shelf.append(e);return e});
let open=false,geo=null;
const GAP=15,TILT=80;
// where a book is: loose in the pile (fanned a little under the mouse), or lying in the stack with its spine to the reader
function at(i,out){const b=BOOKS[i],e=els[i];
 if(open){const {s,X,Y}=geo;let y=Y;for(let k=BOOKS.length-1;k>i;k--)y+=(BOOKS[k].T+GAP)*s;y+=b.T*s/2;
  e.style.transform=`translate3d(${X+b.o*s}px,${y}px,${-b.D*s/2+(out?90*s:0)}px) scale3d(${s},${s},${s}) rotateX(${out?70:TILT}deg) rotateZ(-90deg)`}
 else{const s=stand.clientHeight/596,f=out?1.8:1;let z=0;for(let k=0;k<i;k++)z+=BOOKS[k].T*s*.5;
  e.style.transform=`translate3d(${b.x*s*1.3*f}px,${b.y*s*f}px,${z}px) scale3d(${s},${s},${s*.5}) rotateX(0deg) rotateZ(${b.r*f}deg)`}}
const all=o=>els.forEach((e,i)=>at(i,o));
function measure(){const r=shelf.getBoundingClientRect(),n=BOOKS.length,sum=BOOKS.reduce((a,b)=>a+b.T+GAP,-GAP);
 const s=Math.min(1.1,innerWidth*.86/640,(innerHeight-170)/(sum+70)),cx=document.documentElement.clientWidth/2-r.left,cy=innerHeight/2-r.top;
 geo={s,X:cx,Y:cy-sum*s/2+20*s};shelf.style.perspectiveOrigin=`${cx}px ${cy-innerHeight*.2}px`}
function set(o){if(o===open)return;open=o;els.forEach((e,i)=>{e.classList.remove('now');e.style.setProperty('--d',(o?BOOKS.length-1-i:i)*.045+'s')});
 if(o)measure();else shelf.style.perspectiveOrigin='0 0';
 all(0);pile.classList.toggle('open',o);document.body.classList.toggle('reading',o);shelf.inert=!o;stand.setAttribute('aria-expanded',o);dispatchEvent(new Event('scroll'));}
stand.addEventListener('click',e=>{if(!open){e.stopPropagation();set(true);if(!e.detail)back.focus({preventScroll:true})}});
document.addEventListener('click',e=>{if(open&&!shelf.contains(e.target)){const k=!e.detail;set(false);if(k)stand.focus({preventScroll:true})}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&open){set(false);stand.focus({preventScroll:true})}});
const fan=o=>{if(!open)els.forEach((e,i)=>{e.classList.add('now');at(i,o)})};
stand.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&fan(1));stand.addEventListener('pointerleave',()=>fan(0));
addEventListener('resize',()=>{if(open)measure();all(0)});
// once the stack has scrolled out of sight, the books are back in their pile
new IntersectionObserver(es=>{if(!es[0].isIntersecting)set(false)},{rootMargin:'60% 0px'}).observe(stand);
// a long title and its author share the spine: the lettering shrinks until both fit
const fit=()=>els.forEach((e,i)=>{const s=e.querySelector('.spine'),[t,a]=s.children,room=BOOKS[i].H-76;let k=1;for(;k>.6&&t.offsetHeight+a.offsetHeight>room;){k-=.04;e.style.setProperty('--fs',BOOKS[i].fs*k+'px')}});
document.fonts.ready.then(fit);
all(0);
}
