ML.scaleExplanations={linear:'Escala linear: facilita a comparação das diferenças absolutas entre os tempos medidos, mostrando quanto uma configuração demora a mais que outra.',log:'Escala logarítmica: facilita a comparação de tempos muito diferentes. Intervalos iguais no eixo representam multiplicações iguais, permitindo visualizar valores pequenos e grandes no mesmo gráfico.'};
const palette=['#22c55e','#86efac','#f59e0b','#fbbf24','#60a5fa','#a78bfa','#f87171','#22d3ee','#e879f9'];ML.add('Gráficos científicos',v=>{v.innerHTML=ML.heading('Análise de desempenho','Resultados experimentais · WSL2 · valores arredondados da monografia')+'<div class="cards benchmark-kpis"><div class="card"><small>Menor TCS · N = 3.000</small><b class="rust">Rust</b><div class="big">143,184 s</div></div><div class="card"><small>Redução frente a C++ -O3 · N = 3.000</small><div class="big positive">7,1%</div><small>Tempo de cálculo (TCS)</small></div></div><div class="benchmark-tools"><div class="controls metric-controls"><select id="metric"><option>TCS</option><option>TAM</option></select><select id="log" aria-label="Escala do gráfico"><option value="linear">Escala linear</option><option value="log" selected>Escala logarítmica</option></select></div><div id="filters" class="controls"></div></div><div class="card chart-card"><h2 id="chart-title">Tempo de cálculo (s)</h2><p id="scale-explanation" class="scale-explanation" aria-live="polite"></p><div id="chart" class="scientific-plot"></div></div><details class="benchmark-table"><summary>Consultar tabela completa de resultados</summary><div id="tab" class="scroll"></div></details>';let keys=Object.keys(ML.TCS);let selected=new Set(keys);ML.el('filters').innerHTML=keys.map((k,i)=>'<button type="button" class="lang-chip" style="--lang:'+palette[i]+'" data-lang="'+i+'" aria-pressed="true"><span></span>'+k+'</button>').join('');function draw(){let data=ML[ML.el('metric').value],log=ML.el('log').value==='log',ks=keys.filter(k=>selected.has(k));ML.el('chart-title').textContent=ML.el('metric').value==='TCS'?'Tempo de cálculo (s)':'Tempo de alocação (ms)';ML.el('scale-explanation').textContent=ML.scaleExplanations[log?'log':'linear']+' A escala não altera os dados medidos.';if(!ks.length){ML.el('chart').textContent='Selecione uma linguagem';ML.el('tab').innerHTML='';return}let f=x=>log?Math.log10(x):x,all=ks.flatMap(k=>data[k].map(f)),lo=log?Math.floor(Math.min(...all)):0,hi=log?Math.ceil(Math.max(...all)):Math.max(...all);if(hi===lo)hi=lo+1;let X=i=>85+870*i/9,Y=t=>235-205*(f(t)-lo)/(hi-lo);let svg='<svg viewBox="0 0 1000 270" role="img" aria-label="Gráfico de desempenho">';let ticks=log?Array.from({length:hi-lo+1},(_,i)=>lo+i):Array.from({length:6},(_,i)=>lo+(hi-lo)*i/5);for(const t of ticks){let y=Y(log?10**t:t);svg+='<path d="M85 '+y+' H955" stroke="var(--line)"/><text x="80" y="'+(y+4)+'" text-anchor="end" font-size="11" fill="currentColor">'+ML.fmt(log?10**t:t)+'</text>'}ML.N.forEach((n,i)=>svg+='<text x="'+X(i)+'" y="257" text-anchor="middle" font-size="12" fill="currentColor">'+n+'</text>');ks.forEach(k=>{let col=palette[keys.indexOf(k)];svg+='<polyline fill="none" stroke="'+col+'" stroke-width="2.6" points="'+data[k].map((t,i)=>X(i)+','+Y(t)).join(' ')+'"/>'+data[k].map((t,i)=>'<circle cx="'+X(i)+'" cy="'+Y(t)+'" r="4" fill="'+col+'"><title>'+k+' | N='+ML.N[i]+' | '+ML.fmt(t)+'</title></circle>').join('')});ML.el('chart').innerHTML=svg+'</svg>';ML.el('tab').innerHTML='<table><tr><th>Linguagem</th>'+ML.N.map(n=>'<th>'+n+'</th>').join('')+'</tr>'+ks.map(k=>'<tr><td>'+k+'</td>'+data[k].map(t=>'<td>'+ML.fmt(t)+'</td>').join('')+'</tr>').join('')+'</table>'}v.querySelectorAll('input,select').forEach(e=>e.onchange=draw);v.querySelectorAll('[data-lang]').forEach(e=>e.onclick=()=>{let k=keys[+e.dataset.lang];if(selected.has(k))selected.delete(k);else selected.add(k);e.setAttribute('aria-pressed',String(selected.has(k)));draw()});draw()});
// Intermediate values are only illustrative linear interpolations; measured anchors stay exact.
ML.raceAt=n=>{
 n=Math.max(ML.N[0],Math.min(ML.N.at(-1),n));
 const exact=ML.N.indexOf(n);
 if(exact>=0)return {measured:true,rank:ML.rank(ML.TCS,exact)};
 const hi=ML.N.findIndex(x=>x>n),lo=hi-1,weight=(n-ML.N[lo])/(ML.N[hi]-ML.N[lo]);
 return {measured:false,rank:Object.entries(ML.TCS).map(([key,t])=>[key,t[lo]+(t[hi]-t[lo])*weight]).sort((a,b)=>a[1]-b[1])};
};
ML.add('Corrida e ranking',v=>{
 v.innerHTML=ML.heading('Corrida das linguagens','Ranking por TCS (s) · animação dos dados medidos com interpolação visual entre dimensões.')+'<div class="controls race-controls"><label for="raceN">Dimensão</label><input type="range" id="raceN" min="100" max="3000" step="1" value="3000"><output id="raceLabel" for="raceN">3.000</output><button id="play">Reproduzir</button><button id="stop">Pausar</button><button id="race-reset">Reiniciar</button></div><div id="race" class="card race-card"><div class="race-head"><h2 id="race-title"></h2><span id="race-kind" class="race-kind"></span></div><p id="race-reference" class="muted"></p><div id="race-list"></div><small class="race-note">Entre os 10 pontos medidos, os tempos são interpolados linearmente apenas para animação; não são resultados experimentais.</small></div>';
 const slider=ML.el('raceN'),list=ML.el('race-list'),play=ML.el('play'),stop=ML.el('stop'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const rows=new Map(),keys=Object.keys(ML.TCS);
 for(const [i,key] of keys.entries()){
  const row=document.createElement('div');row.className='race-row';row.dataset.language=key;
  row.innerHTML='<div class="race-name"><b></b></div><span class="race-time"></span><div class="race-track"><div class="bar"></div></div><span class="race-pct"></span>';
  row.querySelector('.bar').style.background=palette[i];list.append(row);
  rows.set(key,{row,name:row.querySelector('b'),time:row.querySelector('.race-time'),bar:row.querySelector('.bar'),pct:row.querySelector('.race-pct')});
 }
 let current=3000,frame=null,mode='idle',lastOrder='',animations=new Map(),lastN=null;
 const duration=11000,fmtN=n=>n.toLocaleString('pt-BR'),fmtPct=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:2});
 function draw(value,animate=true){
  current=Math.max(100,Math.min(3000,value));const n=Math.round(current);if(n===lastN)return;lastN=n;
  const {rank,measured}=ML.raceAt(n),best=rank[0][1],order=rank.map(x=>x[0]).join('|');
  ML.el('raceLabel').textContent=fmtN(n);ML.el('race-title').textContent='Velocidade relativa · N = '+fmtN(n);
  const kind=ML.el('race-kind');kind.textContent=measured?'Ponto medido':'Interpolação visual';kind.dataset.measured=String(measured);
  ML.el('race-reference').textContent='Referência de 100%: '+rank[0][0]+' ('+ML.fmt(best)+' s). Menor TCS ÷ TCS da linguagem × 100.';
  if(order!==lastOrder){
   const previous=new Map();if(lastOrder&&animate&&!reduced.matches)for(const [key,item] of rows)previous.set(key,item.row.getBoundingClientRect().top);
   for(const [key] of rank){const item=rows.get(key);animations.get(key)?.cancel();list.append(item.row);}
   if(previous.size)for(const [key,item] of rows){const delta=previous.get(key)-item.row.getBoundingClientRect().top;if(Math.abs(delta)>1)animations.set(key,item.row.animate([{transform:'translateY('+delta+'px)'},{transform:'translateY(0)'}],{duration:300,easing:'cubic-bezier(.2,.75,.25,1)'}));}
   lastOrder=order;
  }
  rank.forEach(([key,t],i)=>{const item=rows.get(key),pct=100*best/t;item.name.textContent=(i+1)+'. '+key;item.time.textContent=ML.fmt(t)+' s';item.bar.style.width=pct+'%';item.pct.textContent=fmtPct(pct)+'%';});
 }
 function cancel(){if(frame!==null)cancelAnimationFrame(frame);frame=null;mode='idle';play.textContent='Reproduzir';stop.disabled=true;}
 function tween(target,ms,kind){
  cancel();if(reduced.matches&&kind==='drag'){draw(target,false);return;}
  const from=current;let start=null;mode=kind;stop.disabled=false;if(kind==='play')play.textContent='Reproduzindo…';
  const tick=now=>{if(start===null)start=now;const p=Math.min(1,(now-start)/Math.max(1,ms)),q=kind==='play'?p:1-(1-p)**3;draw(from+(target-from)*q);if(kind==='play')slider.value=String(Math.round(current));if(p<1)frame=requestAnimationFrame(tick);else{draw(target);slider.value=String(Math.round(target));cancel();}};
  frame=requestAnimationFrame(tick);
 }
 slider.oninput=()=>tween(+slider.value,180,'drag');
 play.onclick=()=>{if(mode==='play')return;if(current>=2999.5){cancel();draw(100,false);slider.value='100';}tween(3000,duration*(3000-current)/2900,'play');};
 stop.onclick=()=>{cancel();slider.value=String(Math.round(current));};
 ML.el('race-reset').onclick=()=>{cancel();draw(100,false);slider.value='100';};
 ML.cleanup=()=>{cancel();for(const a of animations.values())a.cancel();animations.clear();};
 draw(3000,false);stop.disabled=true;
});
ML.add('Mapa de calor',v=>{v.innerHTML=ML.heading('Mapa de calor','TCS: verde indica menor tempo relativo naquela dimensão; vermelho, maior.')+'<div class="card scroll"><table><tr><th>Linguagem</th>'+ML.N.map(n=>'<th>'+n+'</th>').join('')+'</tr>'+Object.entries(ML.TCS).map(([k,arr])=>'<tr><td>'+k+'</td>'+arr.map((t,i)=>{let r=ML.rank(ML.TCS,i),pos=r.findIndex(x=>x[0]===k);return '<td style="background:hsl('+(120-120*pos/8)+' 55% 28%);color:white" title="'+k+'">'+ML.fmt(t)+'</td>'}).join('')+'</tr>').join('')+'</table></div>'});