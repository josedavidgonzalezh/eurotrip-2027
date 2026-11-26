/* ============================================================
   Eurotrip 2027 — app.js

   Estructura de app móvil: se elige una ciudad en los chips del
   héroe, se elige un día, y el día se lee como línea de tiempo.
   El botón del héroe abre la vista de información del viaje
   (mapa, tramos, días flexibles y checklist).

   JS plano, sin módulos ni dependencias más allá de Leaflet.
   Defensivo: si falta un dato, la sección lo dice en vez de
   dejar la página en blanco.
   ============================================================ */
(function () {
  "use strict";

  /* ---------------------------------------------------------
     Utilidades
     --------------------------------------------------------- */

  function safeArray(v) { return Array.isArray(v) ? v : []; }
  function safeObject(v) { return v && typeof v === "object" ? v : {}; }
  function byId(id) { return document.getElementById(id); }

  function el(tag, attrs, html) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "class") node.className = attrs[k];
        else if (k === "text") node.textContent = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function showEmpty(id, show) {
    var n = byId(id);
    if (n) n.hidden = !show;
  }

  /* ---- Fechas en español, sin Intl ---- */

  var WEEKDAYS = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
  var MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

  function parseISO(iso) {
    if (typeof iso !== "string") return null;
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
    if (!m) return null;
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return isNaN(d.getTime()) ? null : d;
  }

  function fmtDate(iso) {
    var d = parseISO(iso);
    if (!d) return iso || "";
    return WEEKDAYS[d.getUTCDay()] + " " + d.getUTCDate() + " " + MONTHS[d.getUTCMonth()];
  }

  function fmtShort(iso) {
    var d = parseISO(iso);
    if (!d) return iso || "";
    return d.getUTCDate() + " " + MONTHS[d.getUTCMonth()];
  }

  function addDays(iso, n) {
    var d = parseISO(iso);
    if (!d) return iso;
    d.setUTCDate(d.getUTCDate() + (n || 0));
    return d.getUTCFullYear() + "-" +
      String(d.getUTCMonth() + 1).padStart(2, "0") + "-" +
      String(d.getUTCDate()).padStart(2, "0");
  }

  function daysUntil(iso) {
    var target = parseISO(iso);
    if (!target) return null;
    var now = new Date();
    var today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((target.getTime() - today) / 86400000);
  }

  /* ---- Almacenamiento defensivo ---- */

  function storeGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function storeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* sin storage: seguimos */ }
  }

  function cssVar(name, fallback) {
    try {
      var v = getComputedStyle(document.documentElement).getPropertyValue(name);
      return v && v.trim() ? v.trim() : fallback;
    } catch (e) { return fallback; }
  }

  /* ---------------------------------------------------------
     Datos
     --------------------------------------------------------- */

  var TRIP = safeObject(window.TRIP);
  var STOPS = safeArray(window.STOPS);
  var DAYTRIPS = safeArray(window.DAYTRIPS);
  var LEGS = safeArray(window.LEGS);
  var DAYS = safeArray(window.DAYS);
  var CHECKLIST = safeArray(window.CHECKLIST);
  var SCENARIOS = safeArray(window.SCENARIOS);
  var PLACES = safeObject(window.PLACES);
  var STAYS = safeObject(window.STAYS);

  var stopsById = {};
  STOPS.forEach(function (s) { if (s && s.id) stopsById[s.id] = s; });

  // Las ciudades navegables son las paradas donde se duerme.
  var CITIES = STOPS.filter(function (s) { return !s.isHome; });

  var MODE_LABELS = { avion: "Avión", tren: "Tren", carro: "Carro", ferry: "Ferry", catamaran: "Catamarán" };
  var MODE_ICONS = { avion: "✈", tren: "🚆", carro: "🚗", ferry: "⛴", catamaran: "⛴" };
  var TYPE_LABELS = {
    hotel: "Hotel", airbnb: "Airbnb", apartamento: "Apartamento", "b&b": "B&B",
    pension: "Pensión", apartman: "Apartman", aparthotel: "Aparthotel",
  };

  function bookingColor(b) {
    if (b === "comprado") return cssVar("--ok", "#4f7a4a");
    if (b === "pendiente") return cssVar("--todo", "#c08a2e");
    return cssVar("--neutral", "#9a9284");
  }
  function bookingLabel(b) {
    if (b === "comprado") return "Comprado";
    if (b === "pendiente") return "Pendiente";
    if (b === "no-aplica") return "No aplica";
    return b || "—";
  }
  function modeColor(mode) {
    var map = { avion: "--mode-avion", tren: "--mode-tren", carro: "--mode-carro", ferry: "--mode-ferry", catamaran: "--mode-catamaran" };
    return cssVar(map[mode] || "--mode-carro", "#7a7a7a");
  }

  /* ---------------------------------------------------------
     Estado de la vista
     --------------------------------------------------------- */

  var state = {
    cityId: CITIES.length ? CITIES[0].id : null,
    cityTab: "plan",
    dayDate: null,
    infoOpen: false,
    infoTab: "mapa",
  };

  // Los días de vuelo internacional no duermen en ninguna base (baseId null).
  // Para que no queden invisibles, el de ida se engancha a la primera ciudad
  // y el de regreso a la última.
  var dayCity = {};
  (function assignDays() {
    var first = CITIES.length ? CITIES[0].id : null;
    var last = CITIES.length ? CITIES[CITIES.length - 1].id : null;
    var firstArrive = CITIES.length ? CITIES[0].arrive : null;
    DAYS.forEach(function (d) {
      if (d.baseId) { dayCity[d.date] = d.baseId; return; }
      dayCity[d.date] = (firstArrive && String(d.date) < String(firstArrive)) ? first : last;
    });
  })();

  function daysOfCity(cityId) {
    return DAYS.filter(function (d) { return dayCity[d.date] === cityId; });
  }
  function daytripsOfCity(cityId) {
    return DAYTRIPS.filter(function (t) { return t.baseId === cityId; });
  }
  function legsOfDate(date) {
    return LEGS.filter(function (l) { return l.date === date; });
  }

  /* ---------------------------------------------------------
     Héroe: fechas, cuenta regresiva, tema
     --------------------------------------------------------- */

  function renderHero() {
    if (TRIP.subtitle) {
      var sub = byId("hero-sub");
      if (sub) sub.textContent = TRIP.subtitle;
    }
    if (TRIP.start && TRIP.end) {
      var pd = byId("pill-dates");
      if (pd) pd.textContent = fmtDate(TRIP.start) + " → " + fmtDate(TRIP.end) + " 2027";
    }
    if (TRIP.nights) {
      var pn = byId("pill-nights");
      if (pn) pn.textContent = TRIP.nights + " noches";
    }
    var pc = byId("pill-countdown");
    if (pc) {
      var n = daysUntil(TRIP.start);
      if (n === null) pc.hidden = true;
      else if (n > 0) pc.textContent = "Faltan " + n + " días";
      else if (n === 0) pc.textContent = "¡Hoy se viaja!";
      else pc.textContent = "Viaje terminado";
    }
  }

  function setupTheme() {
    var btn = byId("btn-theme");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var cur = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
      var next = cur === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      storeSet("eurotrip-theme", next);
      // El mapa lee sus colores del CSS: hay que repintarlo.
      if (map) { rebuildMapLayers(); }
    });
  }

  /* ---------------------------------------------------------
     Navegación: chips de ciudad
     --------------------------------------------------------- */

  function renderCities() {
    var nav = byId("cities-nav");
    if (!nav) return;
    nav.innerHTML = "";

    CITIES.forEach(function (city, i) {
      var btn = el("button", {
        type: "button",
        class: "city" + (city.fix === "flexible" ? " city--flexible" : "") + (city.id === state.cityId ? " active" : ""),
        "data-city": city.id,
      });
      btn.innerHTML =
        "<span>" + (i + 1) + ". " + escapeHtml(city.city) + "</span>" +
        "<small>" + escapeHtml(fmtShort(city.arrive)) + " · " + city.nights + (city.nights === 1 ? " noche" : " noches") + "</small>";
      btn.addEventListener("click", function () { selectCity(city.id); });
      nav.appendChild(btn);
    });
  }

  function selectCity(cityId) {
    state.cityId = cityId;
    state.dayDate = null;
    if (state.infoOpen) closeInfo();
    renderCities();
    renderDayChips();
    renderCityBody();
    var active = document.querySelector(".city.active");
    if (active && active.scrollIntoView) active.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    var tabs = byId("city-tabs");
    if (tabs && tabs.scrollIntoView) tabs.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  /* ---------------------------------------------------------
     Pestañas de ciudad
     --------------------------------------------------------- */

  function setupCityTabs() {
    var tabs = byId("city-tabs");
    if (!tabs) return;
    tabs.addEventListener("click", function (ev) {
      var btn = ev.target.closest("[data-tab]");
      if (!btn) return;
      state.cityTab = btn.getAttribute("data-tab");
      Array.prototype.forEach.call(tabs.querySelectorAll(".tab"), function (t) {
        t.classList.toggle("active", t === btn);
      });
      renderDayChips();
      renderCityBody();
    });
  }

  /* ---------------------------------------------------------
     Chips de día (solo en la pestaña Plan)
     --------------------------------------------------------- */

  function renderDayChips() {
    var host = byId("day-chips");
    if (!host) return;
    host.innerHTML = "";

    if (state.cityTab !== "plan") { host.hidden = true; return; }
    host.hidden = false;

    var days = daysOfCity(state.cityId);
    if (!days.length) { host.hidden = true; return; }

    if (!state.dayDate || !days.some(function (d) { return d.date === state.dayDate; })) {
      state.dayDate = days[0].date;
    }

    days.forEach(function (day, i) {
      var chip = el("button", {
        type: "button",
        class: "day-chip" + (day.date === state.dayDate ? " active" : ""),
        role: "tab",
        "aria-selected": day.date === state.dayDate ? "true" : "false",
      });
      chip.innerHTML =
        '<span class="day-chip-n">Día ' + (i + 1) + "</span>" +
        '<span class="day-chip-fecha">' + escapeHtml(fmtShort(day.date)) + "</span>";
      chip.addEventListener("click", function () {
        state.dayDate = day.date;
        renderDayChips();
        renderCityBody();
      });
      host.appendChild(chip);
    });
  }

  /* ---------------------------------------------------------
     Cuerpo de la ciudad
     --------------------------------------------------------- */

  function cityHeaderHtml(city) {
    var depart = addDays(city.arrive, city.nights);
    var html = "";
    html += '<div class="city-summary">';
    html += "<div><h2>" + escapeHtml(city.city) + "</h2>";
    html += "<p>" + escapeHtml(city.summary || "") + "</p></div>";
    html += '<span class="zone-tag zone-tag--' + (city.fix === "fijo" ? "fijo" : "flexible") + '">' +
      (city.fix === "fijo" ? "Fijo" : "Flexible") + "</span>";
    html += "</div>";
    html += '<div class="city-meta">';
    html += '<span class="meta-tag">' + escapeHtml(city.country || "") + "</span>";
    html += '<span class="meta-tag">' + escapeHtml(fmtDate(city.arrive)) + " → " + escapeHtml(fmtDate(depart)) + "</span>";
    html += '<span class="meta-tag">' + city.nights + (city.nights === 1 ? " noche" : " noches") + "</span>";
    if (city.lodging) html += '<span class="meta-tag">' + escapeHtml(city.lodging) + "</span>";
    html += "</div>";
    return html;
  }

  function renderCityBody() {
    var host = byId("city-body");
    if (!host) return;
    host.innerHTML = "";

    var city = stopsById[state.cityId];
    if (!city) {
      host.innerHTML = '<p class="empty-note">No hay datos de esta ciudad.</p>';
      return;
    }

    host.insertAdjacentHTML("beforeend", cityHeaderHtml(city));

    if (state.cityTab === "plan") renderCityPlan(host, city);
    else if (state.cityTab === "dormir") renderCityStays(host, city);
    else renderCityPlace(host, city);
  }

  /* ---- Pestaña Plan: línea de tiempo del día ---- */

  function renderCityPlan(host, city) {
    var days = daysOfCity(city.id);
    if (!days.length) {
      host.insertAdjacentHTML("beforeend", '<p class="empty-note">No hay días cargados para esta ciudad.</p>');
      return;
    }
    var idx = Math.max(0, days.findIndex(function (d) { return d.date === state.dayDate; }));
    var day = days[idx];

    var html = "";
    html += '<p class="day-head"><span class="day-head-n">Día ' + (idx + 1) + " · </span>" + escapeHtml(day.title || "") + "</p>";
    html += '<p class="day-sub">' + escapeHtml(day.weekday) + " " + escapeHtml(fmtDate(day.date)) + " de 2027</p>";

    // Traslados de ese día, como contexto antes del plan.
    var legs = legsOfDate(day.date);
    if (legs.length) {
      html += '<div class="fixed-card"><p class="fixed-title">Traslados de hoy</p>';
      legs.forEach(function (l) {
        var from = stopsById[l.fromId], to = stopsById[l.toId];
        html += '<div class="fixed-row"><span>' +
          escapeHtml((from ? from.city : l.fromId) + " → " + (to ? to.city : l.toId)) + "</span><strong>" +
          escapeHtml(MODE_LABELS[l.mode] || l.mode) + (l.depart ? " " + escapeHtml(l.depart) : "") +
          (l.duration ? " · " + escapeHtml(l.duration) : "") + "</strong></div>";
      });
      html += "</div>";
    }

    html += '<div class="timeline">';
    (day.items || []).forEach(function (item) {
      var cls = "timeline-item";
      if (item.booking === "pendiente") cls += " pendiente";
      else if (item.booking === "no-aplica") cls += " libre";
      html += '<div class="' + cls + '">';
      html += "<time>" + escapeHtml(item.time || "—") + "</time>";
      html += "<p>" + escapeHtml(item.text || "");
      if (item.booking === "pendiente") html += '<span class="item-tag">Reservar</span>';
      html += "</p></div>";
    });
    html += "</div>";

    var pend = (day.items || []).filter(function (i) { return i.booking === "pendiente"; }).length;
    html += '<p class="day-stats">' + (day.items || []).length + " cosas en el plan · " +
      (pend ? pend + " por reservar" : "nada por reservar hoy") + "</p>";

    host.insertAdjacentHTML("beforeend", html);

    // Excursiones con base en esta ciudad.
    var trips = daytripsOfCity(city.id);
    if (trips.length) {
      var box = el("div");
      var inner = '<p class="zone">Excursiones desde ' + escapeHtml(city.city) + "</p>";
      trips.forEach(function (t) {
        inner += '<div class="trip-row">';
        inner += '<div class="trip-row__date">' + escapeHtml(fmtShort(t.date)) + "</div>";
        inner += '<div class="trip-row__body"><h4>' + escapeHtml(t.name) + "</h4>";
        inner += "<p>" + escapeHtml(t.summary || "") + "</p></div></div>";
      });
      box.innerHTML = inner;
      host.appendChild(box);
    }
  }

  /* ---- Pestaña Dormir ---- */

  function renderCityStays(host, city) {
    var data = STAYS[city.id];
    if (!data || !(data.candidates || []).length) {
      host.insertAdjacentHTML("beforeend",
        '<div class="fixed-card"><p class="fixed-title">Sin candidatos todavía</p>' +
        "<p>Esta parada es flexible, así que todavía no buscamos alojamiento. " +
        "La búsqueda se hizo primero para las ocho bases fijas del viaje.</p></div>");
      return;
    }

    var head = "";
    if (data.areaAdvice) {
      head += '<div class="fixed-card"><p class="fixed-title">En qué zona dormir</p><p>' +
        escapeHtml(data.areaAdvice) + "</p>";
      if (data.avoid) head += '<p style="margin-top:7px"><strong>Evitar:</strong> ' + escapeHtml(data.avoid) + "</p>";
      head += "</div>";
    }
    host.insertAdjacentHTML("beforeend", head);

    var grid = el("div", { class: "stay-cards-grid" });
    data.candidates.forEach(function (c) {
      var card = el("article", { class: "stay-card" + (c.overBudget ? " stay-card--premium" : "") });
      var t = TYPE_LABELS[String(c.type || "").toLowerCase()] || c.type || "";
      var h = "";
      h += '<div class="stay-card__top"><h4 class="stay-card__name">' + escapeHtml(c.name || "") + "</h4>";
      if (t) h += '<span class="stay-card__type">' + escapeHtml(t) + "</span>";
      h += "</div>";
      if (c.overBudget) h += '<p class="stay-card__flag">Por encima del presupuesto</p>';
      if (c.area) h += '<p class="stay-card__area">' + escapeHtml(c.area) + "</p>";
      h += '<dl class="stay-card__facts">';
      if (c.price) h += "<dt>Precio</dt><dd>" + escapeHtml(c.price) + "</dd>";
      if (c.rating) h += "<dt>Reseñas</dt><dd>" + escapeHtml(c.rating) + "</dd>";
      h += "</dl>";
      if (c.why) h += '<p class="stay-card__why">' + escapeHtml(c.why) + "</p>";
      if (c.watch) h += '<p class="stay-card__watch"><strong>Ojo:</strong> ' + escapeHtml(c.watch) + "</p>";
      if (c.url) h += '<a class="stay-card__link" href="' + escapeHtml(c.url) + '" target="_blank" rel="noopener">Ver el alojamiento →</a>';
      card.innerHTML = h;
      grid.appendChild(card);
    });
    host.appendChild(grid);
  }

  /* ---- Pestaña El lugar: foto y tips (ciudad + excursiones) ---- */

  function placeBlockHtml(id, titulo) {
    var place = PLACES[id];
    if (!place) return "";
    var h = "";
    if (titulo) h += '<p class="zone">' + escapeHtml(titulo) + "</p>";
    if (place.image && place.image.url) {
      h += '<div class="place-hero"><img src="' + escapeHtml(place.image.url) + '" alt="' +
        escapeHtml(place.image.alt || place.name) + '" loading="lazy" ' +
        "onerror=\"this.parentNode.innerHTML='<div class=&quot;place-hero__fallback&quot;>" +
        escapeHtml(place.name) + "</div>'\"></div>";
      if (place.image.credit) {
        h += '<p class="place-credit">Foto: ' + escapeHtml(place.image.credit) +
          (place.image.license ? " · " + escapeHtml(place.image.license) : "") + "</p>";
      }
    } else {
      h += '<div class="place-hero"><div class="place-hero__fallback">' + escapeHtml(place.name) + "</div></div>";
    }
    if ((place.tips || []).length) {
      h += '<ul class="tip-list">';
      place.tips.forEach(function (t) {
        h += "<li><strong>" + escapeHtml(t.title || "") + "</strong><span>" + escapeHtml(t.text || "") + "</span></li>";
      });
      h += "</ul>";
    }
    return h;
  }

  function renderCityPlace(host, city) {
    var h = placeBlockHtml(city.id, null);
    if (!h) h = '<p class="empty-note">Todavía no hay tips para este lugar.</p>';

    // Las excursiones de la ciudad van en colapsables, para no alargar tanto.
    var trips = daytripsOfCity(city.id).filter(function (t) { return PLACES[t.id]; });
    host.insertAdjacentHTML("beforeend", h);

    if (trips.length) {
      host.insertAdjacentHTML("beforeend", '<p class="zone">Excursiones</p>');
      trips.forEach(function (t) {
        var wrap = el("div", { class: "colapsable" });
        var tipCount = (PLACES[t.id].tips || []).length;
        var toggle = el("button", { type: "button", class: "colapsable-toggle" });
        toggle.innerHTML =
          "<span>" + escapeHtml(t.name) +
          '<span class="colapsable-resumen">' + escapeHtml(fmtShort(t.date)) + " · " + tipCount + " tips</span></span>" +
          '<span class="colapsable-chevron" aria-hidden="true">⌄</span>';
        var body = el("div", { class: "colapsable-contenido" }, placeBlockHtml(t.id, null));
        body.hidden = true;
        toggle.addEventListener("click", function () {
          var open = wrap.classList.toggle("abierto");
          body.hidden = !open;
        });
        wrap.appendChild(toggle);
        wrap.appendChild(body);
        host.appendChild(wrap);
      });
    }
  }

  /* ---------------------------------------------------------
     Vista de información del viaje
     --------------------------------------------------------- */

  function openInfo() {
    state.infoOpen = true;
    byId("city-view").hidden = true;
    byId("info-view").hidden = false;
    byId("btn-info-label").textContent = "Volver al itinerario";
    byId("btn-info").classList.add("abierto");
    byId("cities-nav").classList.add("inactive");
    if (state.infoTab === "mapa" && map && map.invalidateSize) {
      setTimeout(function () { map.invalidateSize(); fitAll(); }, 60);
    }
  }

  function closeInfo() {
    state.infoOpen = false;
    byId("info-view").hidden = true;
    byId("city-view").hidden = false;
    byId("btn-info-label").textContent = "Ver información del viaje";
    byId("btn-info").classList.remove("abierto");
    byId("cities-nav").classList.remove("inactive");
  }

  function setupInfoView() {
    var btn = byId("btn-info");
    if (btn) {
      btn.addEventListener("click", function () {
        if (state.infoOpen) closeInfo(); else openInfo();
      });
    }
    var tabs = byId("info-tabs");
    if (!tabs) return;
    tabs.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-itab]");
      if (!b) return;
      state.infoTab = b.getAttribute("data-itab");
      Array.prototype.forEach.call(tabs.querySelectorAll(".tab"), function (t) {
        t.classList.toggle("active", t === b);
      });
      ["mapa", "tramos", "flexibles", "checklist"].forEach(function (name) {
        var panel = byId("ipanel-" + name);
        if (panel) panel.hidden = name !== state.infoTab;
      });
      if (state.infoTab === "mapa" && map && map.invalidateSize) {
        setTimeout(function () { map.invalidateSize(); }, 60);
      }
    });
  }

  /* ---- Tramos ---- */

  function renderLegs() {
    var host = byId("legs-list");
    if (!host) return;
    if (!LEGS.length) { showEmpty("legs-empty", true); return; }

    LEGS.forEach(function (leg) {
      var from = stopsById[leg.fromId], to = stopsById[leg.toId];
      var row = el("div", { class: "leg-row" });

      var top = el("button", { type: "button", class: "leg-top" });
      top.innerHTML =
        '<span class="leg-icon" style="background:' + modeColor(leg.mode) + '">' + (MODE_ICONS[leg.mode] || "•") + "</span>" +
        '<span class="leg-main"><span class="leg-route">' +
        escapeHtml((from ? from.city : leg.fromId) + " → " + (to ? to.city : leg.toId)) + "</span>" +
        '<span class="leg-sub">' + escapeHtml(MODE_LABELS[leg.mode] || leg.mode) +
        (leg.duration ? " · " + escapeHtml(leg.duration) : "") +
        (leg.fix === "flexible" ? " · flexible" : "") + "</span></span>" +
        '<span class="leg-when">' + escapeHtml(fmtShort(leg.date)) +
        (leg.depart ? "<br>" + escapeHtml(leg.depart) : "") + "</span>";

      var detail = el("div", { class: "leg-detail" });
      var dh = "<dl>";
      if (leg.depart) dh += "<dt>Salida</dt><dd>" + escapeHtml(leg.depart) + "</dd>";
      if (leg.arrive) dh += "<dt>Llegada</dt><dd>" + escapeHtml(leg.arrive) + (leg.arriveNextDay ? " (día siguiente)" : "") + "</dd>";
      if (leg.operator) dh += "<dt>Operador</dt><dd>" + escapeHtml(leg.operator) + "</dd>";
      if (leg.price) dh += "<dt>Precio</dt><dd>" + escapeHtml(leg.price) + "</dd>";
      dh += "<dt>Estado</dt><dd>" + escapeHtml(bookingLabel(leg.booking)) + "</dd>";
      dh += "</dl>";
      if (leg.notes) dh += '<p class="leg-notes">' + escapeHtml(leg.notes) + "</p>";
      detail.innerHTML = dh;
      detail.hidden = true;

      top.addEventListener("click", function () { detail.hidden = !detail.hidden; });
      row.appendChild(top);
      row.appendChild(detail);
      host.appendChild(row);
    });
  }

  /* ---- Escenarios ---- */

  function renderScenarios() {
    var host = byId("scenarios-list");
    if (!host) return;
    if (!SCENARIOS.length) { showEmpty("scenarios-empty", true); return; }

    SCENARIOS.forEach(function (sc) {
      var cls = "scenario-card";
      if (sc.status === "elegido") cls += " scenario-card--current";
      if (sc.status === "descartado") cls += " scenario-card--dropped";
      var card = el("article", { class: cls });
      var h = '<div class="scenario-card__top"><h3 class="scenario-card__name">' + escapeHtml(sc.name || "") + "</h3>";
      if (sc.tag) h += '<span class="scenario-card__tag">' + escapeHtml(sc.tag) + "</span>";
      h += "</div>";
      if (sc.nights) h += '<p class="scenario-card__nights">' + escapeHtml(sc.nights) + "</p>";
      if (sc.summary) h += '<p class="scenario-card__summary">' + escapeHtml(sc.summary) + "</p>";
      if ((sc.changes || []).length) {
        h += '<ul class="scenario-card__changes">';
        sc.changes.forEach(function (c) {
          h += "<li><span>" + escapeHtml(c.label || "") + "</span><strong>" + escapeHtml(c.value || "") + "</strong></li>";
        });
        h += "</ul>";
      }
      if (sc.pros) h += '<p class="scenario-card__pro"><strong>A favor:</strong> ' + escapeHtml(sc.pros) + "</p>";
      if (sc.cons) h += '<p class="scenario-card__con"><strong>En contra:</strong> ' + escapeHtml(sc.cons) + "</p>";
      card.innerHTML = h;
      host.appendChild(card);
    });
  }

  /* ---- Checklist ---- */

  var CHECK_KEY = "eurotrip2027_checklist_v1";

  function loadChecks() {
    try { var raw = storeGet(CHECK_KEY); return raw ? JSON.parse(raw) : {}; } catch (e) { return {}; }
  }
  function saveChecks(s) { storeSet(CHECK_KEY, JSON.stringify(s)); }

  function renderChecklist() {
    var host = byId("checklist-groups");
    if (!host) return;
    if (!CHECKLIST.length) { showEmpty("checklist-empty", true); return; }

    var checks = loadChecks();
    var groups = {};
    CHECKLIST.forEach(function (it) {
      var g = it.group || "Otros";
      (groups[g] = groups[g] || []).push(it);
    });

    function updateCounters() {
      var done = CHECKLIST.filter(function (i) { return checks[i.id]; }).length;
      var total = CHECKLIST.length;
      var c = byId("checklist-total-counter");
      if (c) c.textContent = done === total ? "¡Todo listo! " + total + " de " + total : "Faltan " + (total - done) + " de " + total;
      var fill = byId("checklist-progress-fill");
      if (fill) fill.style.width = (total ? (done / total) * 100 : 0) + "%";
      Object.keys(groups).forEach(function (g) {
        var node = host.querySelector('[data-count="' + g + '"]');
        if (!node) return;
        var items = groups[g];
        var d = items.filter(function (i) { return checks[i.id]; }).length;
        node.textContent = d + "/" + items.length;
      });
    }

    Object.keys(groups).forEach(function (g) {
      var box = el("div", { class: "checklist-group" });
      box.innerHTML = '<div class="checklist-group__head"><span class="checklist-group__name">' +
        escapeHtml(g) + '</span><span class="checklist-group__count" data-count="' + escapeHtml(g) + '"></span></div>';

      groups[g].forEach(function (it) {
        var row = el("label", { class: "checklist-item" + (checks[it.id] ? " done" : "") });
        var cb = el("input", { type: "checkbox" });
        cb.checked = !!checks[it.id];
        cb.addEventListener("change", function () {
          checks[it.id] = cb.checked;
          saveChecks(checks);
          row.classList.toggle("done", cb.checked);
          updateCounters();
        });
        var body = el("div", { class: "checklist-item__body" });
        var bh = '<span class="checklist-item__text">' + escapeHtml(it.text || "");
        if (it.priority) bh += '<span class="prio prio--' + escapeHtml(it.priority) + '">' + escapeHtml(it.priority) + "</span>";
        bh += "</span>";
        if (it.when) bh += '<span class="checklist-item__when">' + escapeHtml(it.when) + "</span>";
        if (it.detail) bh += '<p class="checklist-item__detail">' + escapeHtml(it.detail) + "</p>";
        body.innerHTML = bh;
        row.appendChild(cb);
        row.appendChild(body);
        box.appendChild(row);
      });

      host.appendChild(box);
    });

    updateCounters();
  }

  /* ---------------------------------------------------------
     Buscador
     --------------------------------------------------------- */

  function buildIndex() {
    var idx = [];
    DAYS.forEach(function (d) {
      var owner = dayCity[d.date];
      var city = stopsById[owner];
      var where = (city ? city.city : "Viaje") + " · " + fmtShort(d.date);
      idx.push({ where: where, text: d.title || "", cityId: owner, tab: "plan", date: d.date });
      (d.items || []).forEach(function (it) {
        idx.push({
          where: where,
          text: (it.time ? it.time + " · " : "") + (it.text || ""),
          cityId: owner, tab: "plan", date: d.date,
        });
      });
    });
    Object.keys(PLACES).forEach(function (pid) {
      var p = PLACES[pid];
      var owner = stopsById[pid] ? pid : (DAYTRIPS.find(function (t) { return t.id === pid; }) || {}).baseId;
      (p.tips || []).forEach(function (t) {
        idx.push({ where: p.name + " · tip", text: t.title + ": " + t.text, cityId: owner, tab: "lugar" });
      });
    });
    Object.keys(STAYS).forEach(function (sid) {
      (STAYS[sid].candidates || []).forEach(function (c) {
        idx.push({
          where: (STAYS[sid].city || sid) + " · dormir",
          text: c.name + " — " + (c.area || "") + " · " + (c.price || ""),
          cityId: sid, tab: "dormir",
        });
      });
    });
    CHECKLIST.forEach(function (it) {
      idx.push({ where: "Checklist · " + (it.group || ""), text: it.text, info: "checklist" });
    });
    LEGS.forEach(function (l) {
      var f = stopsById[l.fromId], t = stopsById[l.toId];
      idx.push({
        where: "Tramo · " + fmtShort(l.date),
        text: (f ? f.city : l.fromId) + " → " + (t ? t.city : l.toId) + " · " + (MODE_LABELS[l.mode] || l.mode),
        info: "tramos",
      });
    });
    return idx;
  }

  var searchIndex = null;

  function normalize(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  function setupSearch() {
    var wrap = byId("search-wrap");
    var input = byId("search-input");
    var results = byId("search-results");
    var btn = byId("btn-search");
    var close = byId("search-close");
    if (!wrap || !input || !results || !btn) return;

    function open() {
      wrap.hidden = false;
      btn.classList.add("active");
      input.focus();
    }
    function hide() {
      wrap.hidden = true;
      btn.classList.remove("active");
      input.value = "";
      results.innerHTML = "";
    }

    btn.addEventListener("click", function () { wrap.hidden ? open() : hide(); });
    if (close) close.addEventListener("click", hide);

    input.addEventListener("input", function () {
      var q = normalize(input.value.trim());
      results.innerHTML = "";
      if (q.length < 2) return;
      if (!searchIndex) searchIndex = buildIndex();

      var hits = searchIndex.filter(function (h) {
        return normalize(h.where + " " + h.text).indexOf(q) !== -1;
      }).slice(0, 25);

      if (!hits.length) {
        results.innerHTML = '<p class="empty-note">No encontramos nada con esa búsqueda.</p>';
        return;
      }
      hits.forEach(function (h) {
        var b = el("button", { type: "button", class: "search-hit" });
        b.innerHTML = '<span class="search-hit__where">' + escapeHtml(h.where) + "</span>" +
          '<span class="search-hit__text">' + escapeHtml(h.text) + "</span>";
        b.addEventListener("click", function () {
          hide();
          if (h.info) {
            if (!state.infoOpen) openInfo();
            var tab = byId("info-tabs").querySelector('[data-itab="' + h.info + '"]');
            if (tab) tab.click();
          } else if (h.cityId) {
            if (state.infoOpen) closeInfo();
            state.cityTab = h.tab || "plan";
            Array.prototype.forEach.call(byId("city-tabs").querySelectorAll(".tab"), function (t) {
              t.classList.toggle("active", t.getAttribute("data-tab") === state.cityTab);
            });
            if (h.date) state.dayDate = h.date;
            selectCityKeepingTab(h.cityId);
          }
        });
        results.appendChild(b);
      });
    });
  }

  function selectCityKeepingTab(cityId) {
    state.cityId = cityId;
    renderCities();
    renderDayChips();
    renderCityBody();
  }

  /* ---------------------------------------------------------
     MAPA
     --------------------------------------------------------- */

  var map = null;
  var markersByStopId = {};
  var allLatLngs = [];
  var daytripsLayer = null;
  var legLayersByMode = {};
  var stopsLayer = null;
  var POPUP_OPTS = { maxWidth: 250, minWidth: 220, autoPanPadding: [20, 20] };
  var POPUP_TIPS = 2;

  function quadCurve(p0, pc, p1, segments) {
    var pts = [];
    for (var i = 0; i <= segments; i++) {
      var t = i / segments;
      pts.push([
        (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * pc[0] + t * t * p1[0],
        (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * pc[1] + t * t * p1[1],
      ]);
    }
    return pts;
  }

  function controlPoint(p0, p1, factor) {
    var dLat = p1[0] - p0[0], dLng = p1[1] - p0[1];
    var dist = Math.sqrt(dLat * dLat + dLng * dLng) || 0.0001;
    return [
      (p0[0] + p1[0]) / 2 + (-dLng / dist) * dist * factor,
      (p0[1] + p1[1]) / 2 + (dLat / dist) * dist * factor,
    ];
  }

  function stopIcon(stop, number) {
    var color = bookingColor(stop.booking);
    var filled = stop.fix === "fijo";
    var size = stop.isHome ? 28 : 24;
    var style = stop.isHome
      ? "background:#fff;border:3px solid " + color + ";"
      : filled
        ? "background:" + color + ";border:2px solid rgba(255,255,255,0.9);color:#fff;"
        : "background:var(--card);border:2px dashed " + color + ";color:" + color + ";";
    var label = stop.isHome ? "★" : (number || "");
    return L.divIcon({
      className: "trip-marker",
      html: '<div style="width:' + size + "px;height:" + size + "px;border-radius:50%;box-sizing:border-box;" +
        "display:flex;align-items:center;justify-content:center;font:700 11px/1 " +
        "-apple-system,sans-serif;box-shadow:0 1px 4px rgba(0,0,0,.3);" + style + '">' + label + "</div>",
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
    });
  }

  function placeTipsHtml(id, limit) {
    var p = PLACES[id];
    if (!p || !(p.tips || []).length) return "";
    var shown = typeof limit === "number" ? p.tips.slice(0, limit) : p.tips;
    var h = '<ul class="popup-tips">';
    shown.forEach(function (t) { h += "<li><strong>" + escapeHtml(t.title) + ":</strong> " + escapeHtml(t.text) + "</li>"; });
    h += "</ul>";
    var rest = p.tips.length - shown.length;
    if (rest > 0) h += '<p class="popup-more">+ ' + rest + (rest === 1 ? " tip más" : " tips más") + ' en la pestaña "El lugar"</p>';
    return h;
  }

  function placeImgHtml(id) {
    var p = PLACES[id];
    if (!p || !p.image || !p.image.url) return "";
    return '<img class="popup-img" src="' + escapeHtml(p.image.url) + '" alt="' +
      escapeHtml(p.image.alt || p.name) + '" loading="lazy" onerror="this.remove()">';
  }

  function badge(text, color) {
    return '<span class="popup-badge" style="background:' + color + '">' + escapeHtml(text) + "</span>";
  }

  function stopPopup(stop) {
    var h = '<p class="popup-title">' + escapeHtml(stop.city) + "</p>";
    if (stop.isHome) return h + "<p>Punto de partida y de regreso.</p>";
    var depart = addDays(stop.arrive, stop.nights);
    h += '<p class="popup-sub">' + escapeHtml(stop.country || "") + "</p>";
    h += "<p>" + fmtDate(stop.arrive) + " → " + fmtDate(depart) + " · " + stop.nights +
      (stop.nights === 1 ? " noche" : " noches") + "</p>";
    h += badge(stop.fix === "fijo" ? "Fijo" : "Flexible", stop.fix === "fijo" ? cssVar("--mode-avion") : cssVar("--neutral"));
    h += badge(bookingLabel(stop.booking), bookingColor(stop.booking));
    if (stop.lodging) h += "<p>" + escapeHtml(stop.lodging) + "</p>";
    if (stop.summary) h += "<p>" + escapeHtml(stop.summary) + "</p>";
    h += placeImgHtml(stop.id);
    h += placeTipsHtml(stop.id, POPUP_TIPS);
    return h;
  }

  function tripPopup(trip) {
    var h = '<p class="popup-title">' + escapeHtml(trip.name) + "</p>";
    h += '<p class="popup-sub">Excursión · ' + fmtDate(trip.date) + "</p>";
    h += badge(trip.fix === "fijo" ? "Fijo" : "Flexible", trip.fix === "fijo" ? cssVar("--mode-avion") : cssVar("--neutral"));
    h += badge(bookingLabel(trip.booking), bookingColor(trip.booking));
    if (trip.summary) h += "<p>" + escapeHtml(trip.summary) + "</p>";
    h += placeImgHtml(trip.id);
    h += placeTipsHtml(trip.id, POPUP_TIPS);
    return h;
  }

  function legPopup(leg) {
    var f = stopsById[leg.fromId], t = stopsById[leg.toId];
    var h = '<p class="popup-title">' + escapeHtml((f ? f.city : leg.fromId) + " → " + (t ? t.city : leg.toId)) + "</p>";
    h += '<p class="popup-sub">' + escapeHtml(MODE_LABELS[leg.mode] || leg.mode) + " · " + fmtDate(leg.date) + "</p>";
    if (leg.depart) h += "<p>Sale " + escapeHtml(leg.depart) + (leg.arrive ? " · llega " + escapeHtml(leg.arrive) : "") + "</p>";
    if (leg.duration) h += "<p>Duración: " + escapeHtml(leg.duration) + "</p>";
    if (leg.operator) h += "<p>" + escapeHtml(leg.operator) + "</p>";
    if (leg.price) h += "<p><strong>" + escapeHtml(leg.price) + "</strong></p>";
    h += badge(leg.fix === "fijo" ? "Fijo" : "Flexible", leg.fix === "fijo" ? cssVar("--mode-avion") : cssVar("--neutral"));
    h += badge(bookingLabel(leg.booking), bookingColor(leg.booking));
    if (leg.notes) h += "<p>" + escapeHtml(leg.notes) + "</p>";
    return h;
  }

  function fitAll() {
    if (map && allLatLngs.length) map.fitBounds(L.latLngBounds(allLatLngs), { padding: [28, 28] });
  }

  function rebuildMapLayers() {
    if (!map) return;
    if (stopsLayer) map.removeLayer(stopsLayer);
    if (daytripsLayer) map.removeLayer(daytripsLayer);
    Object.keys(legLayersByMode).forEach(function (m) {
      legLayersByMode[m].forEach(function (l) { map.removeLayer(l); });
    });
    legLayersByMode = {};
    markersByStopId = {};
    allLatLngs = [];
    drawMapContents();
    applyFilters();
  }

  function drawMapContents() {
    stopsLayer = L.layerGroup().addTo(map);
    daytripsLayer = L.layerGroup().addTo(map);

    var ordered = STOPS.filter(function (s) { return !s.isHome; }).slice().sort(function (a, b) {
      return String(a.arrive).localeCompare(String(b.arrive));
    });
    var numById = {};
    ordered.forEach(function (s, i) { numById[s.id] = i + 1; });

    STOPS.forEach(function (stop) {
      if (typeof stop.lat !== "number" || typeof stop.lng !== "number") return;
      var ll = [stop.lat, stop.lng];
      allLatLngs.push(ll);
      var m = L.marker(ll, { icon: stopIcon(stop, numById[stop.id]), title: stop.city })
        .bindPopup(stopPopup(stop), POPUP_OPTS);
      m.addTo(stopsLayer);
      markersByStopId[stop.id] = m;
    });

    DAYTRIPS.forEach(function (trip) {
      if (typeof trip.lat !== "number" || typeof trip.lng !== "number") return;
      var ll = [trip.lat, trip.lng];
      allLatLngs.push(ll);
      L.marker(ll, {
        icon: L.divIcon({
          className: "trip-marker",
          html: '<div style="width:11px;height:11px;border-radius:50%;background:var(--card);' +
            "border:2px solid " + bookingColor(trip.booking) + ';box-shadow:0 1px 3px rgba(0,0,0,.3)"></div>',
          iconSize: [11, 11], iconAnchor: [5.5, 5.5],
        }),
        title: trip.name,
      }).bindPopup(tripPopup(trip), POPUP_OPTS).addTo(daytripsLayer);
    });

    LEGS.forEach(function (leg) {
      var a = stopsById[leg.fromId], b = stopsById[leg.toId];
      if (!a || !b) return;
      var p0 = [a.lat, a.lng], p1 = [b.lat, b.lng];
      var pts = leg.mode === "avion" ? quadCurve(p0, controlPoint(p0, p1, 0.18), p1, 48) : [p0, p1];
      var line = L.polyline(pts, {
        color: modeColor(leg.mode),
        weight: leg.mode === "avion" ? 2 : 3,
        opacity: 0.85,
        dashArray: leg.fix === "flexible" ? "6,6" : null,
      }).bindPopup(legPopup(leg), POPUP_OPTS);
      line.addTo(map);
      (legLayersByMode[leg.mode] = legLayersByMode[leg.mode] || []).push(line);
    });
  }

  function applyFilters() {
    var showTrips = byId("filter-daytrips");
    if (daytripsLayer && showTrips) {
      if (showTrips.checked) map.addLayer(daytripsLayer);
      else map.removeLayer(daytripsLayer);
    }
    Array.prototype.forEach.call(document.querySelectorAll(".filter-mode"), function (cb) {
      var mode = cb.getAttribute("data-mode");
      (legLayersByMode[mode] || []).forEach(function (line) {
        if (cb.checked) map.addLayer(line);
        else map.removeLayer(line);
      });
    });
  }

  function setupTouchGate() {
    var isTouch = false;
    try {
      isTouch = !!(window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches);
    } catch (e) { isTouch = false; }
    if (!isTouch || !map) return;
    var wrap = document.querySelector(".map-wrap");
    if (!wrap) return;

    var handlers = ["dragging", "touchZoom", "doubleClickZoom", "boxZoom", "keyboard"];
    handlers.forEach(function (h) { if (map[h] && map[h].disable) map[h].disable(); });

    var gate = el("div", { class: "map-gate" }, "<span>Toca para mover el mapa</span>");
    wrap.appendChild(gate);
    gate.addEventListener("click", function () {
      handlers.forEach(function (h) { if (map[h] && map[h].enable) map[h].enable(); });
      gate.remove();
      if (map.invalidateSize) map.invalidateSize();
    });
  }

  function initMap() {
    if (typeof L === "undefined") {
      showEmpty("map-empty", true);
      var n = byId("map-empty");
      if (n) n.textContent = "No se pudo cargar Leaflet (sin conexión al CDN).";
      return;
    }
    if (!STOPS.length) { showEmpty("map-empty", true); return; }

    map = L.map("map", { scrollWheelZoom: true });

    // Teselas de Esri: no exigen llave ni cabecera Referer, así que el sitio
    // funciona también abriendo el archivo con doble clic (file://).
    var ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services/";
    var ATTR = 'Teselas &copy; <a href="https://www.esri.com">Esri</a> y colaboradores';
    function esri(service) {
      return L.tileLayer(ESRI + service + "/MapServer/tile/{z}/{y}/{x}", { maxZoom: 18, attribution: ATTR });
    }
    var bases = {
      "Calles": esri("World_Street_Map"),
      "Relieve": esri("World_Topo_Map"),
      "Satélite": esri("World_Imagery"),
      "Gris claro": esri("Canvas/World_Light_Gray_Base"),
      "Gris oscuro": esri("Canvas/World_Dark_Gray_Base"),
      "OpenStreetMap (requiere servidor local)": L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; colaboradores de <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }),
    };
    var dark = document.documentElement.dataset.theme === "dark";
    (dark ? bases["Gris oscuro"] : bases["Calles"]).addTo(map);
    L.control.layers(bases, null, { position: "topright", collapsed: true }).addTo(map);

    drawMapContents();
    fitAll();

    var reset = byId("btn-reset-view");
    if (reset) reset.addEventListener("click", fitAll);
    var filters = byId("map-filters");
    if (filters) filters.addEventListener("change", applyFilters);

    setupTouchGate();
  }

  /* ---------------------------------------------------------
     Arranque
     --------------------------------------------------------- */

  function init() {
    try { renderHero(); } catch (e) { /* no-op */ }
    try { setupTheme(); } catch (e) { /* no-op */ }
    try { renderCities(); } catch (e) { /* no-op */ }
    try { setupCityTabs(); } catch (e) { /* no-op */ }
    try { renderDayChips(); } catch (e) { /* no-op */ }
    try { renderCityBody(); } catch (e) { /* no-op */ }
    try { setupInfoView(); } catch (e) { /* no-op */ }
    try { initMap(); } catch (e) { showEmpty("map-empty", true); }
    try { renderLegs(); } catch (e) { showEmpty("legs-empty", true); }
    try { renderScenarios(); } catch (e) { showEmpty("scenarios-empty", true); }
    try { renderChecklist(); } catch (e) { showEmpty("checklist-empty", true); }
    try { setupSearch(); } catch (e) { /* no-op */ }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
