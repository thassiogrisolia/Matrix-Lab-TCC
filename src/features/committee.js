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
    "form": "Licenciatura em Computação pela UNEMAT (2011, conforme SIGAA), formação técnica em Eletrotécnica (2004) e mestrado em Ciências pelo ITA (2013), no programa de Ciências e Tecnologias Espaciais.",
    "work": "Professor da UNEMAT, vinculado à FALECT de Alto Araguaia.",
    "areas": "Métodos numéricos aplicados a nanodispositivos e desenvolvimento de software; temas exemplificados por sua dissertação e produção acadêmica.",
    "lattes": "2335475405623609",
    "linkedin": "sperotto",
    "source": "https://sigaa.unemat.br/sigaa/public/docente/portal.jsf?siape=252032002",
    "extra": [
      {
        "label": "Dissertações do ITA",
        "url": "https://cte.ita.br/pg/pg-cte-tedd_source.php"
      }
    ],
    "note": "Formação e endereço do Lattes e LinkedIn informados no SIGAA. O ano da licenciatura segue o registro institucional.",
    "linkedinLabel": "LinkedIn"
  },
  {
    "key": "wesley",
    "name": "Prof. Me. Wesley Barbosa Thereza",
    "role": "Membro titular",
    "title": "Mestre em Ciência da Computação — UFSCar",
    "form": "Mestrado em Ciência da Computação pela UFSCar (2004). Dissertação: Ambiente para especificação de aplicações multimídia com suporte de qualidade de serviço, sob orientação de Sérgio Donizetti Zorzo. Graduação em Ciência da Computação pela PUC Goiás (2001).",
    "work": "Professor da Educação Superior na UNEMAT, Campus Universitário de Alto Araguaia.",
    "areas": "Sistemas distribuídos e redes, qualidade de serviço, multimídia, redes sem fio, tecnologia social e informática na educação.",
    "lattes": "5509610744649925",
    "source": "https://sigaa.unemat.br/sigaa/public/docente/portal.jsf?siape=108777004",
    "extra": [],
    "note": "Formação e áreas de atuação confirmadas no perfil pessoal do SIGAA. Dissertação de 2004 registrada pela UFSCar; endereço individual do trabalho não confirmado, portanto não incluído. O Lattes é indicado pelo próprio SIGAA.",
    "linkedin": "wesleythereza",
    "linkedinLabel": "LinkedIn (não revalidado)"
  },
  {
    "key": "adriana",
    "name": "Profa. Dra. Adriana de Oliveira Dias",
    "role": "Membro titular",
    "title": "Doutora em Educação Matemática — PUC-SP",
    "form": "Mestrado em Matemática Aplicada pela UNESP (2006) e doutorado em Educação Matemática pela PUC-SP (2024), conforme dissertação e tese. Graduação em Matemática (2003, UNESP) informada no currículo reproduzido pelo Escavador, não confirmada em registro primário nesta revisão.",
    "work": "Professora da UNEMAT, docente permanente do PROFEDUCATEC.",
    "areas": "Formação continuada de professores e recursos digitais para o ensino de matemática, incluindo GeoGebra, conforme tese de doutorado.",
    "lattes": "1592264167514623",
    "source": "https://sigaa.unemat.br/sigaa/public/docente/portal.jsf?siape=135473008",
    "extra": [
      {
        "label": "PROFEDUCATEC",
        "url": "https://sigaa.unemat.br/sigaa/public/programa/equipe.jsf?id=1279&lc=pt_BR"
      },
      {
        "label": "Tese PUC-SP",
        "url": "https://tede.pucsp.br/bitstream/handle/41160/4/Adriana%20de%20Oliveira%20Dias.pdf"
      },
      {
        "label": "Dissertação UNESP",
        "url": "https://repositorio.unesp.br/bitstreams/68d2d116-e205-4ad4-a1d7-0db96ee2309e/download"
      },
      {
        "label": "Lattes indicado pela UFJ",
        "url": "https://matematica.jatai.ufg.br/n/34204-docentes"
      }
    ],
    "note": "O perfil pessoal do SIGAA não contém formação cadastrada; titulação sustentada pelos trabalhos acadêmicos. Graduação referida em fonte secundária.",
    "linkedin": "adriana-de-oliveira-dias-4b0256367",
    "linkedinLabel": "LinkedIn (não revalidado)"
  },
  {
    "key": "elton",
    "name": "Prof. Esp. Elton Ricelli Ferreira de Rezende",
    "role": "Membro suplente",
    "title": "Especialista em Redes e Sistemas Distribuídos / Banco de Dados",
    "form": "Especialização em Redes e Sistemas Distribuídos pelo IFMT/UAB (2018) e em Banco de Dados pela UFG (2015), conforme cadastro institucional.",
    "work": "Docente listado no quadro de contrato temporário da FALECT, UNEMAT.",
    "areas": "Redes e sistemas distribuídos e banco de dados, conforme as especializações registradas.",
    "lattes": "9102409359799540",
    "source": "https://sigaa.unemat.br/sigaa/public/departamento/professores.jsf?id=663",
    "extra": [],
    "note": "O SIGAA lista o docente, sua formação e o identificador do Lattes. O portal individual não pôde ser aberto nesta revisão; detalhes profissionais não confirmados foram retirados.",
    "linkedin": "elton-ricelli-ferreira-de-rezende-b15580295",
    "linkedinLabel": "LinkedIn"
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
  return '<div class="committee-wrap" data-person="'+p.key+'"><details class="card committee-card"><summary class="committee-summary"><div class="person-head"><div class="portrait-frame"><img class="portrait" src="'+portraitRoot+photo.file+'" alt="Retrato de '+p.name+' — '+photo.source+'"><small class="portrait-origin">'+photo.source+'</small></div><div class="person-label"><h2>'+p.name+'</h2><small class="role">'+(p.key==='lucas'?'Orientador · Membro nato da banca':p.key==='wesley'?'Examinador titular':p.key==='adriana'?'Examinadora titular':'Examinador suplente')+'</small><p>'+(p.key==='adriana'?'Doutora':p.key==='elton'?'Especialista':'Mestre')+' · UNEMAT</p></div></div><span class="committee-action"><span class="closed-label">Ver perfil completo</span><span class="open-label">Recolher perfil</span><span class="committee-chevron" aria-hidden="true">⌄</span></span></summary><div class="committee-expanded"><div class="profile-info"><h3>Titulação</h3><p>'+p.title+'</p><h3>Formação acadêmica</h3><p>'+p.form+'</p><h3>Experiência profissional</h3><p>'+p.work+'</p><h3>Áreas de atuação</h3><p>'+p.areas+'</p></div><div class="profile-links"><a href="'+p.source+'" target="_blank" rel="noopener">Fonte acadêmica · UNEMAT</a><a href="https://lattes.cnpq.br/'+p.lattes+'" target="_blank" rel="noopener">Lattes (ID registrado)</a>'+(p.linkedin?'<a href="https://www.linkedin.com/in/'+p.linkedin+'/" target="_blank" rel="noopener">'+p.linkedinLabel+'</a>':'')+p.extra.map(x=>'<a href="'+x.url+'" target="_blank" rel="noopener">'+x.label+'</a>').join('')+'</div><small class="committee-note">'+p.note+'</small></div></details>'+(multiple?'<div class="portrait-arrows"><button type="button" class="portrait-prev" aria-label="Foto anterior de '+p.name+'" title="Foto anterior">‹</button><button type="button" class="portrait-next" aria-label="Próxima foto de '+p.name+'" title="Próxima foto">›</button></div>':'')+'</div>';
 }).join('')+'</div><div class="committee-session"><span>▦ 07/12/2026</span><span>◷ 19h — Brasília</span></div><details class="committee-sources"><summary>Fontes e retratos</summary><p class="muted committee-note">Retratos do Lattes importados para os quatro docentes. Use as setas para alternar entre imagens disponíveis. Fotos fornecidas anteriormente são mantidas como alternativas, sem atribuição ao LinkedIn quando a procedência não foi confirmada. Fontes acadêmicas revistas em 07/12/2026. Os identificadores Lattes foram conferidos em registros institucionais; o conteúdo integral dos currículos não pôde ser reaberto. LinkedIn é uma referência profissional, distinta das fontes acadêmicas. Os endereços anteriores de Wesley e Adriana foram restaurados a pedido do apresentador, com indicação de que não puderam ser revalidados; Lucas e Elton foram localizados em resultados públicos.</p></details>';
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
