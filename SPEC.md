# SPEC — Sitio estático "Eurotrip 2027"

Sitio **100% estático y local** (se abre con doble clic en `index.html`, sin servidor ni build).
Todo el texto visible al usuario va **en español**. Nombres de variables en inglés.

Archivos del sitio:

```
sitio/
  index.html        ← Agente 3
  css/styles.css    ← Agente 3
  js/app.js         ← Agente 3 (render + mapa Leaflet)
  js/data.js        ← Agente 1 (itinerario, tramos, checklist)
  js/places.js      ← Agente 2 (imágenes + tips por lugar)
```

Carga en `index.html`, en este orden: Leaflet CSS/JS por CDN →
`js/data.js` → `js/places.js` → `js/app.js`.

CDN permitido (único): `https://unpkg.com/leaflet@1.9.4/dist/leaflet.css` y
`https://unpkg.com/leaflet@1.9.4/dist/leaflet.js`. Tiles: OpenStreetMap
(`https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`, con la atribución © OpenStreetMap).

---

## Convenciones de estado (clave del diseño)

Nada está comprado todavía. Se muestran **dos ejes independientes**:

**Eje 1 — compra** (`booking`): color
| valor | significado | color |
|---|---|---|
| `comprado` | pagado y confirmado | verde `--ok` |
| `pendiente` | hay que comprarlo/reservarlo | ámbar `--todo` |
| `no-aplica` | no requiere compra (caminar, día libre) | gris `--muted` |

**Eje 2 — firmeza del plan** (`fix`): forma / trazo
| valor | significado | representación |
|---|---|---|
| `fijo` | decidido, no se mueve | línea **sólida**, marcador relleno |
| `flexible` | se puede cambiar de fecha o reemplazar | línea **punteada**, marcador con borde hueco |

Lo `fijo` por decisión del usuario: **llegada a Milán (3 sep)**, **Florencia**, **Roma**,
**el final en Croacia (Split/Hvar/Dubrovnik)** y la **salida desde Barcelona (2 oct)**.
Todo lo demás (Garda, Dolomitas de Brenta, Verona, Val d'Orcia, Plitvice, excursiones,
y los días sueltos) es `flexible`.

La leyenda debe estar visible en la página y sobre el mapa.

---

## Esquema de datos — `js/data.js`

Declarar como constantes globales (`const TRIP = {...}` etc., sin módulos ES, sin `import`).

```js
const TRIP = {
  title: "Eurotrip 2027",
  subtitle: "José David y Helena · Italia, Croacia y Barcelona",
  start: "2027-09-02",
  end:   "2027-10-02",
  nights: 29,
};

// Paradas donde se duerme, en orden cronológico.
const STOPS = [{
  id: "milan",                 // kebab-case, único
  city: "Milán",
  country: "Italia",
  lat: 45.4642, lng: 9.1900,   // 4 decimales
  arrive: "2027-09-03",        // ISO
  nights: 3,
  fix: "fijo",                 // fijo | flexible
  booking: "pendiente",        // alojamiento
  lodging: "Airbnb propio (no donde Lau)",
  summary: "Una frase de por qué estamos aquí.",
}, /* ... */];

// Excursiones de día (marcadores secundarios, no se duerme ahí).
const DAYTRIPS = [{
  id: "como", name: "Lago de Como", baseId: "milan",
  lat: 46.0100, lng: 9.2800, date: "2027-09-05",
  fix: "flexible", booking: "pendiente",
  summary: "Varenna, ferry y Sendero del Viandante.",
}, /* ... */];

// Tramos de transporte entre paradas (dibujan las líneas del mapa).
const LEGS = [{
  id: "bog-mxp",
  fromId: "bogota", toId: "milan",   // ids de STOPS (incluye bogota como origen/destino)
  mode: "avion",                      // avion | tren | carro | ferry | catamaran
  date: "2027-09-02",
  depart: "12:35", arrive: "09:40",  // null si no se sabe
  arriveNextDay: true,                // opcional
  duration: "14 h",
  operator: "Iberia (escala en Madrid)",
  price: "$9,58 M para los dos",      // null si no se sabe
  fix: "fijo", booking: "pendiente",
  notes: "Comprar en iberia.com, opción Multidestino. Objetivo Black Friday: < $8,5 M.",
}, /* ... */];

// Un objeto por día del viaje, del 2 sep al 2 oct (31 días, sin huecos).
const DAYS = [{
  date: "2027-09-03", weekday: "Viernes",
  baseId: "milan",                    // dónde se duerme esa noche (null el último día)
  title: "Llegada a Milán",
  fix: "fijo",
  items: [                            // viñetas del plan del día
    { time: "09:40", text: "Aterrizaje en Malpensa", booking: "pendiente" },
    { time: null,    text: "Duomo y Galería Vittorio Emanuele", booking: "no-aplica" },
  ],
}, /* ... */];

// Checklist de compras y confirmaciones.
const CHECKLIST = [{
  id: "vuelo-intl",
  group: "Vuelos",                    // Vuelos | Alojamiento | Transporte terrestre | Entradas y tours | Dinero y trámites
  when: "Black Friday 2026 o ene–mar 2027",
  text: "Vuelo internacional multidestino Bogotá → Milán / Barcelona → Bogotá",
  detail: "Cada uno con su tarjeta para activar su seguro.",
  booking: "pendiente",
  priority: "alta",                   // alta | media | baja
}, /* ... */];
```

`bogota` debe existir en `STOPS` con `nights: 0` y una marca para que `app.js` lo pueda
pintar distinto (añade `isHome: true`).

Coordenadas: usa el centro de la ciudad, no el aeropuerto, salvo `bogota` (BOG) —
para que las líneas de vuelo se vean razonables.

---

## Esquema de datos — `js/places.js`

```js
const PLACES = {
  "milan": {                       // la clave coincide con un id de STOPS o DAYTRIPS
    name: "Milán",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/.../800px-....jpg",
      credit: "Autor — Wikimedia Commons",
      license: "CC BY-SA 4.0",
      alt: "El Duomo de Milán al atardecer",
    },
    tips: [
      { title: "La Última Cena", text: "Reservar ~3 meses antes; se agota..." },
      // 3 a 5 tips por lugar
    ],
  },
  // ...
};
```

Las imágenes se **enlazan** desde `upload.wikimedia.org` (no se descargan). Toda URL
debe estar verificada con `curl -sIL -o /dev/null -w "%{http_code}"` → 200.
`app.js` debe tener un fallback visual si una imagen no carga (`onerror`).

---

## Perfil de los viajeros (para los tips)

- Madrugadores: siempre el primer turno de entrada (Coliseo, Vaticano, Uffizi,
  murallas de Dubrovnik, Plitvice, Sagrada Familia, teleféricos).
- Airbnb/apartamento con cocina en bases de 3+ noches; habitación privada siempre.
- Desayuno en casa, algunas cenas de mercado (Mercato Centrale, pazar de Split, la Boqueria).
- Les gusta caminar mucho, la naturaleza y el mar. A Helena le encantan el **vino, el queso
  y la arquitectura**.
- Nada de buses nocturnos. Presupuesto medio (€130–165 por persona al día).
- Pagan en euros con saldo en euros (Arq/Littio); nunca "pagar en pesos".
