# Histórico de versões — Matrix Lab

## Identidade visual (08/12/2026)

- Compensação da margem adicionada pelo launcher Android: núcleo escuro ampliado de 80% para 99% do diâmetro do recurso, com traços e células azuis maiores; novos nomes de arquivos para evitar cache de atalhos.

- Padronização dos atalhos com moldura circular branca e núcleo preto, mantendo a matriz azul e o cabeçalho interno original. Sem alterações no Career Lab.

- Ícone de matriz 3 × 3 azul sobre fundo preto, aplicado ao cabeçalho, favicon e atalhos móveis. Recursos SVG e PNG locais, sem dependências externas; manifesto com escopo restrito ao Matrix Lab. Conteúdo acadêmico e versão funcional preservados.

## Manutenção de privacidade Git (07/12/2026)

- Substituição de endereço pessoal por endereço privado do GitHub nos metadados de autoria e confirmação dos commits históricos do mantenedor. A reescrita alterou os identificadores dos commits e invalidou uma assinatura anterior, sem alterar o conteúdo, as mensagens, os nomes ou as datas originais. A equivalência das árvores de arquivos e dos metadados preservados foi verificada antes e depois da atualização remota.
- Remoção da rotina temporária de manutenção. A proteção de e-mail nas publicações futuras permanece ativa. Cópias e referências antigas externas não são apagadas automaticamente pela reescrita.

## V1.1.1 — Transparência ética e proteção de novas contribuições (07/12/2026)

- Identificação expressa do ChatGPT (OpenAI), distinção entre assistência à plataforma e à preparação da monografia, com preservação da autoria e da proveniência científica.
- Registro da confirmação do mantenedor quanto às autorizações de uso e republicação dos retratos atuais no contexto acadêmico; direitos de terceiros preservados.
- Verificação automatizada dos metadados de autoria dos novos commits antes de publicar, sem imprimir endereços pessoais.
- Fixação do Playwright na versão 1.65.2, previamente validada.
- Histórico anterior e arquivos experimentais preservados. A declaração de autorização registra confirmação posterior do mantenedor, não altera retroativamente o registro da auditoria anterior.

## V1.1.0 — Edição Acadêmica Pública (07/12/2026)

- Adequação pós-defesa para consulta de estudantes, com README acadêmico, orientações de citação, condições de uso e transparência sobre assistência de IA.
- Preservação dos 14 módulos, dos dados experimentais e do histórico Git; remoção de cinco imagens obsoletas e de links profissionais não revalidados da versão corrente.
- Redução de dados profissionais de terceiros; retratos atuais preservados, sem licença de reutilização de imagem.
- Remoção do importador automático de retratos e de seu workflow com permissões de escrita.
- Ressalva sobre o campo de versão do Windows no relatório original, sem alterar a evidência.
- Testes de regressão e integridade dos artefatos experimentais.

## Histórico anterior à edição pública

Registro de desenvolvimento da plataforma de apresentação, distinto da cronologia da pesquisa científica. As descrições abaixo documentam decisões de versões anteriores, não necessariamente o comportamento da versão atual.

## V1.0.4 — Retratos da banca
Quatro fotos importadas do Lattes, com arquivos anteriores preservados como `*-original.webp`. O carrossel mostra Lattes primeiro e permite alternar quando existe uma alternativa: Adriana (LinkedIn informado no levantamento), Lucas e Elton (foto fornecida, origem não confirmada). Wesley tem uma única foto de perfil exibida; o retrato anterior de capa permanece arquivado. Nenhuma imagem depende de internet durante a apresentação.

## V1.0.11 — Scientific Replay
Substitui o terminal didático por consulta offline aos 90 registros agregados dos nove CSVs originais em `out/teste_thassio_final/`, revisão 1a4c4e7927cb8d524d198a7c7b962eee5d38181b de Lucas-Sperotto/matrix-multiplication-benchmark. A revisão de código indicada no manifesto é 6cf7c2534d7de638891d5b26433f6d3454f2ab8d. Cópias originais, manifesto, dados do sistema e licença estão em `src/assets/replay/`; dados também embutidos para funcionamento file://. Comandos extraídos do script original, não logs. TDM zero no CSV de Java/Python/Julia/Elixir é apresentado como não medido. Gráficos anteriores continuam com valores arredondados da monografia; não foram alterados nesta versão. Não são geradas repetições individuais nem novos benchmarks.

## V1.0.12 — Apresentação
Balão de fala recolhível no Scientific Replay e transição de saída/entrada ancorada no item selecionado, com cancelamento de cliques superpostos e suporte a movimento reduzido. Os dados experimentais permanecem inalterados.

## V1.0.13 — Banca examinadora
Hierarquia institucional: orientador centralizado, titulares lado a lado e suplente horizontal. Perfis e retratos preservados; seleção individual em acordeão e controles para expandir/recolher todos. Nota de apresentação do Scientific Replay redigida como observação acadêmica.

## V1.0.14 — Observação
Remove o título interno do balão de observação, preservando o texto e o botão de mostrar/ocultar.

## V1.0.17 — Agradecimentos
Etapa independente antes do encerramento, com reconhecimento a Marcos Adriano Silva David, perfil expansível, LinkedIn público, GitHub associado à autoria no repositório acadêmico e referência à monografia. Retrato ainda não confirmado; iniciais provisórias. Mantém funcionamento offline.

