/* ===== EDIT ME ===== */
const CONFIG={herName:"Tigididay",year:2026,month:11,day:12,hour:0,minute:0};
/* ==================== */
const PAGES=[["index.html","🏠"],["jukebox.html","🎵"],["maze.html","🧩"],["bouquet.html","🥕"],["quiz.html","❓"],["ring.html","💍"],["letter.html","💌"],["gallery.html","🖼️"]];
const target=()=>new Date(CONFIG.year,CONFIG.month-1,CONFIG.day,CONFIG.hour,CONFIG.minute);
// testing: open index.html?test=1 to unlock early, ?test=0 to lock again
const q=new URLSearchParams(location.search);if(q.has('test'))localStorage.setItem('bdayTest',q.get('test'));
const unlocked=()=>localStorage.getItem('bdayTest')==='1'||Date.now()>=target();
const page=document.body.dataset.page;
if(page!=='index'&&!unlocked())location.replace('index.html');
function go(u){document.body.classList.add('leave');setTimeout(()=>location.href=u,450)}
document.addEventListener('click',e=>{const a=e.target.closest('a[data-go]');if(a){e.preventDefault();go(a.getAttribute('href'))}});
if(page!=='index'){const n=document.createElement('nav');n.innerHTML=PAGES.map(p=>`<a data-go href="${p[0]}" class="${p[0].startsWith(page)?'on':''}">${p[1]}</a>`).join('');document.body.append(n)}
for(let i=0;i<14;i++){const s=document.createElement('span');s.className='leaf';s.textContent=['🍃','🐾','🌿','🐱','☘️','🐾'][i%6];s.style.left=Math.random()*100+'vw';s.style.animationDuration=9+Math.random()*10+'s';s.style.animationDelay=-Math.random()*15+'s';document.body.append(s)}
function sfx(src,loop){const a=new Audio(src);a.loop=!!loop;a.play().catch(()=>{});return a}
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),2200)}
function confetti(n=60){for(let i=0;i<n;i++){const s=document.createElement('span');s.textContent=['🎉','💚','✨','🐱','🐾'][i%5];s.style.cssText=`position:fixed;left:${Math.random()*100}vw;top:-20px;font-size:${16+Math.random()*16}px;z-index:300;pointer-events:none;transition:transform ${2+Math.random()*2}s ease-in,opacity 3s`;document.body.append(s);requestAnimationFrame(()=>{s.style.transform=`translateY(110vh) rotate(${Math.random()*720}deg)`;s.style.opacity=0});setTimeout(()=>s.remove(),4500)}}
function img(el,src,emoji){el.onerror=()=>{el.replaceWith(Object.assign(document.createElement('div'),{className:'ph '+el.className,textContent:emoji,style:'min-height:'+(el.height||120)+'px;border-radius:16px'}))};el.src=src}

// 🐱 a little cat that strolls along the bottom of every page (tap it!)
(function(){const c=document.createElement('div');c.className='walker';c.innerHTML='<span>🐱</span>';document.body.append(c);const sp=c.firstChild;
const say=['meow~ 😺','purr purr 💚','Happy birthday, hooman! 🐾','feed me cake 🍰','you are my favorite human 😻'];
c.onclick=()=>{sp.textContent='😻';sfx('assets/audio/meow.mp3');toast(say[Math.random()*say.length|0]);confetti(8);setTimeout(()=>sp.textContent='🐱',1600)}})();
