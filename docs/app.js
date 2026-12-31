(function () {
  "use strict";

  // 1. Abas de casos de uso (acessíveis por teclado)
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('[role="tabpanel"]'));

  function activateTab(tab) {
    var targetId = tab.getAttribute("aria-controls");
    tabs.forEach(function (item) {
      var selected = item === tab;
      item.setAttribute("aria-selected", selected ? "true" : "false");
      item.setAttribute("tabindex", selected ? "0" : "-1");
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.id !== targetId;
    });
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      activateTab(tab);
    });
    tab.addEventListener("keydown", function (event) {
      var nextIndex = null;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      if (event.key === "ArrowUp" || event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;
      if (nextIndex !== null) {
        event.preventDefault();
        tabs[nextIndex].focus();
        activateTab(tabs[nextIndex]);
      }
    });
  });

  // 2. Lightbox acessível para as 9 capturas reais do aplicativo
  var screens = [
    {
      src: "assets/screenshots/01-inicio.png",
      title: "01 · Tela inicial limpa",
      caption: "Atalhos rápidos para começar em um toque e barra de comando pensada para o polegar."
    },
    {
      src: "assets/screenshots/02-modos-execucao.png",
      title: "02 · Escolha do modo em um toque",
      caption: "Yuki Agent, Normal, Orquestrador e Chat temporário de 24 h com ZDR + TEE por padrão."
    },
    {
      src: "assets/screenshots/03-onboarding-conversa.png",
      title: "03 · Perfil inicial em conversa",
      caption: "Sem formulários longos: uma troca rápida define o básico e confirma o salvamento na hora."
    },
    {
      src: "assets/screenshots/04-execucao-estruturada.png",
      title: "04 · Entrega limpa com tabela",
      caption: "Quatro ações recolhidas em um resumo discreto e quadro comparativo legível na tela do celular."
    },
    {
      src: "assets/screenshots/05-palacio-memorias.png",
      title: "05 · Palácio de Memórias",
      caption: "Mapa visual interativo e lista das suas memórias e rotinas, com filtros e ligações manuais ou automáticas."
    },
    {
      src: "assets/screenshots/06-consumo-openrouter.png",
      title: "06 · Painel de uso e custo",
      caption: "Filtros por período, modo e modelo com total gasto, tokens processados e gráfico de economia de cache."
    },
    {
      src: "assets/screenshots/07-chat-temporario.png",
      title: "07 · Chat temporário de 24 h",
      caption: "Faixa âmbar permanente avisando sobre ZDR + TEE, ausência de memórias e expiração automática."
    },
    {
      src: "assets/screenshots/08-organizacao-drawer.png",
      title: "08 · Tudo separado e visível",
      caption: "Conversas identificadas por modo, aba própria para temporários, Palácio de Memórias e cofre protegido."
    },
    {
      src: "assets/screenshots/09-flowguard-aprovacao.png",
      title: "09 · Aprovação FlowGuard em tempo real",
      caption: "Revisão de risco, backup automático, prévia exata do conteúdo e escolha direta entre Negar e Permitir agora."
    }
  ];

  var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-index]"));
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightbox-img");
  var lbTitle = document.getElementById("lightbox-title");
  var lbCaption = document.getElementById("lightbox-caption");
  var lbPrev = document.getElementById("lb-prev");
  var lbNext = document.getElementById("lb-next");
  var lbClose = document.getElementById("lb-close");
  var currentIndex = 0;
  var lastFocused = null;

  function renderSlide(index) {
    currentIndex = (index + screens.length) % screens.length;
    var slide = screens[currentIndex];
    lbImg.src = slide.src;
    lbImg.alt = slide.title + " — " + slide.caption;
    lbTitle.textContent = slide.title;
    lbCaption.textContent = slide.caption;
  }

  function openLightbox(index) {
    lastFocused = document.activeElement;
    renderSlide(index);
    lightbox.hidden = false;
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  if (lightbox && triggers.length) {
    triggers.forEach(function (btn) {
      btn.addEventListener("click", function () {
        openLightbox(parseInt(btn.getAttribute("data-index"), 10) || 0);
      });
    });
    lbClose.addEventListener("click", closeLightbox);
    lbPrev.addEventListener("click", function () { renderSlide(currentIndex - 1); });
    lbNext.addEventListener("click", function () { renderSlide(currentIndex + 1); });
    Array.prototype.slice.call(document.querySelectorAll("[data-close-lightbox]")).forEach(function (el) {
      el.addEventListener("click", closeLightbox);
    });
    document.addEventListener("keydown", function (event) {
      if (lightbox.hidden) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") renderSlide(currentIndex - 1);
      if (event.key === "ArrowRight") renderSlide(currentIndex + 1);
    });
  }
})();
