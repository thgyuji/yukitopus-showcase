(function () {
  "use strict";

  // 1. Abas de exemplos de uso (acessíveis por teclado)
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

  // 2. Lightbox acessível para as 4 capturas reais
  var screens = [
    {
      src: "assets/screenshots/01-inicio.png",
      title: "01 · Tela inicial limpa",
      caption: "Atalhos rápidos para começar tarefas em um toque e barra de comando ao alcance do polegar."
    },
    {
      src: "assets/screenshots/02-onboarding-conversa.png",
      title: "02 · Perfil criado em conversa",
      caption: "Configuração inicial leve em formato de bate-papo, com confirmação imediata de perfil salvo."
    },
    {
      src: "assets/screenshots/03-chat-temporario.png",
      title: "03 · Chat temporário de 24 horas",
      caption: "Faixa âmbar visível o tempo todo lembrando que a sessão não guarda memórias e oferece apagar na hora."
    },
    {
      src: "assets/screenshots/04-organizacao-drawer.png",
      title: "04 · Tudo separado e fácil de achar",
      caption: "Abas distintas para conversas fixas e temporárias, com contagem regressiva e limpeza em um toque."
    }
  ];

  var triggers = Array.prototype.slice.call(document.querySelectorAll(".screen-trigger"));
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
