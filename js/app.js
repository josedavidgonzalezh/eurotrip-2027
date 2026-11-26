/* ============================================================
   Eurotrip 2027 — app.js
   JS plano, sin módulos. Renderiza contra los contratos de
   TRIP / STOPS / DAYTRIPS / LEGS / DAYS / CHECKLIST / PLACES
   definidos en data.js y places.js. Defensivo: si algo falta,
   muestra un aviso en la sección en vez de romper la página.
   ============================================================ */
(function () {
  "use strict";

  /* ---------------------------------------------------------
     Utilidades generales
     --------------------------------------------------------- */

  function safeArray(v) { return Array.isArray(v) ? v : []; }
  function safeObject(v) { return v && typeof v === "object" ? v : {}; }

  function qs(sel) { return document.querySelector(sel); }
  function qsa(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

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
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showEmpty(emptyId, show) {
    var node = document.getElementById(emptyId);
    if (node) node.hidden = !show;
  }

  /* ---- Fechas en español, sin Intl ni locale del navegador ---- */

  var WEEKDAYS_ES = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
  var MONTHS_ES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

  function parseISODate(iso) {
    if (typeof iso !== "string") return null;
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
    if (!m) return null;
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    if (isNaN(d.getTime())) return null;
    return d;
  }

  function formatDateEs(iso) {
    var d = parseISODate(iso);
    if (!d) return iso || "";
    return WEEKDAYS_ES[d.getUTCDay()] + " " + d.getUTCDate() + " " + MONTHS_ES[d.getUTCMonth()];
  }

  function addDaysISO(iso, n) {
    var d = parseISODate(iso);
    if (!d) return iso;
    d.setUTCDate(d.getUTCDate() + (n || 0));
    var y = d.getUTCFullYear();
    var mo = String(d.getUTCMonth() + 1).padStart(2, "0");
    var da = String(d.getUTCDate()).padStart(2, "0");
    return y + "-" + mo + "-" + da;
  }

  /* ---------------------------------------------------------
     localStorage defensivo
     --------------------------------------------------------- */

  var STORAGE_KEY = "eurotrip2027_checklist_v1";

  function loadChecklistState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveChecklistState(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* sin storage disponible: seguimos funcionando sin persistir */
    }
  }

  /* ---------------------------------------------------------
     Colores (leídos de las variables CSS para respetar el tema)
     --------------------------------------------------------- */

  function cssVar(name, fallback) {
    try {
      var v = getComputedStyle(document.documentElement).getPropertyValue(name);
      return v && v.trim() ? v.trim() : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function bookingColor(booking) {
    if (booking === "comprado") return cssVar("--ok", "#4f7a4a");
    if (booking === "pendiente") return cssVar("--todo", "#c08a2e");
    return cssVar("--muted", "#9a9284");
  }

  var MODE_LABELS = {
    avion: "Avión",
    tren: "Tren",
    carro: "Carro",
    ferry: "Ferry",
    catamaran: "Catamarán",
  };

  function modeColor(mode) {
    var map = {
      avion: "--mode-avion",
      tren: "--mode-tren",
      carro: "--mode-carro",
      ferry: "--mode-ferry",
      catamaran: "--mode-catamaran",
    };
    return cssVar(map[mode] || "--mode-carro", "#7a7a7a");
  }

  function bookingLabel(booking) {
    if (booking === "comprado") return "Comprado";
    if (booking === "pendiente") return "Pendiente";
    if (booking === "no-aplica") return "No aplica";
    return booking || "—";
  }

  /* ===========================================================
     DATOS (desde data.js / places.js — pueden faltar)
     =========================================================== */

  var TRIP = safeObject(window.TRIP);
  var STOPS = safeArray(window.STOPS);
  var DAYTRIPS = safeArray(window.DAYTRIPS);
  var LEGS = safeArray(window.LEGS);
  var DAYS = safeArray(window.DAYS);
  var CHECKLIST = safeArray(window.CHECKLIST);
  var PLACES = safeObject(window.PLACES);

  var stopsById = {};
  STOPS.forEach(function (s) { if (s && s.id) stopsById[s.id] = s; });

  /* ===========================================================
     Cabecera
     =========================================================== */

  function renderHeader() {
    if (TRIP.subtitle) {
      var sub = document.getElementById("subtitle");
      if (sub) sub.textContent = TRIP.subtitle;
    }
    var pills = document.getElementById("header-pills");
    if (pills && TRIP.start && TRIP.end) {
      var p = pills.children;
      if (p[0]) p[0].textContent = formatDateEs(TRIP.start) + " → " + formatDateEs(TRIP.end);
      if (p[1] && TRIP.nights) p[1].textContent = TRIP.nights + " noches";
    }
  }

  /* ===========================================================
     MAPA
     =========================================================== */

  var map = null;
  var markersByStopId = {};
  var allBoundsLatLngs = [];
  var daytripsLayer = null;
  var legLayersByMode = {};

  function stopLatLng(stop) { return [stop.lat, stop.lng]; }

  // Solo en dispositivos táctiles sin mouse. Devuelve el control del mapa al
  // tocarlo una vez; en escritorio no hace nada.
  function setupTouchGate() {
    var isTouch = false;
    try {
      isTouch = !!(window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches);
    } catch (e) {
      isTouch = false;
    }
    if (!isTouch || !map) return;

    var wrap = document.querySelector(".map-wrap");
    if (!wrap) return;

    ["dragging", "touchZoom", "doubleClickZoom", "boxZoom", "keyboard"].forEach(function (h) {
      if (map[h] && map[h].disable) map[h].disable();
    });

    var gate = el("div", { class: "map-gate" }, "<span>Toca para mover el mapa</span>");
    wrap.appendChild(gate);

    gate.addEventListener("click", function () {
      ["dragging", "touchZoom", "doubleClickZoom", "boxZoom", "keyboard"].forEach(function (h) {
        if (map[h] && map[h].enable) map[h].enable();
      });
      gate.remove();
      if (map.invalidateSize) map.invalidateSize();
    });
  }

  function quadraticBezierPoints(p0, pc, p1, segments) {
    var pts = [];
    for (var i = 0; i <= segments; i++) {
      var t = i / segments;
      var lat = (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * pc[0] + t * t * p1[0];
      var lng = (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * pc[1] + t * t * p1[1];
      pts.push([lat, lng]);
    }
    return pts;
  }

  function controlPointFor(p0, p1, factor) {
    var midLat = (p0[0] + p1[0]) / 2;
    var midLng = (p0[1] + p1[1]) / 2;
    var dLat = p1[0] - p0[0];
    var dLng = p1[1] - p0[1];
    var dist = Math.sqrt(dLat * dLat + dLng * dLng) || 0.0001;
    // perpendicular unit vector in (lat,lng) space
    var nLat = -dLng / dist;
    var nLng = dLat / dist;
    var offset = dist * factor;
    return [midLat + nLat * offset, midLng + nLng * offset];
  }

  function makeStopIcon(stop, number) {
    var color = bookingColor(stop.booking);
    var filled = stop.fix === "fijo";
    var size = stop.isHome ? 30 : 26;
    var inner;
    if (stop.isHome) {
      inner =
        'background:#fff;border:3px solid ' + color + ';' +
        'display:flex;align-items:center;justify-content:center;' +
        'font-size:14px;line-height:1;';
    } else if (filled) {
      inner =
        "background:" + color + ";border:2px solid rgba(0,0,0,0.3);" +
        "display:flex;align-items:center;justify-content:center;" +
        "color:#fff;font-weight:700;font-size:11px;";
    } else {
      inner =
        "background:rgba(255,255,255,0.9);border:3px dashed " + color + ";" +
        "display:flex;align-items:center;justify-content:center;" +
        "color:" + color + ";font-weight:700;font-size:11px;";
    }
    var label = stop.isHome ? "🏠" : (number != null ? number : "");
    var html =
      '<div style="width:' + size + 'px;height:' + size + 'px;border-radius:50%;box-sizing:border-box;' +
      inner + '">' + label + "</div>";
    return L.divIcon({ className: "trip-marker-icon", html: html, iconSize: [size, size], iconAnchor: [size / 2, size / 2] });
  }

  function makeDaytripIcon(trip) {
    var color = bookingColor(trip.booking);
    var filled = trip.fix === "fijo";
    var size = 14;
    var style = filled
      ? "background:" + color + ";border:2px solid rgba(0,0,0,0.25);"
      : "background:rgba(255,255,255,0.85);border:2px dashed " + color + ";";
    var html = '<div style="width:' + size + "px;height:" + size + "px;border-radius:50%;box-sizing:border-box;" + style + '"></div>';
    return L.divIcon({ className: "trip-marker-icon", html: html, iconSize: [size, size], iconAnchor: [size / 2, size / 2] });
  }

  function placeImageHtml(id) {
    var place = PLACES[id];
    if (!place || !place.image || !place.image.url) return "";
    var alt = escapeHtml(place.image.alt || place.name || "");
    return (
      '<img class="popup-img" src="' + escapeHtml(place.image.url) + '" alt="' + alt + '" loading="lazy" ' +
      'onerror="this.outerHTML=\'<div class=&quot;popup-img&quot; style=&quot;display:flex;align-items:center;justify-content:center;' +
      'background:linear-gradient(135deg,#2c4a5e,#c1603f);color:#fff;font-weight:700;text-align:center;padding:0.5rem;&quot;>' +
      escapeHtml(place.name || "") + '<\\/div>\'"' +
      ">"
    );
  }

  // Opciones comunes de los popups: angostos, con espacio para el autopan.
  var POPUP_OPTS = { maxWidth: 260, minWidth: 220, autoPanPadding: [24, 24] };

  // En el popup solo caben unos pocos tips; el resto se lee en "Lugares".
  var POPUP_TIPS = 2;

  function placeTipsHtml(id, limit) {
    var place = PLACES[id];
    if (!place || !Array.isArray(place.tips) || !place.tips.length) return "";
    var all = place.tips;
    var shown = typeof limit === "number" ? all.slice(0, limit) : all;
    var items = shown
      .map(function (t) {
        return "<li><strong>" + escapeHtml(t.title || "") + ":</strong> " + escapeHtml(t.text || "") + "</li>";
      })
      .join("");
    var html = '<ul class="popup-tips">' + items + "</ul>";
    var rest = all.length - shown.length;
    if (rest > 0) {
      html +=
        '<p class="popup-more">+ ' + rest + (rest === 1 ? " tip más" : " tips más") +
        ' en <a href="#lugares">Lugares</a></p>';
    }
    return html;
  }

  function badgeHtml(text, color) {
    return '<span class="popup-badge" style="background:' + color + ';">' + escapeHtml(text) + "</span>";
  }

  function stopPopupHtml(stop) {
    var depart = stop.nights ? addDaysISO(stop.arrive, stop.nights) : stop.arrive;
    var html = '<p class="popup-title">' + escapeHtml(stop.city) + "</p>";
    if (!stop.isHome) {
      html += '<p class="popup-sub">' + escapeHtml(stop.country || "") + "</p>";
      html += "<p>" + formatDateEs(stop.arrive) + " → " + formatDateEs(depart);
      html += " · " + (stop.nights || 0) + (stop.nights === 1 ? " noche" : " noches") + "</p>";
      if (stop.lodging) html += "<p>" + escapeHtml(stop.lodging) + "</p>";
      if (stop.summary) html += "<p>" + escapeHtml(stop.summary) + "</p>";
      html += badgeHtml(bookingLabel(stop.booking), bookingColor(stop.booking));
      html += badgeHtml(stop.fix === "fijo" ? "Fijo" : "Flexible", stop.fix === "fijo" ? cssVar("--azul", "#2c4a5e") : cssVar("--terracotta", "#c1603f"));
    } else {
      html += "<p>Casa — Bogotá</p>";
    }
    html += placeImageHtml(stop.id);
    html += placeTipsHtml(stop.id, POPUP_TIPS);
    return html;
  }

  function daytripPopupHtml(trip) {
    var html = '<p class="popup-title">' + escapeHtml(trip.name) + "</p>";
    html += '<p class="popup-sub">' + formatDateEs(trip.date) + "</p>";
    if (trip.summary) html += "<p>" + escapeHtml(trip.summary) + "</p>";
    html += badgeHtml(bookingLabel(trip.booking), bookingColor(trip.booking));
    html += badgeHtml(trip.fix === "fijo" ? "Fijo" : "Flexible", trip.fix === "fijo" ? cssVar("--azul", "#2c4a5e") : cssVar("--terracotta", "#c1603f"));
    html += placeImageHtml(trip.id);
    html += placeTipsHtml(trip.id, POPUP_TIPS);
    return html;
  }

  function legPopupHtml(leg) {
    var from = stopsById[leg.fromId];
    var to = stopsById[leg.toId];
    var fromName = from ? from.city : leg.fromId;
    var toName = to ? to.city : leg.toId;
    var html = '<p class="popup-title">' + escapeHtml(fromName) + " → " + escapeHtml(toName) + "</p>";
    html += '<p class="popup-sub">' + (MODE_LABELS[leg.mode] || leg.mode) + " · " + formatDateEs(leg.date) + "</p>";
    var times = [];
    if (leg.depart) times.push("Sale " + leg.depart);
    if (leg.arrive) times.push("Llega " + leg.arrive + (leg.arriveNextDay ? " (+1 día)" : ""));
    if (times.length) html += "<p>" + times.join(" · ") + "</p>";
    if (leg.duration) html += "<p>Duración: " + escapeHtml(leg.duration) + "</p>";
    if (leg.operator) html += "<p>" + escapeHtml(leg.operator) + "</p>";
    if (leg.price) html += "<p>Precio: " + escapeHtml(leg.price) + "</p>";
    if (leg.notes) html += "<p>" + escapeHtml(leg.notes) + "</p>";
    html += badgeHtml(bookingLabel(leg.booking), bookingColor(leg.booking));
    html += badgeHtml(leg.fix === "fijo" ? "Fijo" : "Flexible", leg.fix === "fijo" ? cssVar("--azul", "#2c4a5e") : cssVar("--terracotta", "#c1603f"));
    return html;
  }

  function initMap() {
    var mapNode = document.getElementById("map");
    if (!mapNode) return;

    if (typeof L === "undefined") {
      showEmpty("map-empty", true);
      document.getElementById("map-empty").textContent = "No se pudo cargar Leaflet (sin conexión al CDN).";
      return;
    }

    if (!STOPS.length) {
      showEmpty("map-empty", true);
      return;
    }

    map = L.map("map", { scrollWheelZoom: true });

    // -------------------------------------------------------------------
    // Teselas (fondo del mapa)
    //
    // No se puede usar tile.openstreetmap.org directamente: su política de uso
    // bloquea las peticiones sin cabecera Referer, que es justo lo que manda el
    // navegador al abrir este archivo con file://. CARTO tampoco sirve: desde
    // 2024 devuelve una imagen "API KEY REQUIRED" en vez del mapa.
    //
    // Esri (ArcGIS Online) publica estos fondos sin llave y sin exigir Referer,
    // así que funcionan abriendo el index.html con doble clic.
    // -------------------------------------------------------------------
    var ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services/";
    var ESRI_ATTR = 'Teselas &copy; <a href="https://www.esri.com">Esri</a> y colaboradores';

    function esriLayer(service, attr) {
      return L.tileLayer(ESRI + service + "/MapServer/tile/{z}/{y}/{x}", {
        maxZoom: 18,
        attribution: attr || ESRI_ATTR,
      });
    }

    var baseLayers = {
      "Calles": esriLayer("World_Street_Map"),
      "Relieve": esriLayer("World_Topo_Map"),
      "Satélite": esriLayer("World_Imagery"),
      "Gris claro": esriLayer("Canvas/World_Light_Gray_Base"),
      "Gris oscuro": esriLayer("Canvas/World_Dark_Gray_Base"),
      // Solo funciona si el sitio se sirve por HTTP (python3 -m http.server).
      "OpenStreetMap (requiere servidor local)": L.tileLayer(
        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
          maxZoom: 19,
          attribution:
            '&copy; colaboradores de <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }
      ),
    };

    // Fondo inicial según el tema del sistema.
    var prefersDark = false;
    try {
      prefersDark = !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    } catch (e) {
      prefersDark = false;
    }
    (prefersDark ? baseLayers["Gris oscuro"] : baseLayers["Calles"]).addTo(map);

    L.control.layers(baseLayers, null, { position: "topright", collapsed: true }).addTo(map);

    // En móvil, un mapa a pantalla casi completa atrapa el scroll: arrastrar
    // con el dedo mueve el mapa y la página no baja. Hasta el primer toque el
    // mapa queda inerte y el dedo desliza la página por encima.
    setupTouchGate();

    var stopsLayer = L.layerGroup().addTo(map);
    daytripsLayer = L.layerGroup().addTo(map);

    // orden cronológico: ordenamos por arrive para numerar (bogota como origen, sin número)
    var orderable = STOPS.filter(function (s) { return !s.isHome; }).slice().sort(function (a, b) {
      return (a.arrive || "").localeCompare(b.arrive || "");
    });
    var numberById = {};
    orderable.forEach(function (s, i) { numberById[s.id] = i + 1; });

    STOPS.forEach(function (stop) {
      if (typeof stop.lat !== "number" || typeof stop.lng !== "number") return;
      var latlng = stopLatLng(stop);
      allBoundsLatLngs.push(latlng);
      var marker = L.marker(latlng, { icon: makeStopIcon(stop, numberById[stop.id]) });
      marker.bindPopup(stopPopupHtml(stop), POPUP_OPTS);
      marker.addTo(stopsLayer);
      markersByStopId[stop.id] = marker;
    });

    DAYTRIPS.forEach(function (trip) {
      if (typeof trip.lat !== "number" || typeof trip.lng !== "number") return;
      var latlng = [trip.lat, trip.lng];
      allBoundsLatLngs.push(latlng);
      var marker = L.marker(latlng, { icon: makeDaytripIcon(trip) });
      marker.bindPopup(daytripPopupHtml(trip), POPUP_OPTS);
      marker.addTo(daytripsLayer);
    });

    LEGS.forEach(function (leg) {
      var from = stopsById[leg.fromId];
      var to = stopsById[leg.toId];
      if (!from || !to) return;
      var p0 = stopLatLng(from);
      var p1 = stopLatLng(to);
      var color = modeColor(leg.mode);
      var dashArray = leg.fix === "flexible" ? "8, 8" : null;
      var latlngs;
      if (leg.mode === "avion") {
        var control = controlPointFor(p0, p1, 0.18);
        latlngs = quadraticBezierPoints(p0, control, p1, 48);
      } else {
        latlngs = [p0, p1];
      }
      var line = L.polyline(latlngs, {
        color: color,
        weight: 4,
        opacity: 0.85,
        dashArray: dashArray,
      });
      line.bindPopup(legPopupHtml(leg), POPUP_OPTS);
      if (!legLayersByMode[leg.mode]) legLayersByMode[leg.mode] = L.layerGroup().addTo(map);
      line.addTo(legLayersByMode[leg.mode]);
    });

    if (allBoundsLatLngs.length) {
      map.fitBounds(allBoundsLatLngs, { padding: [30, 30] });
    } else {
      map.setView([42, 14], 5);
    }

    setupMapFilters();
  }

  function setupMapFilters() {
    var daytripToggle = document.getElementById("filter-daytrips");
    if (daytripToggle) {
      daytripToggle.addEventListener("change", function () {
        if (!daytripsLayer || !map) return;
        if (daytripToggle.checked) map.addLayer(daytripsLayer);
        else map.removeLayer(daytripsLayer);
      });
    }

    qsa(".filter-mode").forEach(function (checkbox) {
      checkbox.addEventListener("change", function () {
        var mode = checkbox.getAttribute("data-mode");
        var layer = legLayersByMode[mode];
        if (!layer || !map) return;
        if (checkbox.checked) map.addLayer(layer);
        else map.removeLayer(layer);
      });
    });

    var resetBtn = document.getElementById("btn-reset-view");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (map && allBoundsLatLngs.length) {
          map.fitBounds(allBoundsLatLngs, { padding: [30, 30] });
        }
      });
    }
  }

  function focusOnStop(stopId) {
    var marker = markersByStopId[stopId];
    if (!marker || !map) return;
    map.panTo(marker.getLatLng());
    marker.openPopup();
  }

  /* ===========================================================
     ITINERARIO
     =========================================================== */

  function renderItinerary() {
    var container = document.getElementById("itinerary-list");
    if (!container) return;
    if (!DAYS.length) {
      showEmpty("itinerary-empty", true);
      return;
    }

    DAYS.forEach(function (day) {
      var card = el("div", { class: "day-card", "data-fix": day.fix || "flexible", tabindex: "0" });
      var weekday = day.weekday || (parseISODate(day.date) ? WEEKDAYS_ES[parseISODate(day.date).getUTCDay()] : "");
      var head = el(
        "div",
        { class: "day-card__head" },
        '<span class="day-card__date">' + escapeHtml(formatDateEs(day.date)) + '</span>' +
          '<span class="day-card__weekday">' + escapeHtml(weekday) + '</span>' +
          '<span class="day-card__title">' + escapeHtml(day.title || "") + "</span>"
      );
      card.appendChild(head);

      var list = el("ul", { class: "day-card__items" });
      safeArray(day.items).forEach(function (item) {
        var li = el("li", { class: "day-item", "data-booking": item.booking || "no-aplica" });
        li.innerHTML =
          '<span class="day-item__time">' + escapeHtml(item.time || "") + "</span>" +
          '<span class="day-item__text">' + escapeHtml(item.text || "") + "</span>";
        list.appendChild(li);
      });
      card.appendChild(list);

      if (day.baseId) {
        card.addEventListener("click", function () { focusOnStop(day.baseId); });
        card.addEventListener("mouseenter", function () { focusOnStop(day.baseId); });
        card.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            focusOnStop(day.baseId);
          }
        });
      }

      container.appendChild(card);
    });
  }

  /* ===========================================================
     TRAMOS (tabla)
     =========================================================== */

  function renderLegs() {
    var tbody = document.getElementById("legs-tbody");
    if (!tbody) return;
    if (!LEGS.length) {
      showEmpty("legs-empty", true);
      return;
    }

    LEGS.forEach(function (leg) {
      var from = stopsById[leg.fromId];
      var to = stopsById[leg.toId];
      var fromName = from ? from.city : leg.fromId;
      var toName = to ? to.city : leg.toId;
      var tr = el("tr", {});

      function cell(label, html) {
        var td = el("td", { "data-label": label });
        td.innerHTML = html;
        tr.appendChild(td);
      }

      cell("Fecha", escapeHtml(formatDateEs(leg.date)));
      cell("Origen → Destino", escapeHtml(fromName) + " → " + escapeHtml(toName));
      cell(
        "Modo",
        '<span class="mode-tag"><span class="mode-dot" style="background:' + modeColor(leg.mode) + ';"></span>' +
          escapeHtml(MODE_LABELS[leg.mode] || leg.mode) + "</span>"
      );
      cell("Salida", escapeHtml(leg.depart || "—"));
      cell("Llegada", escapeHtml(leg.arrive || "—") + (leg.arriveNextDay ? " (+1)" : ""));
      cell("Duración", escapeHtml(leg.duration || "—"));
      cell("Operador", escapeHtml(leg.operator || "—"));
      cell("Precio", escapeHtml(leg.price || "—"));
      cell(
        "Estado",
        '<span class="status-tag" style="background:' + bookingColor(leg.booking) + ';">' + escapeHtml(bookingLabel(leg.booking)) + "</span>"
      );

      tbody.appendChild(tr);
    });
  }

  /* ===========================================================
     DÓNDE DORMIR (candidatos de alojamiento)
     =========================================================== */

  var TYPE_LABELS = {
    hotel: "Hotel",
    airbnb: "Airbnb",
    apartamento: "Apartamento",
    "b&b": "B&B",
    pension: "Pensión",
    apartman: "Apartman",
    aparthotel: "Aparthotel",
  };

  function renderStays() {
    var host = document.getElementById("stays-list");
    if (!host) return;

    var STAYS = safeObject(window.STAYS);
    // Orden cronológico según las bases del viaje.
    var ids = STOPS.filter(function (s) { return STAYS[s.id]; }).map(function (s) { return s.id; });
    if (!ids.length) { showEmpty("stays-empty", true); return; }

    ids.forEach(function (id) {
      var data = STAYS[id];
      var stop = stopsById[id] || {};

      var block = el("div", { class: "stay-block" });
      var head = el("div", { class: "stay-block__head" });
      head.innerHTML =
        '<h3 class="stay-block__city">' + escapeHtml(data.city || stop.city || id) + "</h3>" +
        '<p class="stay-block__meta">' + escapeHtml(data.dates || "") +
        (data.nights ? " · " + data.nights + (data.nights === 1 ? " noche" : " noches") : "") + "</p>";
      if (data.areaAdvice) head.innerHTML += '<p class="stay-block__advice">' + escapeHtml(data.areaAdvice) + "</p>";
      if (data.avoid) head.innerHTML += '<p class="stay-block__avoid"><strong>Evitar:</strong> ' + escapeHtml(data.avoid) + "</p>";
      block.appendChild(head);

      var grid = el("div", { class: "stay-cards" });
      (data.candidates || []).forEach(function (c) {
        var card = el("article", { class: "stay-card" + (c.overBudget ? " stay-card--premium" : "") });
        var typeLabel = TYPE_LABELS[String(c.type || "").toLowerCase()] || c.type || "";
        var html = "";
        html += '<div class="stay-card__top">';
        html += '<h4 class="stay-card__name">' + escapeHtml(c.name || "") + "</h4>";
        if (typeLabel) html += '<span class="stay-card__type">' + escapeHtml(typeLabel) + "</span>";
        html += "</div>";
        if (c.overBudget) html += '<p class="stay-card__flag">Por encima del presupuesto</p>';
        if (c.area) html += '<p class="stay-card__area">' + escapeHtml(c.area) + "</p>";
        html += '<dl class="stay-card__facts">';
        if (c.price) html += "<dt>Precio</dt><dd>" + escapeHtml(c.price) + "</dd>";
        if (c.rating) html += "<dt>Reseñas</dt><dd>" + escapeHtml(c.rating) + "</dd>";
        html += "</dl>";
        if (c.why) html += '<p class="stay-card__why">' + escapeHtml(c.why) + "</p>";
        if (c.watch) html += '<p class="stay-card__watch"><strong>Ojo:</strong> ' + escapeHtml(c.watch) + "</p>";
        if (c.url) {
          html += '<a class="stay-card__link" href="' + escapeHtml(c.url) + '" target="_blank" rel="noopener">Ver el alojamiento →</a>';
        }
        card.innerHTML = html;
        grid.appendChild(card);
      });
      block.appendChild(grid);
      host.appendChild(block);
    });
  }

  /* ===========================================================
     DÍAS FLEXIBLES (escenarios)
     =========================================================== */

  function renderScenarios() {
    var grid = document.getElementById("scenarios-grid");
    if (!grid) return;

    var SCENARIOS = safeArray(window.SCENARIOS);
    if (!SCENARIOS.length) { showEmpty("scenarios-empty", true); return; }

    SCENARIOS.forEach(function (sc) {
      var cls = "scenario-card";
      if (sc.status === "elegido") cls += " scenario-card--current";
      if (sc.status === "descartado") cls += " scenario-card--dropped";
      var card = el("article", { class: cls });
      var html = "";
      html += '<div class="scenario-card__top">';
      html += '<h3 class="scenario-card__name">' + escapeHtml(sc.name || "") + "</h3>";
      if (sc.tag) html += '<span class="scenario-card__tag">' + escapeHtml(sc.tag) + "</span>";
      html += "</div>";
      if (sc.nights) html += '<p class="scenario-card__nights">' + escapeHtml(sc.nights) + "</p>";
      if (sc.summary) html += '<p class="scenario-card__summary">' + escapeHtml(sc.summary) + "</p>";
      if (Array.isArray(sc.changes) && sc.changes.length) {
        html += '<ul class="scenario-card__changes">';
        sc.changes.forEach(function (ch) {
          html += "<li><span>" + escapeHtml(ch.label || "") + "</span><strong>" + escapeHtml(ch.value || "") + "</strong></li>";
        });
        html += "</ul>";
      }
      if (sc.pros) html += '<p class="scenario-card__pro"><strong>A favor:</strong> ' + escapeHtml(sc.pros) + "</p>";
      if (sc.cons) html += '<p class="scenario-card__con"><strong>En contra:</strong> ' + escapeHtml(sc.cons) + "</p>";
      card.innerHTML = html;
      grid.appendChild(card);
    });
  }

  /* ===========================================================
     LUGARES
     =========================================================== */

  function renderPlaces() {
    var grid = document.getElementById("places-grid");
    if (!grid) return;

    var ids = [];
    STOPS.forEach(function (s) { if (s && s.id && ids.indexOf(s.id) === -1) ids.push(s.id); });
    DAYTRIPS.forEach(function (d) { if (d && d.id && ids.indexOf(d.id) === -1) ids.push(d.id); });

    var rendered = 0;
    ids.forEach(function (id) {
      var place = PLACES[id];
      if (!place) return; // falta la entrada: se omite en silencio
      rendered++;

      var card = el("div", { class: "place-card" });
      var imgWrap = el("div", { class: "place-card__img-wrap" });

      if (place.image && place.image.url) {
        var img = el("img", {
          class: "place-card__img",
          src: place.image.url,
          alt: place.image.alt || place.name || "",
          loading: "lazy",
        });
        img.addEventListener("error", function () {
          imgWrap.innerHTML = '<div class="place-card__img-fallback">' + escapeHtml(place.name || id) + "</div>";
        });
        imgWrap.appendChild(img);
      } else {
        imgWrap.innerHTML = '<div class="place-card__img-fallback">' + escapeHtml(place.name || id) + "</div>";
      }
      card.appendChild(imgWrap);

      var body = el("div", { class: "place-card__body" });
      body.innerHTML = '<h3 class="place-card__name">' + escapeHtml(place.name || id) + "</h3>";
      if (Array.isArray(place.tips) && place.tips.length) {
        var tipsHtml = place.tips
          .map(function (t) {
            return "<li><strong>" + escapeHtml(t.title || "") + ":</strong> " + escapeHtml(t.text || "") + "</li>";
          })
          .join("");
        body.innerHTML += '<ul class="place-card__tips">' + tipsHtml + "</ul>";
      }
      // Crédito de la foto: lo piden las licencias CC BY / CC BY-SA.
      if (place.image && place.image.credit) {
        body.innerHTML +=
          '<p class="place-card__credit">Foto: ' + escapeHtml(place.image.credit) +
          (place.image.license ? " · " + escapeHtml(place.image.license) : "") + "</p>";
      }
      card.appendChild(body);
      grid.appendChild(card);
    });

    if (!rendered) showEmpty("places-empty", true);
  }

  /* ===========================================================
     CHECKLIST
     =========================================================== */

  function renderChecklist() {
    var groupsContainer = document.getElementById("checklist-groups");
    if (!groupsContainer) return;
    if (!CHECKLIST.length) {
      showEmpty("checklist-empty", true);
      return;
    }

    var state = loadChecklistState();

    var groupOrder = [];
    var groupedItems = {};
    CHECKLIST.forEach(function (item) {
      var group = item.group || "Otros";
      if (!groupedItems[group]) {
        groupedItems[group] = [];
        groupOrder.push(group);
      }
      groupedItems[group].push(item);
    });

    function isChecked(item) {
      if (Object.prototype.hasOwnProperty.call(state, item.id)) return !!state[item.id];
      return item.booking === "comprado";
    }

    function updateCounters() {
      var totalAll = 0;
      var doneAll = 0;
      groupOrder.forEach(function (group) {
        var items = groupedItems[group];
        var done = items.filter(isChecked).length;
        totalAll += items.length;
        doneAll += done;
        var counterNode = groupsContainer.querySelector('[data-group-counter="' + cssSafeAttr(group) + '"]');
        if (counterNode) {
          var missing = items.length - done;
          counterNode.textContent = "Faltan " + missing + " de " + items.length;
        }
      });
      var totalCounter = document.getElementById("checklist-total-counter");
      if (totalCounter) totalCounter.textContent = "Faltan " + (totalAll - doneAll) + " de " + totalAll;
      var fill = document.getElementById("checklist-progress-fill");
      if (fill) fill.style.width = (totalAll ? (doneAll / totalAll) * 100 : 0) + "%";
    }

    function cssSafeAttr(s) { return String(s).replace(/"/g, ""); }

    groupOrder.forEach(function (group) {
      var items = groupedItems[group];
      var groupEl = el("div", { class: "checklist-group" });
      var head = el(
        "div",
        { class: "checklist-group__head" },
        "<h3>" + escapeHtml(group) + '</h3><span class="checklist-group__counter" data-group-counter="' +
          escapeHtml(group) + '"></span>'
      );
      groupEl.appendChild(head);

      var ul = el("ul", { class: "checklist-items" });
      items.forEach(function (item) {
        var li = el("li", { class: "checklist-item" });
        var checked = isChecked(item);
        if (checked) li.classList.add("is-done");

        var checkbox = el("input", { type: "checkbox", id: "chk-" + escapeHtml(item.id) });
        checkbox.checked = checked;
        checkbox.addEventListener("change", function () {
          state[item.id] = checkbox.checked;
          saveChecklistState(state);
          li.classList.toggle("is-done", checkbox.checked);
          updateCounters();
        });
        li.appendChild(checkbox);

        var label = el("label", { class: "checklist-item__label", for: "chk-" + escapeHtml(item.id) });
        var priority = item.priority || "media";
        label.innerHTML =
          '<span class="checklist-item__text">' + escapeHtml(item.text || "") +
          '</span><span class="priority-tag priority-tag--' + escapeHtml(priority) + '">' + escapeHtml(priority) + "</span>" +
          '<div class="checklist-item__meta">' +
          (item.when ? escapeHtml(item.when) : "") +
          (item.detail ? " · " + escapeHtml(item.detail) : "") +
          "</div>";
        li.appendChild(label);

        ul.appendChild(li);
      });
      groupEl.appendChild(ul);
      groupsContainer.appendChild(groupEl);
    });

    updateCounters();
  }

  /* ===========================================================
     INICIALIZACIÓN
     =========================================================== */

  function init() {
    try { renderHeader(); } catch (e) { /* no-op */ }
    try { initMap(); } catch (e) { showEmpty("map-empty", true); }
    try { renderItinerary(); } catch (e) { showEmpty("itinerary-empty", true); }
    try { renderLegs(); } catch (e) { showEmpty("legs-empty", true); }
    try { renderStays(); } catch (e) { showEmpty("stays-empty", true); }
    try { renderScenarios(); } catch (e) { showEmpty("scenarios-empty", true); }
    try { renderPlaces(); } catch (e) { showEmpty("places-empty", true); }
    try { renderChecklist(); } catch (e) { showEmpty("checklist-empty", true); }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
