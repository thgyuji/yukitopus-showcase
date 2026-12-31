<p align="center">
  <img src="docs/assets/branding/lockup-dark.svg" alt="Yukitopus — YuLiNi Labs" width="380" />
</p>

<h3 align="center">Um assistente pessoal que acompanha o seu contexto no celular — com segurança e controle real.</h3>

<p align="center">
  <strong>YuLiNi Labs</strong> · Android · Em preparação para a Google Play Store
</p>

<p align="center">
  <a href="https://thgyuji.github.io/yukitopus-showcase/"><strong>Abrir página do produto</strong></a> ·
  <a href="#sete-situações-no-dia-a-dia">Casos de uso</a> ·
  <a href="#exemplos-de-tarefas">Exemplos de tarefas</a> ·
  <a href="#quatro-modos-para-momentos-diferentes">Modos</a> ·
  <a href="#flowguard-e-validações">FlowGuard &amp; Validações</a> ·
  <a href="#o-aplicativo-por-dentro">Telas</a>
</p>

---

O **Yukitopus** é um assistente pessoal privado para Android feito para uso real no dia a dia: o primeiro acesso configura só o básico em uma conversa rápida e, a partir daí, ele mantém um **contexto vivo das suas conversas e projetos**, organiza memórias e rotinas no **Palácio de Memórias** interativo, lê seus documentos e planilhas autorizados, divide tarefas grandes em paralelo, exibe seus gastos em tempo real e pede sua aprovação explícita com o **FlowGuard** antes de ações sensíveis.

## Sete situações no dia a dia

1. **Início leve, memória viva**
   No primeiro acesso você define nome, idioma e estilo conversando (sem formulários longos). A partir daí, o **Yuki Agent** resume e acompanha automaticamente o contexto das suas conversas recentes para não repetir perguntas básicas.

2. **Retome temas antigos sob demanda**
   Mesmo com dezenas de conversas acumuladas, um índice compacto ajuda a encontrar decisões antigas por tema — sem sobrecarregar cada pergunta e avisando quando uma anotação pode estar desatualizada.

3. **PDFs, planilhas e pastas no celular**
   Autorize apenas a pasta que quiser compartilhar. Extraia cláusulas de contratos, cruze dados de planilhas e salve resumos estruturados diretamente no aparelho, sem copiar e colar entre aplicativos.

4. **Projetos grandes em paralelo**
   Quando a entrega exige pesquisar, comparar números e revisar opções ao mesmo tempo, o modo **Orquestrador** planeja, distribui tarefas estruturadas para até quatro frentes em paralelo e entrega o resultado consolidado.

5. **Ajuste sem interromper**
   Lembrou de um critério novo enquanto uma tarefa ainda está rodando? Envie a mensagem normalmente: ela entra na fila organizada do turno atual e é aplicada assim que a etapa em andamento termina, sem cancelar nem refazer o que já foi feito.

6. **Palácio de Memórias interativo**
   Visualize e organize tudo o que o assistente lembra em um mapa interativo (e em lista), com física leve ao arrastar, filtros por frente de uso e distinção clara entre ligações manuais e automáticas — tudo editável, exportável e removível.

7. **Chat temporário de 24 horas**
   Para rascunhos confidenciais ou dúvidas avulsas fora do seu contexto pessoal, abra um **Chat temporário**: ele não usa seu perfil, não salva memórias, usa roteamento **ZDR + TEE** por padrão e desaparece automaticamente após **24 horas** (ou na hora, com um toque).

## Exemplos de tarefas

| Categoria | Exemplo de pedido | Modo indicado | Entrega prática |
| :--- | :--- | :--- | :--- |
| **E-mails e mensagens** | "Deixe este e-mail de proposta mais direto em 4 linhas, mantendo tom cordial." | `Normal` | Texto pronto para enviar, destacando escopo, prazo e próximo passo. |
| **PDFs e contratos** | "Leia `contrato_fornecedor_2026.pdf` e liste prazos, multas e data de reajuste." | `Normal` | Resumo objetivo com cláusulas críticas e alertas de vencimento. |
| **Planilhas e finanças** | "Cruze `vendas_q4.csv` com a meta trimestral e aponte desvios." | `Normal` | Quadro comparativo enxuto com desvios reais e recomendação de ação. |
| **Comparação complexa** | "Compare duas propostas na pasta, cheque custo anual e riscos de prazo." | `Orquestrador` | Análise paralela revisada em um único relatório comparativo. |
| **Resgate de contexto** | "O que combinamos sobre o lançamento do site na semana passada?" | `Yuki Agent` | Recuperação sob demanda das decisões salvas, com aviso se algo for antigo. |
| **Organização de rotina** | "Transforme este projeto em etapas semanais usando meu checklist de entrega." | `Yuki Agent` | Plano claro em passos curtos seguindo suas preferências aprendidas. |
| **Rascunho confidencial** | "Aponte os 3 pontos sensíveis desta proposta sem salvar no histórico." | `Temporário (24 h)` | Revisão isolada, sem memórias, com ZDR + TEE e expiração automática. |
| **Controle de gastos** | "Quanto gastei nos últimos 7 dias e qual modo reaproveitou mais contexto?" | `Painel de uso` | Total gasto, tokens processados e gráfico de cache filtrados por período e modo. |

## Quatro modos para momentos diferentes