## V1.0.18 — Agradecimentos
Retrato editado por IA escolhido pelo apresentador, recortado e armazenado localmente para uso offline. Texto ajustado para reconhecer o incentivo diário ao fim dessa jornada.

## V1.0.19 — Abertura
Distingue quatro linguagens do estudo-base e três linguagens incorporadas na extensão, totalizando sete linguagens e nove configurações experimentais. C e C++ com -O3 são variantes de compilação. Dimensões e dados científicos preservados.

## V1.0.21 — Corrida e ranking
Alterna entre barras de velocidade relativa e linhas animadas de TCS em segundos. Mesmas nove configurações, cores e controles. Eixos fixos, escala linear/logarítmica nas linhas, pontos medidos e interpolação visual explicitamente diferenciados. Nenhum valor experimental alterado.

## V1.0.22 — Abertura institucional
Aplica a proposta A aprovada: instituição, título, identificação centralizada do discente, contribuição científica e indicadores 7/9/10. Retrato circular reservado (sem foto artificial). Configurações e dimensões completas permanecem consultáveis. Temas claro e escuro preservados.

## V1.0.23 — Sequência da defesa
Os mesmos 14 módulos agora seguem cinco seções no menu: Contextualização, Fundamentação teórica, Metodologia experimental, Resultados e análise e Conclusão. Ordem única validada contra os módulos registrados; navegação anterior/próximo, teclado e animações mantidas.

## V1.0.24 — Responsividade mobile
Correções restritas ao modo mobile (até 760 px ou dispositivo touch/coarse até 1000 px). Matrizes empilhadas, seis marcos visíveis, navegação horizontal local, controles e perfis adaptados, gráficos/tabelas com rolagem contida. Testes Playwright percorrem os 14 módulos nos dois temas, com tamanhos de tela de 320 a 430 px e telefone em paisagem. Layout e dados desktop preservados.

## V1.0.25 — Segunda revisão mobile
Menu horizontal substituído por seletor nativo agrupado em cinco seções e botões anterior/próximo, com cabeçalho compacto. Linha do tempo vertical, matrizes empilhadas e gráficos completos na largura da tela; somente tabelas largas mantêm rolagem horizontal local. CSS e JS com URLs versionadas para evitar reaproveitamento de cache antigo. Testes reforçados para dimensões reais da viewport, conteúdo interno, interação e navegação mobile com animações normais; verificação de arquivos públicos após deploy. Desktop preservado.

## V1.0.26 — Auditoria de fontes e dados
Perfis institucionais conferidos individualmente. Corrigido o link atribuído a Wesley; fontes complementares de Lucas e Adriana identificadas; Elton tem cadastro institucional e portal individual indisponível na consulta. Links profissionais não confirmados omitidos. Monografias de David e Silva consultadas. Os nove CSVs embutidos coincidem byte a byte com os arquivos na revisão 1a4c4e7927cb8d524d198a7c7b962eee5d38181b; manifesto e system_info coincidem em conteúdo JSON. O script na revisão 6cf7c2534d7de638891d5b26433f6d3454f2ab8d foi localizado. 90 pares TCS/TAM reconciliados: erros absolutos máximos 0,0005 s e 0,000489 ms. TDM medido em 50 registros; ausente em 40. Nenhum resultado alterado. Não há verificação de repetições individuais, nem validação integral dos currículos Lattes, nem revisão exaustiva das referências bibliográficas de toda a monografia.

## V1.0.27 — Fonte de Wesley
Retirado o endereço de navegação por data da UFSCar, que não aponta para a dissertação individual. Mantidos perfil pessoal SIGAA (108777004) e identificador Lattes (5509610744649925). Título da dissertação e orientação corroborados pelo registro bibliográfico da UFSCar, sem adicionar URL individual não confirmada. Retrato atual de Marcos preservado até obtenção da fotografia original do LinkedIn.

## V1.0.28 — LinkedIn da banca
Restaurados os quatro endereços profissionais anteriores, sem retirar Lattes ou fontes acadêmicas. Lucas e Elton encontrados em resultados públicos; Wesley e Adriana mantidos com indicação explícita de não revalidação. Nenhuma informação curricular adicional ou fotografia alterada.

## V1.0.29 — Fotografia dos agradecimentos
Substituído o retrato anteriormente editado por IA pela fotografia original do LinkedIn de Marcos fornecida pelo apresentador em 07/12/2026. Redimensionamento convencional de 400 × 400 para 180 × 180 WebP, sem alteração facial. Recorte circular por CSS, armazenamento local/offline, URL nova para evitar cache. Versão anterior preservada no histórico. O texto de agradecimento permanece inalterado.

## V1.0.30 — Retrato do discente e LLVM
Foto original fornecida pelo discente, recortada de (0,290) a (500,790) e redimensionada para WebP 180 × 180 sem reconstrução facial. Inserida na abertura no cartão circular já existente, com funcionamento offline. Todas as três ocorrências de LLVM na interface de arquitetura receberam a explicação completa solicitada. Testes de integridade da fotografia, carregamento desktop/mobile e terminologia. Preservados os resultados científicos, demais fotografias e módulos.
