<p align="center">
  <img src="docs/assets/branding/lockup-dark.svg" alt="Yukitopus — YuLiNi Labs" width="380" />
</p>

<h3 align="center">Um assistente pessoal que acompanha o seu contexto no celular — com segurança e controle real.</h3>

<p align="center">
  <strong>YuLiNi Labs</strong> · Android · Em preparação para a Google Play Store
</p>

<p align="center">
  <a href="https://thgyuji.github.io/yukitopus-showcase/"><strong>Abrir página do produto</strong></a> ·
  <a href="#para-que-serve-no-dia-a-dia">Exemplos de uso</a> ·
  <a href="#quatro-modos-para-momentos-diferentes">Modos</a> ·
  <a href="#flowguard-e-validacoes">FlowGuard &amp; Validações</a> ·
  <a href="#o-aplicativo-por-dentro">Telas</a>
</p>

---

O **Yukitopus** é um assistente pessoal para Android pensado para o dia a dia: o primeiro acesso configura só o básico em uma conversa rápida e, a partir daí, ele mantém um **contexto vivo das suas conversas e projetos**, organiza seu acervo por temas para resgatar decisões antigas só quando necessário, trabalha com seus arquivos e divide tarefas grandes em paralelo — sempre com você no comando antes de ações sensíveis.

## Para que serve no dia a dia

1. **Primeiro acesso leve, aprendizado contínuo**
   No início você configura apenas o básico conversando (sem formulários longos). Conforme usa o aplicativo, o **Yuki** mantém e compacta automaticamente o contexto das suas conversas recentes para não perguntar o óbvio toda vez.

2. **Acervo organizado por temas e palavras-chave**
   Em vez de jogar todo o passado na tela ou esquecer anotações antigas, o aplicativo mantém um índice leve dos temas já discutidos, das suas memórias e das suas rotinas — buscando detalhes sob demanda e sinalizando quando algo pode estar desatualizado.

3. **Arquivos e documentos direto no celular**
   Autorize apenas a pasta que você quer compartilhar. Peça para resumir um PDF, revisar uma planilha, localizar trechos em anotações ou organizar arquivos sem sair do aplicativo.

4. **Pedidos grandes resolvidos em paralelo**
   Quando a tarefa envolve pesquisa, comparação e síntese ao mesmo tempo, o modo **Orquestrador** divide o trabalho entre frentes paralelas e entrega uma resposta consolidada.

5. **Privacidade temporária de 24 horas**
   Para consultas avulsas ou rascunhos fora do seu contexto pessoal, abra um **Chat Temporário**: ele não usa seu perfil, não entra no histórico nem nas memórias e se apaga automaticamente em **24 horas** (ou na hora, com um toque).

## Quatro modos para momentos diferentes

| Modo | Quando usar | Contexto e memória | Resultado para você |
| :--- | :--- | :--- | :--- |
| **Yuki** | Dia a dia, ideias, planejamento e decisões em que vale conversar antes de agir. | Perfil inicial, **contexto vivo compactado entre sessões** e consulta sob demanda ao acervo indexado. | Continuidade natural sem repetir o óbvio em cada nova conversa. |
| **Kyro Core (Direto)** | Execução objetiva sobre seus arquivos, documentos e rotinas. | Contexto operacional enxuto das frentes ativas e acesso ao índice quando precisa. | Ação rápida e direta do pedido à entrega. |
| **Orquestrador (Equipe)** | Projetos maiores com pesquisa, análise e revisão ao mesmo tempo. | Coordena uma equipe dedicada seguindo o fluxo que você definiu. | Entregas completas consolidadas em um só lugar. |
| **Modo Temporário (24 h)** | Perguntas avulsas, rascunhos rápidos ou conversas sem histórico. | Nenhum perfil, nenhum contexto anterior e nenhuma memória salva. | Privacidade imediata com limpeza automática após 24 horas. |

## FlowGuard e validações

**FlowGuard** é a proteção integrada do Yukitopus para evitar vazamentos acidentais: quando uma conversa lê informações privadas ou conteúdo vindo de fora, ele acompanha esse risco em tempo real e pede sua confirmação explícita antes de ações sensíveis — sem interromper o uso normal.

Para quem avalia a solidez técnica do produto (sem expor detalhes internos de implementação):

| Verificação | Resultado medido | Escopo |
| :--- | :--- | :--- |
| Suíte automatizada em 3 camadas | **`12/12 PASS`** | Lógica/motor, testes reais no Android 15, integração local e build otimizado |
| Testes unitários automatizados | **`144/144 PASS`** | Zero falhas, zero erros e zero itens pulados |
| Testes executados no Android 15 | **`22/22 PASS`** | Persistência, migrações, índice local e isolamento de sessões temporárias |
| Abertura a frio (build otimizado) | **`~0,5 s` (`538 ms`)** | Android 15 em emulador |
| Estabilidade | **Zero crashes** | Baterias automatizadas e validações de uso |

## O aplicativo por dentro

| Tela inicial limpa | Perfil básico em conversa |
| :---: | :---: |
| <img src="docs/assets/screenshots/01-inicio.png" alt="Tela inicial do Yukitopus com atalhos rápidos e barra de comando inferior" width="250" /> | <img src="docs/assets/screenshots/02-onboarding-conversa.png" alt="Conversa inicial configurando o básico do perfil automaticamente" width="250" /> |

| Chat temporário (24 h) | Conversas e temporários organizados |
| :---: | :---: |
| <img src="docs/assets/screenshots/03-chat-temporario.png" alt="Tela de chat temporário com faixa âmbar de expiração automática em 24 horas" width="250" /> | <img src="docs/assets/screenshots/04-organizacao-drawer.png" alt="Menu lateral separando conversas fixas e chats temporários com contagem regressiva" width="250" /> |

## Privacidade, controle e transparência

- **Dados no seu aparelho:** conversas, preferências e arquivos autorizados ficam no dispositivo, sem conta obrigatória em servidor próprio.
- **Você aprova antes de agir:** ações sensíveis param com o **FlowGuard** e aguardam sua confirmação clara.
- **Sua chave, seu controle de gasto:** conecte sua própria chave OpenRouter e acompanhe em tempo real quanto cada conversa custou.
- **Leve e fluido no dia a dia:** abertura rápida e leitura limpa mesmo em aparelhos modestos.

## O que vem por aí

- **Lançamento na Google Play Store:** preparação final para disponibilizar o aplicativo Android ao público.
- **Espaço visual de memórias e rotinas:** visualizar conexões entre suas anotações e escolher o que cada frente pode consultar.
- **Versão desktop (futuro):** ampliar o Yukitopus para o computador mantendo seu contexto e organização portáveis.

## Sobre este repositório

Esta é a vitrine pública e a página estática do produto em [`docs/`](docs/), pronta para o GitHub Pages e reutilizável no site da **YuLiNi Labs**. O aplicativo **Yukitopus** é software proprietário; veja [NOTICE.md](NOTICE.md).
