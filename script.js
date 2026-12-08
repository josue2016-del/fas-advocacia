/* FAS Advocacia — interações (vanilla JS, sem dependências) */
(function () {
  "use strict";

  /* =========================================================
     CONFIG — SUBSTITUIR PELOS DADOS REAIS DA ADVOGADA
     ========================================================= */
  var CONFIG = {
    whatsapp: "5500000000000", // placeholder: +55 (00) 00000-0000
    email: "contato@fasadvocacia.com.br"
  };

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Ano no rodapé ---------- */
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());

  /* ---------- Links de WhatsApp centralizados ---------- */
  document.querySelectorAll("[data-wa-link]").forEach(function (link) {
    link.href = "https://wa.me/" + CONFIG.whatsapp;
  });

  /* =========================================================
     MENU MOBILE
     ========================================================= */
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("menu-mobile");

  function setMenu(open) {
    if (!toggle || !menu) return;
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    toggle.querySelector("svg path").setAttribute(
      "d",
      open ? "M18 6 6 18M6 6l12 12" : "M4 7h16M4 12h16M4 17h16"
    );
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(menu.hidden);
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !menu.hidden) {
        setMenu(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860 && !menu.hidden) setMenu(false);
    });
  }

  /* =========================================================
     HEADER AO ROLAR
     ========================================================= */
  var header = document.querySelector(".site-header");
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("is-scrolled", y > 24);

      var portrait = document.getElementById("portrait");
      if (portrait && !reducedMotion.matches && window.innerWidth > 860 && y < window.innerHeight * 1.2) {
        portrait.style.setProperty("--parallax", (y * 0.045).toFixed(1) + "px");
      }
      ticking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* =========================================================
     REVEAL ON SCROLL
     ========================================================= */
  var reveals = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  reducedMotion.addEventListener("change", function (event) {
    if (event.matches) {
      reveals.forEach(function (el) { el.classList.add("is-visible"); });
      var portrait = document.getElementById("portrait");
      if (portrait) portrait.style.removeProperty("--parallax");
    }
  });

  /* =========================================================
     NAVEGAÇÃO ATIVA
     ========================================================= */
  var navLinks = document.querySelectorAll('.nav-desktop a[href^="#"]');
  var sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window && sections.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = "#" + entry.target.id;
        navLinks.forEach(function (link) {
          link.classList.toggle("is-active", link.getAttribute("href") === id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach(function (section) { navObserver.observe(section); });
  }

  /* =========================================================
     LUZ DOURADA QUE SEGUE O MOUSE NOS CARDS
     ========================================================= */
  if (!reducedMotion.matches && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".card").forEach(function (card) {
      var frame = null;
      card.addEventListener("mousemove", function (event) {
        if (frame) return;
        frame = window.requestAnimationFrame(function () {
          var rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", (event.clientX - rect.left).toFixed(1) + "px");
          card.style.setProperty("--my", (event.clientY - rect.top).toFixed(1) + "px");
          frame = null;
        });
      });
      card.addEventListener("mouseleave", function () {
        card.style.removeProperty("--mx");
        card.style.removeProperty("--my");
      });
    });
  }

  /* =========================================================
     FORMULÁRIO → WHATSAPP
     ========================================================= */
  var form = document.getElementById("form-contato");
  if (!form) return;

  var status = document.getElementById("form-status");

  var rules = {
    nome: function (v) { return v.trim().length >= 2 || "Informe seu nome."; },
    telefone: function (v) {
      var digits = v.replace(/\D/g, "");
      return (digits.length >= 10 && digits.length <= 11) || "Informe um telefone válido com DDD.";
    },
    email: function (v) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Informe um e-mail válido.";
    },
    area: function (v) { return v !== "" || "Selecione uma área de interesse."; },
    mensagem: function (v) { return v.trim().length >= 10 || "Descreva sua situação em pelo menos 10 caracteres."; },
    consent: function (v, el) { return el.checked || "É necessário concordar para seguir com o contato."; }
  };

  function showError(name, message) {
    var input = form.elements[name];
    var slot = form.querySelector('[data-error-for="' + name + '"]');
    if (slot) slot.textContent = message || "";
    if (input) {
      if (message) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }
  }

  Object.keys(rules).forEach(function (name) {
    var input = form.elements[name];
    if (!input) return;
    var eventName = input.type === "checkbox" || input.tagName === "SELECT" ? "change" : "blur";
    input.addEventListener(eventName, function () {
      var result = rules[name](input.value || "", input);
      showError(name, result === true ? "" : result);
    });
    input.addEventListener("input", function () {
      if (input.hasAttribute("aria-invalid")) showError(name, "");
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    status.textContent = "";

    // Honeypot: se preenchido, aborta silenciosamente
    if (form.elements.empresa && form.elements.empresa.value.trim() !== "") return;

    var firstError = null;
    Object.keys(rules).forEach(function (name) {
      var input = form.elements[name];
      var result = rules[name](input.value || "", input);
      var message = result === true ? "" : result;
      showError(name, message);
      if (message && !firstError) firstError = input;
    });

    if (firstError) {
      status.textContent = "Revise os campos destacados antes de continuar.";
      firstError.focus();
      return;
    }

    var nome = form.elements.nome.value.trim();
    var mensagem = [
      "Olá, Fabiana.",
      "",
      "Solicitação de atendimento via site FAS Advocacia",
      "",
      "Nome: " + nome,
      "Telefone: " + form.elements.telefone.value.trim(),
      "E-mail: " + form.elements.email.value.trim(),
      "Área de interesse: " + form.elements.area.value,
      "",
      "Mensagem:",
      form.elements.mensagem.value.trim()
    ].join("\n");

    var url = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(mensagem);
    window.open(url, "_blank", "noopener,noreferrer");
    status.textContent = "Mensagem pronta. Se o WhatsApp não abriu, use o botão flutuante para continuar.";
  });
})();
