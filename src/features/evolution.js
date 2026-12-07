// Interactive research milestones — navigation, not a calendar or completion tracker.
ML.researchMilestones=[
 ['Estudo-base','Marcos David','Pesquisa original com C, C++, Java e Python, considerando Ubuntu nativo, WSL 2 e Windows 11. Base conceitual e metodológica da ampliação.','book'],
 ['Expansão','Rust, Julia e Elixir','Incorporação de três linguagens, totalizando sete linguagens distintas e nove configurações experimentais, incluindo as otimizações -O3 de C e C++.','branch'],
 ['Implementação','Código e automação','Integração das novas implementações ao benchmark e ao fluxo de geração, organização e comparação dos resultados.','code'],
 ['Experimentação','WSL 2','Dez dimensões quadradas, uma rodada de aquecimento e dez repetições medidas por configuração e dimensão.','cpu'],
 ['Análise','Resultados','Análise dos tempos médios de cálculo (TCS), alocação (TAM) e desalocação (TDM), quando mensurada. Comparação contextual das configurações.','chart'],
 ['Defesa','Síntese acadêmica','Apresentação dos achados, contribuições, limitações e possibilidades de continuidade da pesquisa.','cap']
];
ML.researchIcon=name=>{
 const paths={book:'<path d="M12 7c-3-3-7-3-10-2v14c4-1 7 0 10 2 3-2 6-3 10-2V5c-3-1-7-1-10 2zm0 0v14"/>',branch:'<circle cx="6" cy="5" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="6" cy="19" r="3"/><path d="M6 8v8m12-8c0 7-5 7-12 7"/>',code:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>',cpu:'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',chart:'<path d="M3 3v18h18M7 17v-4m5 4V9m5 8V5M6 10l6-5 4 1 5-4"/>',cap:'<path d="m2 9 10-5 10 5-10 5zM6 11v6c4 4 8 4 12 0v-6m4-2v8"/>'};
 return '<svg class="research-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]||paths.code)+'</svg>';
};
ML.add('Evolução da pesquisa',v=>{
 const stages=ML.researchMilestones;
 v.innerHTML=ML.heading('Evolução da pesquisa','Selecione um marco para explorar suas informações.')+'<div class="card evolution-panel"><div class="evolution-scroll"><div class="evolution-track"><div class="evolution-rail"><div class="evolution-fill"></div></div>'+stages.map((s,i)=>'<button type="button" class="evolution-node" data-milestone="'+i+'" aria-label="Marco '+(i+1)+' · '+s[0]+'"><span class="node-circle">'+String(i+1).padStart(2,'0')+'</span><span class="node-label">'+s[0]+'</span></button>').join('')+'</div></div><div class="evolution-cards">'+stages.map((s,i)=>'<button type="button" class="evolution-choice" data-milestone="'+i+'">'+ML.researchIcon(s[3])+'<span>'+s[0]+'</span></button>').join('')+'</div><article class="card evolution-detail" aria-live="polite"><small id="milestone-number"></small><h2 id="milestone-name"></h2><b id="milestone-focus"></b><p id="milestone-description"></p></article></div>';
 const choose=i=>{
  const progress=(i/(stages.length-1)*100)+'%';v.querySelector('.evolution-fill').style.width=progress;v.querySelector('.evolution-track').style.setProperty('--milestone-progress',progress);
  v.querySelectorAll('[data-milestone]').forEach(b=>{const n=+b.dataset.milestone;b.classList.toggle('is-current',n===i);b.classList.toggle('is-past',n<i);b.setAttribute('aria-pressed',String(n===i));});
  ML.el('milestone-number').textContent='MARCO '+String(i+1).padStart(2,'0');
  ML.el('milestone-name').textContent=stages[i][0];ML.el('milestone-focus').textContent=stages[i][1];ML.el('milestone-description').textContent=stages[i][2];
 };
 v.querySelectorAll('[data-milestone]').forEach(b=>b.onclick=()=>choose(+b.dataset.milestone));choose(0);
});
