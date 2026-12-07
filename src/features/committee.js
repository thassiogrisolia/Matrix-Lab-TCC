// Institutional opening — portrait placeholder until the author approves a photograph.
ML.add('Abertura',v=>{
 const initial=['C','C++','Java','Python'],added=['Rust','Julia','Elixir'],configs=Object.keys(ML.TCS);
 const chips=items=>items.map(k=>'<span>'+k+'</span>').join('');
 v.innerHTML='<article class="card academic-opening"><header class="academic-institution"><strong>UNIVERSIDADE DO ESTADO DE MATO GROSSO</strong><p>Campus Universitário de Alto Araguaia</p><p>Faculdade de Letras, Ciências Sociais e Tecnológicas</p></header><section class="academic-title"><h1>Eficiência Multilíngue em Cálculo Numérico</h1><p>Uma análise comparativa de Rust, Julia e Elixir na multiplicação de matrizes</p></section><section class="opening-author academic-author"><div class="academic-portrait" role="img" aria-label="Retrato do discente ainda não inserido"><svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="32" cy="21" r="11"/><path d="M12 55v-5a20 20 0 0 1 40 0v5" stroke-linecap="round"/></svg></div><small>Discente</small><h2>Thassio Arthur Grisolia Vaz e Silva</h2><p>Licenciatura Plena em Computação</p><p class="academic-advisor">Orientador: Prof. Me. Lucas Kriesel Sperotto</p></section><section class="opening-language-panel academic-contribution"><h2>Contribuição científica</h2><div class="opening-language-groups"><div class="opening-base"><small>ESTUDO-BASE · MARCOS DAVID</small><h3>4 linguagens iniciais</h3><div class="opening-chips">'+chips(initial)+'</div></div><div class="opening-extension"><small>EXTENSÃO · THASSIO</small><h3>3 novas linguagens</h3><div class="opening-chips">'+chips(added)+'</div></div></div></section><section class="academic-metrics" aria-label="Escopo experimental"><div><strong>7</strong> <span>linguagens</span></div><div><strong>'+configs.length+'</strong> <span>configurações experimentais</span></div><div><strong>'+ML.N.length+'</strong> <span>dimensões quadradas</span></div></section><p class="academic-method-note">C e C++ também avaliadas com otimização -O3 · matrizes de 100 × 100 a 3.000 × 3.000.</p><details class="academic-scope"><summary>Consultar configurações e dimensões experimentais</summary><div class="opening-grid opening-experiment-grid"><div class="opening-config"><h2>Configurações experimentais</h2><div class="opening-chips">'+configs.map(k=>'<span'+(k.endsWith(' -O3')?' class="optimized-config"':'')+'>'+k+'</span>').join('')+'</div><p class="muted">7 linguagens + 2 variantes com -O3 (C e C++). -O3 é uma opção de otimização do compilador, não outra linguagem.</p></div><div class="opening-dimensions"><h2>Dimensões quadradas</h2><div class="opening-chips dimension-chips">'+chips(ML.N.map(n=>n.toLocaleString('pt-BR')+' × '+n.toLocaleString('pt-BR')))+'</div></div></div></details><footer class="academic-session"><span>Defesa de TCC</span><span>07/12/2026</span><span>19h — Brasília</span></footer></article>';
});
const committeePeople=[
  {
    "key": "lucas",
    "name": "Prof. Me. Lucas Kriesel Sperotto",
    "role": "Orientador · membro nato",
    "title": "Mestre em Ciências — ITA",
    "form": "Mestrado em Ciências e Tecnologias Espaciais pelo ITA (2013); Licenciatura em Computação pela UNEMAT, Alto Araguaia; técnico em Eletrotécnica pela Escola Estadual 25 de Julho, Ijuí.",
    "work": "Professor da UNEMAT em Alto Araguaia. Em 2026/2, ministrou Algoritmos e Laboratório de Programação II e Introdução a Banco de Dados.",
    "areas": "Métodos numéricos, desenvolvimento de software, robótica educacional e simulação de guias de onda por elementos finitos.",
    "lattes": "2335475405623609",
    "linkedin": "sperotto",
    "source": "https://sigaa.unemat.br/sigaa/public/docente/portal.jsf?siape=252032002"
  },
  {
    "key": "wesley",
    "name": "Prof. Me. Wesley Barbosa Thereza",
    "role": "Membro titular",
    "title": "Mestre em Ciência da Computação — UFSCar",
    "form": "Mestrado pela UFSCar (2004), com dissertação sobre especificação de aplicações multimídia com suporte à qualidade de serviço. Graduação em Ciência da Computação pela PUC Goiás (2001).",
    "work": "Professor da UNEMAT em Alto Araguaia; coautor de trabalho sobre uso educacional de Shadow IT no ensino superior.",
    "areas": "Sistemas distribuídos, redes de computadores, redes sem fio, multimídia, qualidade de serviço e informática na educação.",
    "lattes": "5509610744649925",
    "linkedin": "wesleythereza",
    "source": "https://www.servidores.ufscar.br/spdi/Scriptlattes/DC-CCET/membro-2523715806470871.html"
  },
  {
    "key": "adriana",
    "name": "Profa. Dra. Adriana de Oliveira Dias",
    "role": "Membro titular",
    "title": "Doutora em Educação Matemática — PUC-SP",
    "form": "Doutorado em Educação Matemática pela PUC-SP. A UNESP registra dissertação em Matemática Aplicada em seu nome. Graduação não confirmada.",
    "work": "Professora da UNEMAT e docente permanente do PROFEDUCATEC, Alto Araguaia. Coordenou projetos de jogos educativos e robótica na escola pública e assumiu coordenação temporária do bacharelado em Ciência da Computação em 2023.",
    "areas": "Formação de professores, recursos digitais no ensino de matemática e ciências, GeoGebra.",
    "lattes": "1592264167514623",
    "linkedin": "adriana-de-oliveira-dias-4b0256367",
    "source": "https://sigaa.unemat.br/sigaa/public/programa/equipe.jsf?id=1279&lc=pt_BR",
    "orcid": "0000-0002-9415-9500"
  },
  {
    "key": "elton",
    "name": "Prof. Esp. Elton Ricelli Ferreira de Rezende",
    "role": "Membro suplente",
    "title": "Especialista em Redes e Sistemas Distribuídos / Banco de Dados",
    "form": "Especialização em Redes e Sistemas Distribuídos pelo IFMT/UAB (2018) e em Banco de Dados pela UFG (2015). Graduação em Tecnologia de Processamento de Dados pelas Faculdades Integradas Cândido Rondon (2004).",
    "work": "Professor da UNEMAT em Alto Araguaia, com vínculo docente documentado para 2026. No LinkedIn, apresenta-se também como instrutor de nível superior de Informática no SENAI de Alto Araguaia.",
    "areas": "Banco de dados, arquitetura de computadores, redes e sistemas distribuídos.",
    "lattes": "9102409359799540",
    "linkedin": "elton-ricelli-ferreira-de-rezende-b15580295",
    "source": "https://sigaa.unemat.br/sigaa/public/departamento/professores.jsf?id=663"
  }
];
const committeePortraits={
 lucas:[{file:'lucas.webp',source:'Lattes'},{file:'lucas-original.webp',source:'Foto fornecida'}],
 wesley:[{file:'wesley.webp',source:'Lattes'}],
 adriana:[{file:'adriana.webp',source:'Lattes'},{file:'adriana-original.webp',source:'LinkedIn (foto fornecida)'}],
 elton:[{file:'elton.webp',source:'Lattes'},{file:'elton-original.webp',source:'Foto fornecida'}]
};
const portraitRoot='src/assets/committee/';
ML.add('Banca examinadora',v=>{
 v.innerHTML='<div class="committee-institution"><small>UNIVERSIDADE DO ESTADO DE MATO GROSSO</small><h1>Banca examinadora</h1><p>Campus Universitário de Alto Araguaia</p></div><div class="controls committee-actions"><button type="button" data-expand-all>Expandir todos</button><button type="button" data-collapse-all>Recolher todos</button></div><div class="committee-grid compact-committee hierarchy-committee">'+committeePeople.map(p=>{
  const photos=committeePortraits[p.key],photo=photos[0],multiple=photos.length>1;
  return '<div class="committee-wrap" data-person="'+p.key+'"><details class="card committee-card"><summary class="committee-summary"><div class="person-head"><div class="portrait-frame"><img class="portrait" src="'+portraitRoot+photo.file+'" alt="Retrato de '+p.name+' — '+photo.source+'"><small class="portrait-origin">'+photo.source+'</small></div><div class="person-label"><h2>'+p.name+'</h2><small class="role">'+(p.key==='lucas'?'Orientador · Membro nato da banca':p.key==='wesley'?'Examinador titular':p.key==='adriana'?'Examinadora titular':'Examinador suplente')+'</small><p>'+(p.key==='adriana'?'Doutora':p.key==='elton'?'Especialista':'Mestre')+' · UNEMAT</p></div></div><span class="committee-action"><span class="closed-label">Ver perfil completo</span><span class="open-label">Recolher perfil</span><span class="committee-chevron" aria-hidden="true">⌄</span></span></summary><div class="committee-expanded"><div class="profile-info"><h3>Titulação</h3><p>'+p.title+'</p><h3>Formação acadêmica</h3><p>'+p.form+'</p><h3>Experiência profissional</h3><p>'+p.work+'</p><h3>Áreas de atuação</h3><p>'+p.areas+'</p></div><div class="profile-links"><a href="https://lattes.cnpq.br/'+p.lattes+'" target="_blank" rel="noopener">Lattes</a><a href="https://www.linkedin.com/in/'+p.linkedin+'/" target="_blank" rel="noopener">LinkedIn</a><a href="'+p.source+'" target="_blank" rel="noopener">Fonte acadêmica</a>'+(p.orcid?'<a href="https://orcid.org/'+p.orcid+'" target="_blank" rel="noopener">ORCID</a>':'')+'</div></div></details>'+(multiple?'<div class="portrait-arrows"><button type="button" class="portrait-prev" aria-label="Foto anterior de '+p.name+'" title="Foto anterior">‹</button><button type="button" class="portrait-next" aria-label="Próxima foto de '+p.name+'" title="Próxima foto">›</button></div>':'')+'</div>';
 }).join('')+'</div><div class="committee-session"><span>▦ 07/12/2026</span><span>◷ 19h — Brasília</span></div><details class="committee-sources"><summary>Fontes e retratos</summary><p class="muted committee-note">Retratos do Lattes importados para os quatro docentes. Use as setas para alternar entre imagens disponíveis. Fotos fornecidas anteriormente são mantidas como alternativas, sem atribuição ao LinkedIn quando a procedência não foi confirmada. O LinkedIn de Wesley apresentava avatar genérico. Ano da licenciatura de Lucas omitido por divergência entre registros.</p></details>';
 const cards=Array.from(v.querySelectorAll('.committee-card'));
 // Individual selection is an accordion; explicit bulk expansion remains available.
 cards.forEach(card=>{card.querySelector('.committee-summary').addEventListener('click',()=>{if(!card.open)cards.forEach(other=>{if(other!==card)other.open=false;});});});
 const setAll=open=>cards.forEach(card=>card.open=open);
 v.querySelectorAll('[data-expand-all]').forEach(b=>b.onclick=()=>setAll(true));
 v.querySelectorAll('[data-collapse-all]').forEach(b=>b.onclick=()=>setAll(false));
 v.querySelectorAll('.committee-wrap').forEach(w=>{
  const person=committeePeople.find(p=>p.key===w.dataset.person),photos=committeePortraits[person.key];
  if(photos.length<2)return;
  let current=0;
  const change=step=>{current=(current+step+photos.length)%photos.length;const photo=photos[current],image=w.querySelector('.portrait');image.src=portraitRoot+photo.file;image.alt='Retrato de '+person.name+' — '+photo.source;w.querySelector('.portrait-origin').textContent=photo.source;};
  w.querySelector('.portrait-prev').onclick=()=>change(-1);
  w.querySelector('.portrait-next').onclick=()=>change(1);
 });
});
