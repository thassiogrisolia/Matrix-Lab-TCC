ML.scaleExplanations={linear:'Escala linear: facilita a comparação das diferenças absolutas entre os tempos medidos, mostrando quanto uma configuração demora a mais que outra.',log:'Escala logarítmica: facilita a comparação de tempos muito diferentes. Intervalos iguais no eixo representam multiplicações iguais, permitindo visualizar valores pequenos e grandes no mesmo gráfico.'};
const palette=['#22c55e','#86efac','#f59e0b','#fbbf24','#60a5fa','#a78bfa','#f87171','#22d3ee','#e879f9'];ML.add('Gráficos científicos',v=>{v.innerHTML=ML.heading('Análise de desempenho','Resultados experimentais · WSL 2 · valores da monografia conferidos com os CSVs originais')+'<div class="cards benchmark-kpis"><div class="card"><small>Menor TCS · N = 3.000</small><b class="rust">Rust</b><div class="big">143,184 s</div></div><div class="card"><small>Redução frente a C++ -O3 · N = 3.000</small><div class="big positive">7,1%</div><small>Tempo de cálculo (TCS)</small></div></div><div class="benchmark-tools"><div class="controls metric-controls"><select id="metric"><option>TCS</option><option>TAM</option></select><select id="log" aria-label="Escala do gráfico"><option value="linear">Escala linear</option><option value="log" selected>Escala logarítmica</option></select></div><div id="filters" class="controls"></div></div><div class="card chart-card"><h2 id="chart-title">Tempo de cálculo (s)</h2><p id="scale-explanation" class="scale-explanation" aria-live="polite"></p><div id="chart" class="scientific-plot"></div></div><details class="benchmark-table"><summary>Consultar tabela completa de resultados</summary><div id="tab" class="scroll"></div><p class="muted">Fonte: Sperotto; David; Silva (2026), teste_thassio_final. TCS em s; TAM em ms. <a href="https://github.com/Lucas-Sperotto/matrix-multiplication-benchmark/tree/1a4c4e7927cb8d524d198a7c7b962eee5d38181b/out/teste_thassio_final" target="_blank" rel="noopener">CSV originais</a>.</p></details>';let keys=Object.keys(ML.TCS);let selected=new Set(keys);ML.el('filters').innerHTML=keys.map((k,i)=>'<button type="button" class="lang-chip" style="--lang:'+palette[i]+'" data-lang="'+i+'" aria-pressed="true"><span></span>'+k+'</button>').join('');function draw(){let data=ML[ML.el('metric').value],log=ML.el('log').value==='log',ks=keys.filter(k=>selected.has(k));ML.el('chart-title').textContent=ML.el('metric').value==='TCS'?'Tempo de cálculo (s)':'Tempo de alocação (ms)';ML.el('scale-explanation').textContent=ML.scaleExplanations[log?'log':'linear']+' A escala não altera os dados medidos.';if(!ks.length){ML.el('chart').textContent='Selecione uma linguagem';ML.el('tab').innerHTML='';return}let f=x=>log?Math.log10(x):x,all=ks.flatMap(k=>data[k].map(f)),lo=log?Math.floor(Math.min(...all)):0,hi=log?Math.ceil(Math.max(...all)):Math.max(...all);if(hi===lo)hi=lo+1;let X=i=>85+870*i/9,Y=t=>235-205*(f(t)-lo)/(hi-lo);let svg='<svg viewBox="0 0 1000 270" role="img" aria-label="Gráfico de desempenho">';let ticks=log?Array.from({length:hi-lo+1},(_,i)=>lo+i):Array.from({length:6},(_,i)=>lo+(hi-lo)*i/5);for(const t of ticks){let y=Y(log?10**t:t);svg+='<path d="M85 '+y+' H955" stroke="var(--line)"/><text x="80" y="'+(y+4)+'" text-anchor="end" font-size="11" fill="currentColor">'+ML.fmt(log?10**t:t)+'</text>'}ML.N.forEach((n,i)=>svg+='<text x="'+X(i)+'" y="257" text-anchor="middle" font-size="12" fill="currentColor">'+n+'</text>');ks.forEach(k=>{let col=palette[keys.indexOf(k)];svg+='<polyline fill="none" stroke="'+col+'" stroke-width="2.6" points="'+data[k].map((t,i)=>X(i)+','+Y(t)).join(' ')+'"/>'+data[k].map((t,i)=>'<circle cx="'+X(i)+'" cy="'+Y(t)+'" r="4" fill="'+col+'"><title>'+k+' | N='+ML.N[i]+' | '+ML.fmt(t)+'</title></circle>').join('')});ML.el('chart').innerHTML=svg+'</svg>';ML.el('tab').innerHTML='<table><tr><th>Linguagem</th>'+ML.N.map(n=>'<th>'+n+'</th>').join('')+'</tr>'+ks.map(k=>'<tr><td>'+k+'</td>'+data[k].map(t=>'<td>'+ML.fmt(t)+'</td>').join('')+'</tr>').join('')+'</table>'}v.querySelectorAll('input,select').forEach(e=>e.onchange=draw);v.querySelectorAll('[data-lang]').forEach(e=>e.onclick=()=>{let k=keys[+e.dataset.lang];if(selected.has(k))selected.delete(k);else selected.add(k);e.setAttribute('aria-pressed',String(selected.has(k)));draw()});draw()});
// Intermediate values are only illustrative linear interpolations; measured anchors stay exact.
ML.raceAt=n=>{
 n=Math.max(ML.N[0],Math.min(ML.N.at(-1),n));
 const exact=ML.N.indexOf(n);
 if(exact>=0)return {measured:true,rank:ML.rank(ML.TCS,exact)};
 const hi=ML.N.findIndex(x=>x>n),lo=hi-1,weight=(n-ML.N[lo])/(ML.N[hi]-ML.N[lo]);
 return {measured:false,rank:Object.entries(ML.TCS).map(([key,t])=>[key,t[lo]+(t[hi]-t[lo])*weight]).sort((a,b)=>a[1]-b[1])};
};
// Historical points plus the current interpolated endpoint. Never extrapolate.
ML.raceHistory=(key,n)=>{
 n=Math.max(ML.N[0],Math.min(ML.N.at(-1),n));
 const data=ML.TCS[key],points=ML.N.flatMap((x,i)=>x<=n?[{n:x,t:data[i],measured:true}]:[]);
 if(points.at(-1).n<n)points.push({n,t:ML.raceAt(n).rank.find(([k])=>k===key)[1],measured:false});
 return points;
};
ML.raceLineSvg=(n,log)=>{
 const keys=Object.keys(ML.TCS),values=Object.values(ML.TCS).flat(),lo=log?Math.floor(Math.log10(Math.min(...values))):0,hi=log?Math.ceil(Math.log10(Math.max(...values))):Math.ceil(Math.max(...values)/100)*100;
 const X=x=>95+(x-ML.N[0])/(ML.N.at(-1)-ML.N[0])*870,Y=t=>248-210*((log?Math.log10(t):t)-lo)/(hi-lo),fmt=n=>n.toLocaleString('pt-BR',{maximumSignificantDigits:8});
 let s='<svg viewBox="0 0 1000 292" role="img" aria-label="Evolução do tempo de cálculo em segundos até a dimensão '+n+' por '+n+'"><text x="95" y="17" font-size="13" fill="currentColor">Tempo de cálculo (s) · menor é melhor</text>';
 const ticks=log?Array.from({length:hi-lo+1},(_,i)=>10**(lo+i)):Array.from({length:6},(_,i)=>hi*i/5);
 for(const t of ticks)s+='<path d="M95 '+Y(t)+' H965" stroke="var(--line)"/><text x="88" y="'+(Y(t)+4)+'" text-anchor="end" font-size="12" fill="currentColor">'+fmt(t)+'</text>';
 for(const x of ML.N)s+='<text x="'+X(x)+'" y="266" text-anchor="middle" font-size="12" fill="currentColor">'+fmt(x)+'</text>';
 s+='<text x="530" y="286" text-anchor="middle" font-size="13" fill="currentColor">Dimensão da matriz quadrada (N × N)</text><path d="M'+X(n)+' 28 V248" stroke="currentColor" stroke-dasharray="4 5" opacity=".5"/>';
 keys.forEach((k,i)=>{
  const col=palette[i],history=ML.raceHistory(k,n),samples=[history[0]];
  for(let j=1;j<history.length;j++){const a=history[j-1],b=history[j],steps=log?12:1;for(let z=1;z<=steps;z++){const p=z/steps;samples.push({n:a.n+(b.n-a.n)*p,t:a.t+(b.t-a.t)*p});}}
  s+='<polyline class="race-series" data-series="'+k+'" fill="none" stroke="'+col+'" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" points="'+samples.map(p=>X(p.n)+','+Y(p.t)).join(' ')+'"/>';
  for(const p of history){s+='<circle class="'+(p.measured?'race-measured-point':'race-interpolated-point')+'" data-series="'+k+'" data-n="'+p.n+'" cx="'+X(p.n)+'" cy="'+Y(p.t)+'" r="'+(p.n===n?5:2.8)+'" fill="'+(p.measured?col:'var(--panel)')+'" stroke="'+col+'" stroke-width="1.5"><title>'+k+' · '+fmt(p.n)+' × '+fmt(p.n)+' · '+fmt(p.t)+' s · '+(p.measured?'medido':'interpolação visual')+'</title></circle>';}
 });
 return s+'</svg>';
};
ML.add('Corrida e ranking',v=>{
 v.innerHTML=ML.heading('Corrida das linguagens','Ranking por TCS (s) · animação dos dados medidos com interpolação visual entre dimensões.')+'<div class="controls race-controls"><label for="raceN">Dimensão</label><input type="range" id="raceN" min="100" max="3000" step="1" value="3000"><output id="raceLabel" for="raceN">3.000</output><button id="play">Reproduzir</button><button id="stop">Pausar</button><button id="race-reset">Reiniciar</button><div class="race-mode-switch" role="group" aria-label="Tipo de gráfico"><button id="race-bars" aria-pressed="true">Barras</button><button id="race-lines" aria-pressed="false">Linhas</button></div></div><div id="race" class="card race-card"><div class="race-head"><h2 id="race-title"></h2><span id="race-kind" class="race-kind"></span></div><p id="race-reference" class="muted"></p><div id="race-list"></div><div id="race-line-panel" hidden><div class="race-line-tools"><select id="race-scale" aria-label="Escala do gráfico de linhas"><option value="linear">Escala linear</option><option value="log" selected>Escala logarítmica</option></select><p id="race-scale-note"></p></div><div id="race-line-plot" class="scientific-plot"></div><div id="race-line-legend"></div></div><small class="race-note">Entre os 10 pontos medidos, os tempos são interpolados linearmente apenas para animação; não são resultados experimentais.</small></div>';
 const slider=ML.el('raceN'),list=ML.el('race-list'),play=ML.el('play'),stop=ML.el('stop'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const rows=new Map(),keys=Object.keys(ML.TCS);
 for(const [i,key] of keys.entries()){
  const row=document.createElement('div');row.className='race-row';row.dataset.language=key;
  row.innerHTML='<div class="race-name"><b></b></div><span class="race-time"></span><div class="race-track"><div class="bar"></div></div><span class="race-pct"></span>';
  row.querySelector('.bar').style.background=palette[i];list.append(row);
  rows.set(key,{row,name:row.querySelector('b'),time:row.querySelector('.race-time'),bar:row.querySelector('.bar'),pct:row.querySelector('.race-pct')});
 }
 let current=3000,frame=null,mode='idle',lastOrder='',animations=new Map(),lastN=null,chartMode='bars';
 const duration=11000,fmtN=n=>n.toLocaleString('pt-BR'),fmtPct=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:2});
 function drawLines(n,rank){const log=ML.el('race-scale').value==='log';ML.el('race-scale-note').textContent=ML.scaleExplanations[log?'log':'linear']+' A escala não altera os dados medidos.';ML.el('race-line-plot').innerHTML=ML.raceLineSvg(n,log);const vals=new Map(rank);ML.el('race-line-legend').innerHTML=keys.map((k,i)=>'<div class="race-legend-item"><span style="background:'+palette[i]+'"></span><b>'+k+'</b><small>'+ML.fmt(vals.get(k))+' s</small></div>').join('');}
 function setChart(next){chartMode=next;list.hidden=next==='lines';ML.el('race-line-panel').hidden=next!=='lines';ML.el('race-bars').setAttribute('aria-pressed',String(next==='bars'));ML.el('race-lines').setAttribute('aria-pressed',String(next==='lines'));lastN=null;draw(current,false);}
 ML.el('race-bars').onclick=()=>setChart('bars');ML.el('race-lines').onclick=()=>setChart('lines');ML.el('race-scale').onchange=()=>{lastN=null;draw(current,false);};
 function draw(value,animate=true){
  current=Math.max(100,Math.min(3000,value));const n=Math.round(current);if(n===lastN)return;lastN=n;
  const {rank,measured}=ML.raceAt(n),best=rank[0][1],order=rank.map(x=>x[0]).join('|');
  ML.el('raceLabel').textContent=fmtN(n);ML.el('race-title').textContent='Velocidade relativa · N = '+fmtN(n);
  const kind=ML.el('race-kind');kind.textContent=measured?'Ponto medido':'Interpolação visual';kind.dataset.measured=String(measured);
  ML.el('race-reference').textContent='Referência de 100%: '+rank[0][0]+' ('+ML.fmt(best)+' s). Menor TCS ÷ TCS da linguagem × 100.';
  if(chartMode==='lines'){ML.el('race-title').textContent='Evolução do tempo de cálculo · N = '+fmtN(n);ML.el('race-reference').textContent='Dimensão atual: '+fmtN(n)+' × '+fmtN(n)+' · menor TCS: '+rank[0][0]+' ('+ML.fmt(best)+' s).';drawLines(n,rank);return;}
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