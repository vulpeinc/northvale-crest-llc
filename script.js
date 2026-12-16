/* NORTHVALE CREST LLC — site script. Pages remain readable without JavaScript. */
(function () {
  "use strict";
  var root = document.documentElement; root.classList.add("js");
  var ES = (root.lang || "").indexOf("es") === 0;
  var L = function (en, es) { return ES ? es : en; };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var EMAIL = "supportnvcllc@gmail.com";
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- Header ---------- */
  var header = $(".site-header"), toggle = $(".nav-toggle"), nav = $("#site-nav");
  function menu(open, focus) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", toggle.getAttribute(open ? "data-close-label" : "data-open-label"));
    if (!open && focus) toggle.focus();
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () { menu(!nav.classList.contains("open")); });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { menu(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) menu(false, true); });
    window.addEventListener("resize", function () { if (window.innerWidth > 1100) menu(false); });
  }
  var onScroll = function () { if (header) header.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- Reveal + process line ---------- */
  var rv = $$(".rv");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add("in"); });
  $$("[data-process]").forEach(function (el) {
    if (!("IntersectionObserver" in window)) { el.style.setProperty("--p", 1); return; }
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { el.style.setProperty("--p", 1); o.disconnect(); } }, { threshold: 0.3 }).observe(el);
  });

  /* ---------- Campaign planner ---------- */
  var FOCUS = {
    "Brand Awareness": L("Reach and frequency: consistent creative on social media and display, with brand promotion content to build recognition.", "Alcance y frecuencia: piezas coherentes en redes sociales y display, con contenido de promoción de marca para generar reconocimiento."),
    "Website Traffic": L("Qualified visits: search advertising for high-intent queries, supported by SEO improvements on key pages.", "Visitas calificadas: publicidad en buscadores para búsquedas de alta intención, apoyada por mejoras SEO en páginas clave."),
    "Lead Generation": L("Inquiries: search and social ads pointing to focused landing pages, with conversion tracking from day one.", "Consultas: anuncios en buscadores y redes dirigidos a páginas de aterrizaje específicas, con medición de conversiones desde el inicio."),
    "Customer Acquisition": L("New customers: a funnel that combines search, social advertising and remarketing to bring visitors back.", "Nuevos clientes: un embudo que combina buscadores, publicidad en redes y remarketing para recuperar visitantes."),
    "Social Media Engagement": L("Community: an editorial calendar with clear content pillars, supported by selective social advertising.", "Comunidad: un calendario editorial con pilares de contenido claros, apoyado por publicidad selectiva en redes."),
    "International Expansion": L("New markets: localized messaging by market, international SEO and campaigns tested market by market.", "Nuevos mercados: mensajes localizados por mercado, SEO internacional y campañas probadas mercado por mercado.")
  };
  function budgetNote(b) {
    if (b === "Under $1,000") return L(" With this budget, concentrating on one or two channels is usually more effective.", " Con este presupuesto, suele ser más eficaz concentrarse en uno o dos canales.");
    if (b === "Over $10,000" || b === "$5,000–$10,000") return L(" This range allows testing several channels and audiences in parallel.", " Este rango permite probar varios canales y audiencias en paralelo.");
    if (b === "To Be Discussed") return L(" The budget can be defined together during the proposal.", " El presupuesto puede definirse en conjunto durante la propuesta.");
    return "";
  }
  $$("[data-planner]").forEach(function (pl) {
    var form = $("form", pl), cta = $("[data-planner-cta]", pl), bars = $$(".pl-progress i", pl);
    function state() {
      var s = {};
      ["bt", "obj", "mkt", "bud"].forEach(function (k) { var i = $('input[name="' + k + '"]:checked', form); s[k] = i ? { v: i.value, l: i.getAttribute("data-label") } : null; });
      s.ch = $$('input[name="ch"]:checked', form).map(function (i) { return { v: i.value, l: i.getAttribute("data-label") }; });
      return s;
    }
    function update() {
      var s = state(), done = 0;
      ["bt", "obj", "mkt", "ch", "bud"].forEach(function (k) {
        var dd = $('[data-sum="' + k + '"]', pl), val = k === "ch" ? (s.ch.length ? s.ch.map(function (c) { return c.l; }).join(", ") : "") : (s[k] ? s[k].l : "");
        if (val) done++;
        dd.textContent = val || L("Not selected", "Sin seleccionar"); dd.classList.toggle("empty", !val);
      });
      bars.forEach(function (b, i) { b.classList.toggle("on", i < done); });
      var f = $("[data-focus]", pl);
      if (s.obj) {
        var txt = FOCUS[s.obj.v] || "";
        if (s.ch.length) txt += L(" Selected channels: ", " Canales seleccionados: ") + s.ch.map(function (c) { return c.l; }).join(", ") + ".";
        if (s.mkt) txt += L(" Market focus: ", " Mercado principal: ") + s.mkt.l + ".";
        if (s.bud) txt += budgetNote(s.bud.v);
        f.textContent = txt;
      } else f.textContent = L("Select your options to see a preliminary focus for the campaign.", "Seleccione sus opciones para ver un enfoque preliminar de la campaña.");
      var q = new URLSearchParams();
      if (s.bt) q.set("bt", s.bt.v); if (s.obj) q.set("obj", s.obj.v); if (s.mkt) q.set("mkt", s.mkt.v); if (s.bud) q.set("bud", s.bud.v);
      if (s.ch.length) q.set("ch", s.ch.map(function (c) { return c.v; }).join("|"));
      var target = pl.getAttribute("data-target");
      cta.href = target.charAt(0) === "#" ? target : target + (q.toString() ? "?" + q.toString() : "") + "#contact";
      pl._q = q;
    }
    form.addEventListener("change", update);
    cta.addEventListener("click", function (e) {
      if (pl.getAttribute("data-target").charAt(0) === "#") { prefillFromParams(pl._q || new URLSearchParams()); }
    });
    update();
  });

  /* ---------- Sample-data dashboard ---------- */
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function series(days) {
    var r = rng(days * 7919 + 13), out = [], base = 1150;
    for (var i = 0; i < days; i++) {
      var trend = 1 + i / (days * 3.2), week = 1 + 0.12 * Math.sin(i / 7 * Math.PI * 2), noise = 0.9 + r() * 0.2;
      var impr = Math.round(base * 34 * trend * week * noise);
      var clicks = Math.round(impr * (0.021 + r() * 0.004));
      var sessions = Math.round(clicks * 0.86 + impr * 0.002);
      var conv = Math.round(sessions * (0.022 + r() * 0.006));
      out.push({ impr: impr, clicks: clicks, sessions: sessions, conv: conv, spend: clicks * (0.58 + r() * 0.12), eng: 0.041 + r() * 0.012 });
    }
    return out;
  }
  function sum(a, k) { return a.reduce(function (s, d) { return s + d[k]; }, 0); }
  function fmt(n) { return n >= 1e6 ? (n / 1e6).toFixed(2) + "M" : n >= 1e4 ? (n / 1e3).toFixed(1) + "K" : Math.round(n).toLocaleString("en-US"); }
  function pct(n) { return (n * 100).toFixed(2) + "%"; }
  var NS = "http://www.w3.org/2000/svg";
  $$("[data-dash]").forEach(function (d) {
    function draw(days) {
      var cur = series(days), prev = series(days + 1).slice(0, days).map(function (x) { return { impr: x.impr * 0.91, clicks: x.clicks * 0.9, sessions: x.sessions * 0.9, conv: x.conv * 0.86, spend: x.spend * 0.95, eng: x.eng * 0.97 }; });
      function m(a) { var impr = sum(a, "impr"), clicks = sum(a, "clicks"), ses = sum(a, "sessions"), conv = sum(a, "conv"), spend = sum(a, "spend"); return { impr: impr, reach: impr * 0.61, traffic: ses, ctr: clicks / impr, eng: sum(a, "eng") / a.length, cpc: spend / clicks, conv: conv }; }
      var a = m(cur), b = m(prev);
      var view = { impr: fmt(a.impr), reach: fmt(a.reach), traffic: fmt(a.traffic), ctr: pct(a.ctr), eng: pct(a.eng), cpc: "$" + a.cpc.toFixed(2), conv: fmt(a.conv) };
      Object.keys(view).forEach(function (k) {
        $('[data-k="' + k + '"]', d).textContent = view[k];
        var ch = (a[k] - b[k]) / b[k] * 100; if (k === "cpc") ch = -ch;
        $('[data-d="' + k + '"]', d).textContent = (ch >= 0 ? "▲ " : "▼ ") + Math.abs(ch).toFixed(1) + "% " + L("vs. prior", "vs. anterior");
      });
      // line chart
      var svg = $("[data-line]", d); svg.innerHTML = "";
      var W = 600, H = 220, pad = 26, max = Math.max.apply(null, cur.map(function (x) { return x.sessions; })) * 1.15;
      function pts(key, scale) { return cur.map(function (x, i) { return [pad + i * (W - pad * 2) / (cur.length - 1), H - pad - x[key] * scale / max * (H - pad * 2)]; }); }
      var grid = ""; for (var g = 0; g <= 3; g++) { var y = pad + g * (H - pad * 2) / 3; grid += '<path d="M' + pad + " " + y + "H" + (W - pad) + '" stroke="#3A3F49" stroke-dasharray="4 4"/>'; }
      var p1 = pts("sessions", 1), p2 = pts("conv", 12);
      var line = function (p) { return p.map(function (q, i) { return (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(" "); };
      svg.innerHTML = grid + '<path d="' + line(p1) + " L" + p1[p1.length - 1][0] + " " + (H - pad) + " L" + pad + " " + (H - pad) + ' Z" fill="rgba(232,106,51,.12)"/>' +
        '<path class="ln" d="' + line(p1) + '" fill="none" stroke="#E86A33" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>' +
        '<path d="' + line(p2) + '" fill="none" stroke="#F5F2EB" stroke-width="2" stroke-dasharray="5 4" stroke-linejoin="round"/>' +
        '<text x="' + pad + '" y="14">' + L("Sessions", "Sesiones") + ' — </text><text x="' + (pad + 70) + '" y="14">' + L("Conversions ×12 (dashed)", "Conversiones ×12 (punteado)") + "</text>" +
        '<text x="' + pad + '" y="' + (H - 6) + '">' + L("Day 1", "Día 1") + '</text><text x="' + (W - pad - 40) + '" y="' + (H - 6) + '">' + L("Day ", "Día ") + days + "</text>";
      var ln = $(".ln", svg); if (ln && !reduce && ln.getTotalLength) { var len = ln.getTotalLength(); ln.style.strokeDasharray = len; ln.style.strokeDashoffset = len; ln.getBoundingClientRect(); ln.style.transition = "stroke-dashoffset 1.2s cubic-bezier(.2,.7,.2,1)"; ln.style.strokeDashoffset = 0; }
      // bars
      var clicks = sum(cur, "clicks"), share = [[L("Search", "Buscadores"), .41], [L("Social", "Redes"), .29], [L("Display", "Display"), .12], [L("Organic", "Orgánico"), .18]];
      var bs = $("[data-bars]", d), bw = 50, gap = 26, bmax = clicks * 0.41 * 1.15, out = "";
      share.forEach(function (s, i) { var v = clicks * s[1], h = v / bmax * 160, x = 20 + i * (bw + gap); out += '<rect x="' + x + '" y="' + (190 - h) + '" width="' + bw + '" height="' + h + '" rx="6" fill="' + (i === 0 ? "#E86A33" : "#8B919B") + '"><title>' + s[0] + ": " + fmt(v) + '</title></rect><text x="' + (x + bw / 2) + '" y="' + (184 - h) + '" text-anchor="middle">' + fmt(v) + '</text><text x="' + (x + bw / 2) + '" y="208" text-anchor="middle">' + s[0] + "</text>"; });
      bs.innerHTML = out;
      // donut
      var dn = $("[data-donut]", d), lg = $("[data-legend]", d), colors = ["#E86A33", "#F5F2EB", "#8B919B", "#4A4F59"], dist = [[L("Paid search", "Búsqueda pagada"), .38], [L("Paid social", "Redes pagadas"), .27], [L("Organic search", "Búsqueda orgánica"), .21], [L("Direct & referral", "Directo y referidos"), .14]];
      var c = 2 * Math.PI * 70, off = 0, arcs = "";
      dist.forEach(function (s, i) { arcs += '<circle cx="100" cy="100" r="70" fill="none" stroke="' + colors[i] + '" stroke-width="26" stroke-dasharray="' + (s[1] * c - 2) + " " + c + '" stroke-dashoffset="' + (-off) + '" transform="rotate(-90 100 100)"/>'; off += s[1] * c; });
      dn.innerHTML = arcs + '<text x="100" y="96" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#F5F2EB">' + fmt(a.traffic) + '</text><text x="100" y="116" text-anchor="middle">' + L("sessions", "sesiones") + "</text>";
      lg.innerHTML = dist.map(function (s, i) { return '<li><span><i style="background:' + colors[i] + '"></i>' + s[0] + "</span><span>" + Math.round(s[1] * 100) + "%</span></li>"; }).join("");
    }
    $$("[data-days]", d).forEach(function (b) {
      b.addEventListener("click", function () { $$("[data-days]", d).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); draw(+b.getAttribute("data-days")); });
    });
    var start = function () { draw(30); };
    if ("IntersectionObserver" in window && !reduce) new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { start(); o.disconnect(); } }, { threshold: 0.2 }).observe(d); else start();
  });

  /* ---------- Contact form ---------- */
  var form = $("#inquiry");
  function setSel(id, val) { var s = $(id); if (!s || !val) return; $$("option", s).forEach(function (o) { if (o.value === val) s.value = val; }); }
  function prefillFromParams(q) {
    if (!form) return;
    if (q.get("service")) setSel("#c-service", q.get("service"));
    if (q.get("bud")) setSel("#c-budget", q.get("bud"));
    if (q.get("mkt")) setSel("#c-market", ({ "United States": "United States", "Latin America": "Latin America", "Europe": "Europe", "Global Markets": "Global Markets", "Other": "Other" })[q.get("mkt")]);
    if (q.get("obj") || q.get("ch") || q.get("bt")) {
      var ch = (q.get("ch") || "").split("|").filter(Boolean);
      if (!$("#c-service").value) setSel("#c-service", ch.length > 1 ? "Digital Campaign Management" : ch[0] === "SEO" ? "Search Engine Optimization" : ch[0] && /Social/.test(ch[0]) ? "Social Media Marketing" : "Online Advertising");
      var d = $("#c-desc");
      d.value = L("Campaign concept from the Campaign Planner:\n", "Concepto de campaña del Planificador:\n") +
        (q.get("bt") ? L("- Business type: ", "- Tipo de negocio: ") + q.get("bt") + "\n" : "") +
        (q.get("obj") ? L("- Objective: ", "- Objetivo: ") + q.get("obj") + "\n" : "") +
        (q.get("mkt") ? L("- Market: ", "- Mercado: ") + q.get("mkt") + "\n" : "") +
        (ch.length ? L("- Channels: ", "- Canales: ") + ch.join(", ") + "\n" : "") +
        (q.get("bud") ? L("- Monthly budget (indicative): ", "- Presupuesto mensual (indicativo): ") + q.get("bud") + "\n" : "") +
        L("\nAbout my business: ", "\nSobre mi negocio: ");
    }
  }
  if (form) {
    prefillFromParams(new URLSearchParams(location.search));
    var started = $("#c-started"); started.value = String(Date.now());
    var status = $("#form-status"), btn = $("#submit-btn"), btnTxt = $("span", btn);
    var MSG = {
      name: L("Please enter your full name.", "Ingrese su nombre completo."),
      email: L("Please enter a valid email address.", "Ingrese un correo electrónico válido."),
      phone: L("Please use digits, spaces and + ( ) - only.", "Use solo números, espacios y + ( ) -."),
      websiteUrl: L("Please enter a valid URL starting with http:// or https://.", "Ingrese una URL válida que comience con http:// o https://."),
      country: L("Please select your country.", "Seleccione su país."),
      service: L("Please select a service.", "Seleccione un servicio."),
      description: L("Please describe your project (at least 20 characters).", "Describa su proyecto (mínimo 20 caracteres)."),
      consent: L("Please accept the Privacy Policy to send your inquiry.", "Acepte la Política de Privacidad para enviar su consulta.")
    };
    function ferr(k, msg) {
      var el = form.elements[k], e = $("#e-" + k);
      if (e) e.textContent = msg || "";
      if (el && el.setAttribute) { if (msg) { el.setAttribute("aria-invalid", "true"); el.setAttribute("aria-describedby", "e-" + k); } else el.removeAttribute("aria-invalid"); }
    }
    function validate(v) {
      var e = {};
      if (!v.name || v.name.trim().length < 2) e.name = MSG.name;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((v.email || "").trim())) e.email = MSG.email;
      if (v.phone && !/^[0-9+()\-.\s]{6,30}$/.test(v.phone.trim())) e.phone = MSG.phone;
      if (v.websiteUrl && !/^https?:\/\/[^\s.]+\.[^\s]{2,}$/i.test(v.websiteUrl.trim())) e.websiteUrl = MSG.websiteUrl;
      if (!v.country) e.country = MSG.country;
      if (!v.service) e.service = MSG.service;
      if (!v.description || v.description.trim().length < 20) e.description = MSG.description;
      if (!v.consent) e.consent = MSG.consent;
      return e;
    }
    function show(kind, html) { status.className = "status " + kind; status.innerHTML = html; status.hidden = false; status.focus(); }
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var v = {}; new FormData(form).forEach(function (val, k) { v[k] = typeof val === "string" ? val : ""; });
      v.consent = $("#c-consent").checked; v.lang = ES ? "es" : "en";
      Object.keys(MSG).forEach(function (k) { ferr(k, ""); });
      var e = validate(v), ks = Object.keys(e);
      if (ks.length) { ks.forEach(function (k) { ferr(k, e[k]); }); (form.elements[ks[0]] || $("#c-consent")).focus(); return; }
      btn.setAttribute("aria-busy", "true"); var label = btnTxt.textContent; btnTxt.textContent = L("Sending…", "Enviando…");
      var fail = L("We were unable to submit your inquiry. Please try again or contact us directly by email: ", "No pudimos enviar su consulta. Intente nuevamente o escríbanos directamente a: ") + '<a href="mailto:' + EMAIL + '">' + EMAIL + "</a>.";
      fetch(form.getAttribute("action"), { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(v) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { s: r.status, j: j }; }); })
        .then(function (res) {
          if (res.s === 200 && res.j.ok === true) {
            form.reset(); started.value = String(Date.now());
            show("ok", "<strong>" + L("Thank you for contacting Northvale Crest LLC. Your inquiry has been submitted successfully.", "Gracias por contactar a Northvale Crest LLC. Su consulta fue enviada correctamente.") + "</strong>");
          } else if (res.s === 422 && res.j.errors) {
            Object.keys(res.j.errors).forEach(function (k) { ferr(k, MSG[k] || res.j.errors[k]); });
            show("bad", L("Please review the highlighted fields.", "Revise los campos señalados."));
          } else if (res.s === 429) {
            show("bad", L("Too many attempts. Please wait a few minutes or contact us directly by email: ", "Demasiados intentos. Espere unos minutos o escríbanos directamente a: ") + '<a href="mailto:' + EMAIL + '">' + EMAIL + "</a>.");
          } else show("bad", fail);
        })
        .catch(function () { show("bad", fail); })
        .then(function () { btn.removeAttribute("aria-busy"); btnTxt.textContent = label; });
    });
  }

  /* ---------- Cookie notice ---------- */
  var KEY = "nvc_cookie_consent", banner = $("#cookie");
  function readC() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function saveC(v) { try { localStorage.setItem(KEY, v); localStorage.setItem(KEY + "_date", new Date().toISOString()); } catch (e) { /* storage blocked */ } }
  if (banner) {
    if (!readC()) banner.hidden = false;
    banner.addEventListener("click", function (e) { var c = e.target.getAttribute && e.target.getAttribute("data-cookie"); if (!c) return; saveC(c === "accept" ? "accepted" : "rejected"); banner.hidden = true; });
  }
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