| Modo | Quando usar | Contexto e memória | Resultado para você |
| :--- | :--- | :--- | :--- |
| **Yuki Agent** | Dia a dia, ideias, planejamento e decisões que pedem alinhamento rápido. | Perfil inicial, **contexto vivo compactado entre sessões** e busca sob demanda por tema. | Continuidade natural sem repetir o óbvio a cada nova conversa. |
| **Normal** | Execução objetiva sobre arquivos, textos, planilhas e rotinas. | Foco na tarefa atual com contexto operacional enxuto e acesso às pastas autorizadas. | Entrega rápida e completa, sem etapas extras. |
| **Orquestrador** | Projetos amplos que pedem pesquisa, análise e revisão ao mesmo tempo. | Um líder planeja, coordena até **4 frentes em paralelo** e revisa o resultado. | Visão consolidada em menos tempo, sem juntar partes à mão. |
| **Chat temporário (24 h)** | Rascunhos confidenciais, dúvidas pontuais ou testes fora do seu contexto. | Sem perfil, sem memórias, fora do histórico e com **ZDR + TEE** por padrão. | Privacidade imediata com limpeza automática após 24 horas ou em um toque. |

## FlowGuard e validações

**FlowGuard** é a proteção integrada do Yukitopus para evitar vazamentos e alterações indesejadas: quando uma conversa lê informações privadas ou conteúdo externo, ele acompanha o risco em tempo real e pausa ações sensíveis até a sua aprovação explícita — mostrando nível de risco, backup automático, prévia literal do arquivo ou conteúdo e opção de pedir uma explicação simples antes de escolher entre **Negar** ou **Permitir agora**.

Resultados verificados na versão **`v4.7.0`** (sem expor detalhes internos de implementação):

| Verificação | Resultado medido | Escopo |
| :--- | :--- | :--- |
| Suíte automatizada de regressão | **`11/11 PASS`** | Lógica, testes reais no Android 15, integração local, física visual e build otimizado |
| Testes unitários automatizados | **`178/178 PASS`** | Zero falhas, zero erros e zero itens pulados |
| Testes executados no Android 15 | **`31/31 PASS`** | Persistência, migrações, busca por tema, painel de uso e isolamento temporário |
| Reaproveitamento de contexto | **`75%–96% cache`** | Economia consistente em conversas contínuas sem perda de qualidade |
| Abertura a frio e tamanho | **`558 ms · 9,48 MiB`** | Build otimizado no Android 15, leve mesmo em aparelhos modestos |
| Estabilidade | **Zero crashes** | Baterias automatizadas e validações de uso |

## O aplicativo por dentro

| 01 · Tela inicial limpa | 02 · Quatro modos em um toque | 03 · Perfil inicial em conversa |
| :---: | :---: | :---: |
| <img src="docs/assets/screenshots/01-inicio.png" alt="Tela inicial do Yukitopus com atalhos rápidos e contador de rotinas e memórias" width="230" /> | <img src="docs/assets/screenshots/02-modos-execucao.png" alt="Seletor de modos exibindo Yuki Agent, Normal, Orquestrador e Chat temporário 24h" width="230" /> | <img src="docs/assets/screenshots/03-onboarding-conversa.png" alt="Conversa inicial configurando o básico do perfil com confirmação imediata" width="230" /> |

| 04 · Entrega limpa com tabela | 05 · Palácio de Memórias | 06 · Painel de uso e custo |
| :---: | :---: | :---: |
| <img src="docs/assets/screenshots/04-execucao-estruturada.png" alt="Conversa no modo Orquestrador com quatro ações concluídas e tabela comparativa" width="230" /> | <img src="docs/assets/screenshots/05-palacio-memorias.png" alt="Mapa visual interativo do Palácio de Memórias com filtros e conexões" width="230" /> | <img src="docs/assets/screenshots/06-consumo-openrouter.png" alt="Painel de uso e custo OpenRouter com filtros por período, modo e modelo e gráfico diário" width="230" /> |

| 07 · Chat temporário (24 h) | 08 · Tudo separado e visível | 09 · FlowGuard em ação |
| :---: | :---: | :---: |
| <img src="docs/assets/screenshots/07-chat-temporario.png" alt="Chat temporário com faixa âmbar de ZDR + TEE e expiração em 23 horas" width="230" /> | <img src="docs/assets/screenshots/08-organizacao-drawer.png" alt="Menu lateral com conversas por modo, aba de temporários, Palácio de Memórias e cofre protegido" width="230" /> | <img src="docs/assets/screenshots/09-flowguard-aprovacao.png" alt="Cartão de aprovação FlowGuard com risco médio, prévia do arquivo e botões Negar e Permitir agora" width="230" /> |

## Privacidade, controle e transparência

- **Dados no seu aparelho:** conversas, preferências, memórias e arquivos autorizados permanecem no dispositivo, sem conta obrigatória em servidor próprio.
- **Você aprova antes de agir:** ações sensíveis param com o **FlowGuard** e mostram exatamente o que será alterado antes de executar.
- **Sua chave, seu painel de gasto:** conecte sua própria chave OpenRouter e filtre gastos, tokens e economia de cache por período, modo e modelo.
- **Leve e responsivo:** animações contidas, build enxuto (`9,48 MiB`) e abertura em `~0,56 s` para boa fluidez até em celulares modestos.

## O que vem por aí

- **Lançamento na Google Play Store:** etapa final de preparação para disponibilizar o aplicativo Android ao público.
- **Versão desktop (futuro):** ampliar o Yukitopus para o computador mantendo seu contexto, memórias e organização portáveis.

## Sobre este repositório

Esta é a vitrine pública e a página estática do produto em [`docs/`](docs/), pronta para o GitHub Pages e desenhada para servir como base direta da página do **Yukitopus** no site da **YuLiNi Labs**. O aplicativo é software proprietário; veja [NOTICE.md](NOTICE.md).
