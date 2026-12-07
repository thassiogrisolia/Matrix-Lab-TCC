# Matrix Lab — Edição Acadêmica Pública

**Recurso didático interativo de Licenciatura Plena em Computação — UNEMAT, Campus Universitário de Alto Araguaia.**

[**Acessar a plataforma**](https://thassiogrisolia.github.io/Matrix-Lab-TCC/) · [Histórico de versões](CHANGELOG.md) · [Citação](CITACAO.md) · [Condições de uso](LICENSE.md)

## Sobre o trabalho

**Eficiência Multilíngue em Cálculo Numérico: Uma Análise Comparativa de Rust, Julia e Elixir na Multiplicação de Matrizes.**

Autor: Thassio Arthur Grisolia Vaz e Silva. Orientador: Prof. Me. Lucas Kriesel Sperotto. Defesa realizada em 7 de dezembro de 2026.

O Matrix Lab foi desenvolvido em dezembro de 2026 como apoio didático à defesa e disponibilizado posteriormente para consulta acadêmica. Não é o repositório original dos experimentos, nem substitui a monografia. A pesquisa amplia o estudo de Marcos Adriano Silva David, aprovado em junho de 2026. A sessão experimental analisada na extensão foi registrada em 7 de outubro de 2026 no repositório acadêmico de Sperotto, David e Silva.

## Escopo e recursos

| Escopo | Descrição |
| --- | --- |
| Linguagens | C, C++, Java, Python, Rust, Julia e Elixir |
| Configurações | Nove, incluindo variantes C e C++ com -O3 |
| Dimensões | Dez matrizes quadradas de 100 a 3.000 elementos por lado |
| Protocolo | Uma rodada de aquecimento e dez repetições medidas por configuração e dimensão |
| Evidência disponível | 90 registros agregados; 50 registros com TDM medido |

A plataforma reúne 14 módulos em cinco seções: contextualização, fundamentação teórica, metodologia experimental, resultados e análise, e conclusão. Inclui laboratório de matrizes, complexidade, arquitetura, pseudocódigo, Scientific Replay, gráficos, corrida comparativa e mapa de calor. A aplicação funciona no navegador, em desktop e celular, e pode ser consultada offline após obter os arquivos.

## Como utilizar

1. Abra a [versão pública](https://thassiogrisolia.github.io/Matrix-Lab-TCC/).
2. Para consulta offline, clone ou baixe o repositório e abra `index.html` diretamente. Nenhum servidor, instalação de dependências ou cadastro é necessário.
3. Explore as etapas, altere dimensões e configurações e consulte as fontes originais. O Scientific Replay consulta dados históricos; não executa as linguagens nem gera novas medições.

## Proveniência e interpretação dos resultados

- [Repositório acadêmico original](https://github.com/Lucas-Sperotto/matrix-multiplication-benchmark)
- [CSV e manifesto da sessão experimental](https://github.com/Lucas-Sperotto/matrix-multiplication-benchmark/tree/1a4c4e7927cb8d524d198a7c7b962eee5d38181b/out/teste_thassio_final)
- [Script da revisão indicada no manifesto](https://github.com/Lucas-Sperotto/matrix-multiplication-benchmark/blob/6cf7c2534d7de638891d5b26433f6d3454f2ab8d/run_all.sh)
- [Proveniência local e ressalvas](src/assets/replay/SOURCE.md)

Os nove CSVs locais e os dados embutidos foram comparados aos originais. TCS é exibido em segundos; TAM e TDM, em milissegundos, quando medidos. As diferenças de TCS e TAM entre gráficos e registros originais limitam-se ao arredondamento da monografia. As curvas interpoladas são representações visuais, não medições adicionais.

O estudo compara implementações concretas em uma sessão WSL 2. Não estabelece uma hierarquia universal de linguagens, não isola causalmente compiladores ou modelos de memória e não permite testes de significância sem os tempos individuais. Os comandos do replay representam o script e os parâmetros documentados, não o histórico literal do terminal. O manifesto informa uma revisão de código, sem comprovar que a árvore de trabalho estava limpa. O relatório original contém uma identificação inconsistente da versão do Windows hospedeiro; a ressalva está documentada sem modificar os artefatos originais.

## Transparência, créditos e privacidade

A plataforma de apresentação foi desenvolvida com assistência de IA generativa, incluindo apoio à implementação, revisão de interface e documentação. Isso não substitui os créditos do estudo-base, a autoria acadêmica, as fontes originais ou as exigências institucionais de declaração de uso de ferramentas na monografia. Não se atribui à plataforma a produção das medições históricas. Os pseudocódigos são ilustrações didáticas.

A edição pública reduz informações pessoais não necessárias à pesquisa. Os retratos atuais são apresentados exclusivamente no contexto acadêmico; as permissões de reutilização das imagens são distintas das do software. A autorização individual de republicação não foi verificada independentemente nesta revisão. Não há formulário de coleta de dados ou telemetria própria na aplicação; o serviço de hospedagem está sujeito às políticas do GitHub.

## Reutilização e citação

Consulte [CITACAO.md](CITACAO.md) para atribuição da plataforma, da monografia e do benchmark original. A licença MIT do código e documentação originais está preservada em [src/assets/replay/LICENSE.txt](src/assets/replay/LICENSE.txt). Ela não licencia automaticamente o Matrix Lab ou fotografias de terceiros. Veja [LICENSE.md](LICENSE.md).

## Desenvolvimento e validação

O código da aplicação é HTML, CSS e JavaScript. O fluxo GitHub Actions verifica a sintaxe, os dados científicos, a navegação e os layouts desktop/mobile antes de publicar. Os scripts de sincronização Windows em `Sync/` são ferramentas opcionais de manutenção legadas da defesa, não são necessários à consulta pública e não integram o site publicado. A descrição do desenvolvimento está em [CHANGELOG.md](CHANGELOG.md).
