let active=-1,requested=-1,transition=null,revision=0;
const nav=ML.el('nav'),view=ML.el('view'),buttons=[];
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const indicator=document.createElement('div');indicator.className='nav-indicator';indicator.setAttribute('aria-hidden','true');nav.append(indicator);
ML.orderPresentation();
nav.setAttribute('aria-label','Etapas da defesa');
let stage=0;
for(const group of ML.presentationSections){
 const label=document.createElement('div');label.className='nav-section-label';label.textContent=group.title;label.id='nav-section-'+stage;nav.append(label);
 for(const name of group.modules){const j=stage++;const b=document.createElement('button');b.textContent=String(j+1).padStart(2,'0')+' · '+name;b.setAttribute('aria-describedby',label.id);b.onclick=()=>show(j);nav.append(b);buttons.push(b);}
}
function positionIndicator(){if(requested<0)return;const b=buttons[requested];indicator.style.setProperty('--nav-x',b.offsetLeft+'px');indicator.style.setProperty('--nav-y',b.offsetTop+'px');indicator.style.width=b.offsetWidth+'px';indicator.style.height=b.offsetHeight+'px';}
function stopTransition(){if(transition){transition.cancel();transition=null;}view.removeAttribute('data-transition');}
function render(i){if(ML.cleanup){ML.cleanup();ML.cleanup=null;}active=i;ML.el('progress').textContent='Etapa '+(active+1)+' / '+ML.modules.length+' · '+ML.modules[active].name;view.dataset.layout=['Complexidade','Gráficos científicos','Corrida e ranking','Evolução da pesquisa','Arquitetura interativa','Scientific Replay'].includes(ML.modules[active].name)?'scientific':'standard';ML.modules[active].render(view);window.scrollTo(0,0);}
function anchor(i){const a=buttons[i].getBoundingClientRect(),b=view.getBoundingClientRect();return innerWidth<=760?'50% 0%':'0 '+Math.max(0,Math.min(100,(a.top+a.height/2-b.top)/Math.max(1,b.height)*100))+'%';}
function show(i){
 const next=Math.max(0,Math.min(ML.modules.length-1,i));if(next===requested)return;
 const initial=active<0;requested=next;const serial=++revision;
 stopTransition();buttons.forEach((b,j)=>{b.classList.toggle('active',j===requested);if(j===requested)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
 positionIndicator();if(initial)requestAnimationFrame(()=>nav.classList.add('nav-ready'));
 if(matchMedia('(max-width:760px), (max-width:1000px) and (hover:none) and (pointer:coarse)').matches){const b=buttons[next],nr=nav.getBoundingClientRect(),br=b.getBoundingClientRect();if(br.left<nr.left||br.right>nr.right)nav.scrollLeft+=br.left-nr.left-(nav.clientWidth-b.offsetWidth)/2;}
 ML.el('prev').disabled=next===0;ML.el('next').disabled=next===ML.modules.length-1;
 if(next===active)return;
 if(initial||motion.matches||typeof view.animate!=='function'){render(next);return;}
 // Keep the actual outgoing module until its short exit completes; a newer click invalidates this transition.
 const from=anchor(next);view.dataset.transition='leaving';
 transition=view.animate([{opacity:1,transform:'none',transformOrigin:from,filter:'blur(0px)'},{opacity:0,transform:'translateX(-12px) scale(.975)',transformOrigin:from,filter:'blur(2px)'}],{duration:160,easing:'ease-in',fill:'forwards'});
 transition.finished.then(()=>{
  if(serial!==revision)return;stopTransition();render(next);if(motion.matches)return;
  const origin=anchor(next);view.dataset.transition='entering';
  transition=view.animate([
   {opacity:.16,transform:'translateX(-28px) scale(.91)',transformOrigin:origin,clipPath:'inset(9% 76% 9% 0 round 15px)',filter:'blur(3px)',offset:0},
   {opacity:.88,transform:'translateX(-6px) scale(.98)',transformOrigin:origin,clipPath:'inset(1% 12% 1% 0 round 15px)',filter:'blur(.5px)',offset:.55},
   {opacity:1,transform:'none',transformOrigin:origin,clipPath:'inset(0% 0% 0% 0 round 15px)',filter:'blur(0px)',offset:1}
  ],{duration:520,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'});
  transition.finished.then(()=>{if(serial===revision)stopTransition();},()=>{});
 },()=>{});
}
if(typeof motion.addEventListener==='function')motion.addEventListener('change',()=>{if(motion.matches&&transition){++revision;stopTransition();if(active!==requested)render(requested);}});
if(typeof ResizeObserver!=='undefined'){const observer=new ResizeObserver(positionIndicator);observer.observe(nav);buttons.forEach(b=>observer.observe(b));}
ML.el('prev').onclick=()=>show(requested-1);ML.el('next').onclick=()=>show(requested+1);ML.el('theme').onclick=()=>document.body.classList.toggle('light');ML.el('full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.()};document.addEventListener('keydown',e=>{if(['INPUT','SELECT','TEXTAREA','BUTTON'].includes(e.target.tagName))return;if(e.key==='ArrowRight')show(requested+1);if(e.key==='ArrowLeft')show(requested-1)});show(0);
