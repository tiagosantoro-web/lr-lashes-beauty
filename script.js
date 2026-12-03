/* =========================================================
   L&R LASHES & BEAUTY — script
   Isolado numa função (sem variáveis globais), seguro para o GreatPages.
   1. Configuração (edite aqui)  2. WhatsApp  3. Mapa, Instagram, nota
   4. Depoimentos  5. Curso  6. Horários e status  7. Menu e cabeçalho
   8. Lightbox  9. Formulário  10. Animações  11. Botão flutuante
   ========================================================= */
(function () {
  "use strict";

  /* ---------- 1. Configuração ---------- */
  var lrConfig = {
    // WhatsApp: DDI 55 + DDD + número, só dígitos.
    whatsappNumber: "5511971289319",

    // Mensagens que já abrem escritas. {servico} é trocado pelo serviço do cartão.
    messages: {
      geral: "Olá, Leandra! Conheci seu trabalho pelo site e gostaria de mais informações.",
      agendar: "Olá, Leandra! Conheci seu trabalho pelo site e gostaria de agendar um horário.",
      servico: "Olá, Leandra! Conheci seu trabalho pelo site e gostaria de consultar a disponibilidade para {servico}.",
      estilos: "Olá, Leandra! Conheci seu trabalho pelo site e gostaria de saber quais estilos de extensão de cílios você faz.",
      leandra: "Olá, Leandra! Conheci seu trabalho pelo site e gostaria de conversar sobre o melhor procedimento para mim.",
      curso: "Olá! Conheci o trabalho da Leandra pelo site e gostaria de receber informações sobre os cursos de extensão de cílios.",
    },

    // Instagram profissional (sem @), conferido na ficha do Google em 03/12/2026.
    instagram: "leandra_lashbeauty",

    // Ficha oficial no Google Maps.
    mapsUrl: "https://www.google.com/maps/place/L%26R+Lashes+%26+Beauty/@-23.5943492,-46.8645158,17z/data=!3m1!4b1!4m6!3m5!1s0x94cfab44c9e381e9:0xb5051ef2a8774763!8m2!3d-23.5943492!4d-46.8645158!16s%2Fg%2F11v3h4dpfm?hl=pt-BR",
    latitude: -23.5943492,
    longitude: -46.8645158,

    // Nota do Google (5,0 conferida em 03/12/2026; total informado no briefing).
    googleRating: { nota: "5,0", total: 50 },

    // Horários: [dia da semana 0=domingo..6=sábado] = [abre, fecha] em horas. null = fechado.
    horarios: { 0: null, 1: [7, 18], 2: [7, 18], 3: [7, 18], 4: [7, 18], 5: [7, 18], 6: [7, 17] },

    // Depoimentos REAIS, com o texto original e autorização. Ex.:
    // { texto: "Amei o resultado, ficou super natural!", autor: "Nome S.", servico: "Extensão de cílios" }
    depoimentos: [],

    // Curso: preencha só com informações confirmadas pela Leandra. null = "Informações pelo WhatsApp".
    curso: {
      modalidade: null,      // ex.: "Presencial, no estúdio"
      cargaHoraria: null,    // ex.: "16 horas"
      certificado: null,     // ex.: "Certificado de conclusão"
      material: null,        // ex.: "Kit inicial incluso"
      conteudo: [],          // ex.: ["Biossegurança", "Mapeamento", "Prática em modelo"]
      depoimentoAluna: null, // ex.: { texto: "...", autor: "Nome S." } (texto original da avaliação)
    },
  };

  var page = document.querySelector(".lr-page");
  if (!page) return;
  var $ = function (sel) { return page.querySelector(sel); };
  var $$ = function (sel) { return Array.prototype.slice.call(page.querySelectorAll(sel)); };

  /* ---------- 2. WhatsApp ---------- */
  function waUrl(texto) {
    return "https://api.whatsapp.com/send?phone=" + lrConfig.whatsappNumber + "&text=" + encodeURIComponent(texto);
  }
  $$("[data-lr-wa]").forEach(function (link) {
    var texto = lrConfig.messages[link.getAttribute("data-lr-wa")] || lrConfig.messages.geral;
    var servico = link.getAttribute("data-lr-servico");
    if (servico) texto = texto.replace("{servico}", servico);
    link.href = waUrl(texto);
    link.target = "_blank";
    link.rel = "noopener";
  });

  /* ---------- 3. Mapa, Instagram e nota ---------- */
  $$("[data-lr-maps-link]").forEach(function (a) { a.href = lrConfig.mapsUrl; });
  $$("[data-lr-route-link]").forEach(function (a) {
    a.href = "https://www.google.com/maps/dir/?api=1&destination=" + lrConfig.latitude + "," + lrConfig.longitude;
  });
  var mapa = $("[data-lr-map-src]");
  if (mapa) mapa.src = "https://maps.google.com/maps?q=" + lrConfig.latitude + "," + lrConfig.longitude + "&z=16&output=embed";

  $$("[data-lr-instagram-link]").forEach(function (a) { a.href = "https://www.instagram.com/" + lrConfig.instagram + "/"; });
  $$("[data-lr-instagram-handle]").forEach(function (s) { s.textContent = "@" + lrConfig.instagram; });

  if (lrConfig.googleRating) {
    $$("[data-lr-rating-value]").forEach(function (el) { el.textContent = lrConfig.googleRating.nota; });
    $$("[data-lr-rating-total]").forEach(function (el) { el.textContent = lrConfig.googleRating.total; });
  }
  $$("[data-lr-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- 4. Depoimentos ---------- */
  if (lrConfig.depoimentos.length) {
    var caixa = $("[data-lr-testimonials]");
    lrConfig.depoimentos.forEach(function (d) {
      var fig = document.createElement("figure");
      fig.className = "lr-testimonial";
      var q = document.createElement("blockquote");
      q.textContent = "“" + d.texto + "”";
      var cap = document.createElement("figcaption");
      cap.textContent = d.servico ? d.autor + " · " + d.servico : d.autor;
      fig.appendChild(q);
      fig.appendChild(cap);
      caixa.appendChild(fig);
    });
    caixa.hidden = false;
    $("[data-lr-testimonials-empty]").hidden = true;
  }

  /* ---------- 5. Curso ---------- */
  var info = $("[data-lr-course-info]");
  if (info) {
    [["Modalidade", "modalidade"], ["Carga horária", "cargaHoraria"], ["Certificado", "certificado"], ["Material", "material"]].forEach(function (par) {
      var bloco = document.createElement("div");
      var dt = document.createElement("dt");
      dt.textContent = par[0];
      var dd = document.createElement("dd");
      var valor = lrConfig.curso[par[1]];
      dd.textContent = valor || "Informações pelo WhatsApp";
      if (!valor) dd.className = "is-pending";
      bloco.appendChild(dt);
      bloco.appendChild(dd);
      info.appendChild(bloco);
    });
  }
  if (lrConfig.curso.conteudo.length) {
    var lista = $("[data-lr-course-program-list]");
    lrConfig.curso.conteudo.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      lista.appendChild(li);
    });
    $("[data-lr-course-program]").hidden = false;
  }
  if (lrConfig.curso.depoimentoAluna) {
    $("[data-lr-student-quote]").textContent = "“" + lrConfig.curso.depoimentoAluna.texto + "”";
    $("[data-lr-student-name]").textContent = lrConfig.curso.depoimentoAluna.autor + " · aluna do curso";
  }

  /* ---------- 6. Horários e status (horário de Brasília) ---------- */
  (function () {
    var agora;
    try {
      var partes = new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
      var mapaDias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      var get = function (t) { return (partes.filter(function (p) { return p.type === t; })[0] || {}).value; };
      agora = { dia: mapaDias[get("weekday")], hora: (parseInt(get("hour"), 10) % 24) + parseInt(get("minute"), 10) / 60 };
    } catch (e) {
      return;
    }
    $$("[data-lr-dias]").forEach(function (tr) {
      if (tr.getAttribute("data-lr-dias").split(",").indexOf(String(agora.dia)) > -1) tr.classList.add("is-today");
    });
    var status = $("[data-lr-status]");
    var texto = $("[data-lr-status-text]");
    if (!status) return;
    var hoje = lrConfig.horarios[agora.dia];
    var nomes = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
    if (hoje && agora.hora >= hoje[0] && agora.hora < hoje[1]) {
      status.classList.add("is-open");
      texto.textContent = "Aberto agora · até as " + hoje[1] + "h";
    } else {
      for (var i = 0; i < 8; i++) {
        var d = (agora.dia + i) % 7;
        var h = lrConfig.horarios[d];
        if (h && (i > 0 || agora.hora < h[0])) {
          var quando = i === 0 ? "hoje" : i === 1 ? "amanhã" : nomes[d];
          texto.textContent = "Fechado agora · abre " + quando + " às " + String(h[0]).padStart(2, "0") + "h";
          break;
        }
      }
    }
    status.hidden = false;
  })();

  /* ---------- 7. Menu e cabeçalho ---------- */
  var header = $("[data-lr-header]");
  var menu = $("[data-lr-menu]");
  var toggle = $("[data-lr-menu-toggle]");

  function setMenu(aberto) {
    menu.classList.toggle("is-open", aberto);
    toggle.setAttribute("aria-expanded", String(aberto));
    toggle.querySelector(".lr-sr").textContent = aberto ? "Fechar menu" : "Abrir menu";
    page.classList.toggle("lr-menu-open", aberto);
    document.documentElement.style.overflow = aberto ? "hidden" : "";
  }
  toggle.addEventListener("click", function () { setMenu(!menu.classList.contains("is-open")); });
  $$("[data-lr-menu] a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
  });
  if (window.matchMedia) {
    var mq = window.matchMedia("(min-width: 1041px)");
    var aoMudar = function (e) { if (e.matches) setMenu(false); };
    if (mq.addEventListener) mq.addEventListener("change", aoMudar);
  }

  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 40); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  var navLinks = $$('[data-lr-menu] a[href^="#"]:not(.lr-btn)');
  if ("IntersectionObserver" in window) {
    var navObs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach(function (a) { var s = $(a.getAttribute("href")); if (s) navObs.observe(s); });
  }

  /* ---------- 8. Lightbox ---------- */
  var lb = $("[data-lr-lightbox]");
  var lbImg = $("[data-lr-lightbox-img]");
  var lbCap = $("[data-lr-lightbox-cap]");
  var lbCount = $("[data-lr-lightbox-count]");
  var grupo = $$("[data-lr-zoom]");
  var atual = 0;

  function mostrar(i) {
    atual = (i + grupo.length) % grupo.length;
    var b = grupo[atual];
    lbImg.src = b.getAttribute("data-lr-zoom");
    lbImg.alt = b.querySelector("img").alt;
    lbCap.textContent = b.querySelector("img").alt + " · imagem ilustrativa";
    lbCount.textContent = (atual + 1) + " / " + grupo.length;
  }
  grupo.forEach(function (b, i) {
    b.addEventListener("click", function () {
      mostrar(i);
      if (typeof lb.showModal === "function") lb.showModal(); else lb.setAttribute("open", "");
      document.documentElement.style.overflow = "hidden";
    });
  });
  function fechar() { if (lb.open) lb.close(); }
  lb.addEventListener("close", function () { document.documentElement.style.overflow = ""; });
  $("[data-lr-lightbox-close]").addEventListener("click", fechar);
  $("[data-lr-lightbox-prev]").addEventListener("click", function () { mostrar(atual - 1); });
  $("[data-lr-lightbox-next]").addEventListener("click", function () { mostrar(atual + 1); });
  lb.addEventListener("click", function (e) {
    if (e.target === lb || e.target.classList.contains("lr-lightbox__figure")) fechar();
  });
  lb.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") mostrar(atual - 1);
    if (e.key === "ArrowRight") mostrar(atual + 1);
  });
  var toqueX = null;
  lb.addEventListener("touchstart", function (e) { toqueX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (toqueX === null) return;
    var dx = e.changedTouches[0].clientX - toqueX;
    if (Math.abs(dx) > 50) mostrar(atual + (dx < 0 ? 1 : -1));
    toqueX = null;
  });

  /* ---------- 9. Formulário de agendamento ---------- */
  var form = $("[data-lr-form]");
  var nome = $("#lr-nome");
  var erro = $("#lr-nome-erro");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var n = nome.value.trim();
    if (!n) {
      nome.setAttribute("aria-invalid", "true");
      nome.setAttribute("aria-describedby", "lr-nome-erro");
      erro.hidden = false;
      nome.focus();
      return;
    }
    nome.removeAttribute("aria-invalid");
    erro.hidden = true;
    var f = form.elements;
    var linhas = ["Olá, Leandra! Meu nome é " + n + ". Conheci seu trabalho pelo site e gostaria de agendar um horário."];
    if (f.servico.value) linhas.push("Serviço: " + f.servico.value);
    var periodo = form.querySelector('input[name="periodo"]:checked');
    if (periodo) linhas.push("Melhor período: " + periodo.value);
    window.open(waUrl(linhas.join("\n")), "_blank", "noopener");
  });
  nome.addEventListener("input", function () {
    if (nome.value.trim()) { nome.removeAttribute("aria-invalid"); erro.hidden = true; }
  });

  /* ---------- 10. Animações de entrada ---------- */
  var reveals = $$(".lr-reveal");
  var reduzir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduzir) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); obs.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { obs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- 11. Botão flutuante ---------- */
  var flutuante = $(".lr-float");
  function floatScroll() { flutuante.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.6); }
  floatScroll();
  window.addEventListener("scroll", floatScroll, { passive: true });
})();
