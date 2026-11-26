// =============================================================================
// Eurotrip 2027 — candidatos de alojamiento para las bases fijas
//
// Investigado en noviembre de 2026. Nada está reservado.
// Reglas que cumplen todos: baño privado, buena ubicación y reseñas citadas.
// Los precios son de referencia de temporada 2025-2026: las tarifas de
// septiembre de 2027 todavía no se publican. Cada ficha dice de dónde sale
// su nota y qué quedó sin verificar.
// =============================================================================

const STAYS = {
  "milan": {
    "id": "milan",
    "city": "Milán",
    "nights": 3,
    "dates": "3 → 6 sep 2027",
    "areaAdvice": "Mejor buscar zonas bien conectadas por metro pero fuera de Duomo/Brera, donde el precio sube mucho: Porta Romana (M3), Città Studi (M1/M2) o la zona de Loreto/Centrale son buena opción de precio y transporte. Como llegan a Malpensa a las 9:40, conviene estar cerca de una parada del Malpensa Express (que llega tanto a Cadorna como a Centrale), y como recogen el carro el día 6, estar fuera del Área C evita cualquier duda sobre el peaje del centro.",
    "avoid": "Evitar reservar nada que obligue a mover carro propio dentro del Área C; y verificar que el metro de la zona elegida tenga buena conexión directa (sin muchos cambios) hacia Centrale o Cadorna para el día del lago de Como.",
    "candidates": [
      {
        "name": "B&B Hotel Milano Central Station",
        "type": "hotel",
        "area": "Via Napo Torriani 9, zona Stazione Centrale — 300 m del metro Centrale (M2), con el Malpensa Express llegando directo a la misma estación",
        "price": "~€65–95 la noche para dos, según tarifas de referencia de 2026",
        "rating": "8,0/10 en Booking (~1.070 reseñas verificadas; consultas más recientes muestran hasta 8,6/10 con ~1.800 reseñas) · 3,8/5 en Tripadvisor (1.037 reseñas)",
        "why": "A un paso de Milano Centrale: llegan del aeropuerto en Malpensa Express directo a esa estación y desde ahí también sale el tren a Como. Está en el Área B, no en el Área C, así que no genera dudas con el peaje del centro.",
        "watch": "La nota de Tripadvisor (3,8/5) es más floja que la de Booking; alguna reseña menciona habitaciones algo básicas — cumple el mínimo del contrato (8,0/10 en Booking) pero conviene mirar fotos antes de reservar.",
        "url": "https://www.hotel-bb.com/en/hotel/milano-central-station"
      },
      {
        "name": "Navigli Apartment (Via Valenza 5)",
        "type": "apartamento",
        "area": "Via Valenza 5, Navigli — junto a la Darsena y al metro Porta Genova (M2)",
        "price": "~€110–140 la noche para dos, según tarifas de referencia de 2026",
        "rating": "9,3/10 en Booking (entre 52 y 87 reseñas según el momento de la consulta) — nota verificada solo en Booking, no encontré una ficha equivalente en Tripadvisor ni Google para contrastarla",
        "why": "Apartamento espacioso y muy bien puntuado en limpieza y confort, a pasos de los bares y restaurantes de Navigli para el aperitivo, y con metro directo (una sola línea) al resto de la ciudad.",
        "watch": "La nota solo está verificada en una fuente (Booking), no en una segunda plataforma independiente.",
        "url": "https://www.booking.com/hotel/it/navigli-apartment-milano7.html"
      },
      {
        "name": "Heart Milan Apartments Porta Romana",
        "type": "apartamento",
        "area": "Porta Romana — 4 min a pie del metro Porta Romana (M3), 15-20 min en metro/tram a Navigli y al Duomo",
        "price": "~€107–120 la noche para dos, según tarifas de referencia de 2026",
        "rating": "9,5/10 en Booking (entre 389 y 489 reseñas según el momento de la consulta) · 9,8/10 en Trip.com (35 reseñas)",
        "why": "Apartamento con cocina muy bien valorado en dos plataformas distintas, en una zona tranquila y más barata que el centro pero con metro directo; buena base para salir temprano hacia el Duomo o Navigli.",
        "watch": "Confirmar en la ficha que la cocina está completamente equipada (horno, no solo placa) antes de reservar para las tres noches.",
        "url": "https://www.booking.com/hotel/it/heart-milan-apartments-duomo-missori.html"
      },
      {
        "name": "BB Hotels Aparthotel Città Studi",
        "type": "apartamento",
        "area": "Via G. Pascoli 55, Città Studi — 5 min a pie del metro Piola (M1)",
        "price": "~€120–135 la noche para dos, según tarifas de referencia de 2026",
        "rating": "8,4/10 en Booking (entre 2.562 y 2.605 reseñas verificadas) · 3/5 en Tripadvisor (119 reseñas, con reseñas mixtas sobre ruido de calle y aire acondicionado)",
        "why": "Aparthotel con cocina completa en cada unidad, zona universitaria tranquila y bien conectada por metro (M1) y tranvía; buena relación precio/ubicación para quienes salen temprano cada día.",
        "watch": "La nota de Tripadvisor es notablemente más baja que la de Booking (reseñas mencionan ruido de calle y problemas de climatización); cumple el mínimo del contrato por Booking (8,4/10) pero conviene revisar la habitación/piso asignado al reservar.",
        "url": "https://bbhotels.it/aparthotel-citta-studi/"
      },
      {
        "name": "Porta Ticinese - Modern Apartment",
        "type": "apartamento",
        "area": "Porta Ticinese/Navigli — 5 min a pie de la zona de bares y restaurantes de Navigli",
        "price": "~€100–114 la noche para dos, según tarifas de referencia de 2026",
        "rating": "8,5/10 en Booking (11 reseñas) — número de reseñas bajo y no encontré una segunda plataforma que lo confirme, así que la nota solo está parcialmente verificada",
        "why": "Apartamento moderno con cocina equipada (placa, microondas, cafetera) justo al lado de Navigli, ideal para el aperitivo sin tener que moverse en transporte.",
        "watch": "Con solo 11 reseñas en una única fuente, la nota es menos sólida que la de los otros candidatos; conviene revisar fotos y disponibilidad real antes de dar la opción por buena.",
        "url": "https://www.booking.com/hotel/it/porta-ticinese-modern-apartment.html"
      }
    ]
  },
  "florencia": {
    "id": "florencia",
    "city": "Florencia",
    "nights": 2,
    "dates": "10 → 12 sep 2027",
    "areaAdvice": "Para solo 2 noches conviene dormir en el centro histórico, cerca del Duomo, o muy cerca de Santa Maria Novella (llegada en tren desde Verona): todo lo del itinerario (Duomo, Uffizi, Accademia, Mercato Centrale) queda a 5-15 min caminando. El 12 recogen carro para el Val d'Orcia, así que si prefieren evitar del todo la ZTL, un hotel justo en el límite del centro (como cerca de la Fortezza da Basso) permite llegar al punto de recogida sin cruzar la zona restringida.",
    "avoid": "No reservar nada dentro de la ZTL si planean usar un taxi o transfer con coche propio para salir el día 12; fuera de eso, el centro histórico es seguro y muy transitado a toda hora.",
    "candidates": [
      {
        "name": "Hotel Duomo Firenze",
        "type": "hotel",
        "area": "Piazza del Duomo 1, centro histórico — pegado a la Catedral y a 10 min a pie de los Uffizi y la Accademia",
        "price": "~€105–155 la noche para dos, según tarifas de referencia de 2026",
        "rating": "9,1/10 en Booking (950 reseñas) · 4,6/5 en Tripadvisor (1.692 reseñas) · 4,3/5 en Google (506 reseñas)",
        "why": "Es el único hotel con habitaciones que miran directamente a la Catedral; ubicación perfecta para subir a la cúpula de Brunelleschi y para caminar a todo lo demás sin perder tiempo.",
        "watch": "Las habitaciones con vista directa al Duomo tienen suplemento; confirmar si el ascensor es accesible si llevan maletas grandes.",
        "url": "https://www.hotelduomofirenze.it/"
      },
      {
        "name": "B&B Santa Maria Novella",
        "type": "hotel",
        "area": "Viale Belfiore 43 — ~15 min a pie de la estación de Santa Maria Novella y del Duomo",
        "price": "~€91–116 la noche para dos, según tarifas de referencia de 2026",
        "rating": "8,7/10 en Booking (1.097 reseñas) · 4,5/5 en Tripadvisor (97 reseñas)",
        "why": "Opción sencilla y bien valorada, con buena relación precio-calidad, cerca de donde llegan en tren desde Verona.",
        "watch": "Está algo más lejos del Duomo que las otras opciones (15-20 min caminando); conviene confirmar si hay parada de tram/bus cerca para no hacer todo a pie con las maletas.",
        "url": "https://www.bbsantamarianovella.com/"
      },
      {
        "name": "Lovely flat between Mercato Centrale and Duomo",
        "type": "apartamento",
        "area": "Entre el Mercato Centrale y el Duomo, centro histórico",
        "price": "~€185 la noche (aprox. US$202), según referencia de 2026; no hay tarifa 2027 confirmada",
        "rating": "9,0/10 en Booking (109 reseñas) · 4,77/5 en Airbnb (115 reseñas)",
        "why": "Cocina propia justo entre el Mercato Centrale (para comprar quesos y vino) y el Duomo; ideal para una estancia corta donde quieren cocinar al menos una cena.",
        "watch": "Precio alto para solo 2 noches; Booking mostraba en una consulta que las fechas podían no estar disponibles para reserva directa — confirmar disponibilidad real antes de dar por buena la opción.",
        "url": "https://www.booking.com/hotel/it/lovely-flat-between-mercato-centrale-and-duomo.html"
      },
      {
        "name": "Hotel La Fortezza",
        "type": "hotel",
        "area": "Viale Giovanni Milton 95, junto a la Fortezza da Basso — 15-20 min a pie del Duomo",
        "price": "~€100–115 la noche para dos, según tarifas de referencia de 2026",
        "rating": "8,7/10 en Booking · 4,5/5 en Tripadvisor (371 reseñas)",
        "why": "Queda justo fuera de la ZTL con parking propio (€12/noche), lo que simplifica el día 12 si deciden ir directo a recoger el carro sin cruzar el centro restringido.",
        "watch": "Está más lejos del Duomo que las otras opciones; solo tiene sentido si priorizan la logística del coche sobre caminar al centro.",
        "url": "https://www.hotelfortezza.com/en"
      }
    ]
  },
  "roma": {
    "id": "roma",
    "city": "Roma",
    "nights": 4,
    "dates": "13 → 17 sep 2027",
    "areaAdvice": "Para este presupuesto conviene mirar más allá de Trastevere y el centro histórico: Monti y San Giovanni están a pie o a un par de paradas de metro (líneas A/B) del Coliseo y bajan bastante el precio; Prati queda igual de cerca del Vaticano pero más tranquilo; Testaccio suma buena comida de barrio y conexión directa. Si el viaje se alarga a 5-6 noches, cualquiera de estos barrios aguanta bien una base más larga.",
    "avoid": "Evitar reservar habitaciones anunciadas como 'baño privado externo' (compartido con otras habitaciones aunque sea de uso exclusivo por turnos) y los alojamientos pegados a la vía principal de Termini, más ruidosos por la noche.",
    "candidates": [
      {
        "name": "Appartamento Vaticano",
        "type": "apartamento",
        "area": "Prati/Vaticano, Via Nicolò V — unos 10-13 min a pie de los Museos Vaticanos y San Pedro",
        "price": "~€90–130 la noche para dos, según tarifas recientes de Booking; no hay tarifa específica publicada para sep 2027",
        "rating": "9,2/10 en Booking (29 reseñas) — no se encontró una ficha equivalente en Tripadvisor para contrastar, así que el dato viene de una sola fuente",
        "why": "Tiene cocina completa para desayunar y cocinar alguna cena, y queda muy cerca del Vaticano para entrar al primer turno de los museos sin madrugar tanto en transporte.",
        "watch": "Muestra pequeña de reseñas (29) y sin segunda fuente verificada; confirmar el proceso de check-in (suele ser autónomo con caja de llaves) antes de viajar.",
        "url": "https://www.booking.com/hotel/it/appartamento-vaticano-roma12.html"
      },
      {
        "name": "MEININGER Roma Termini",
        "type": "hotel",
        "area": "Via San Martino della Battaglia 16, a 5 min a pie de Roma Termini",
        "price": "~€105–130 la noche para dos en habitación doble privada (tarifas desde €108 según Booking); no hay tarifa específica publicada para sep 2027",
        "rating": "8,4/10 en Booking (2.648 reseñas) · 4,1/5 en Tripadvisor (211 reseñas)",
        "why": "Habitaciones privadas con baño privado confirmado (no dormitorios compartidos), justo al lado de Termini: muy práctico para el vuelo temprano a Zagreb desde Fiumicino vía Leonardo Express.",
        "watch": "Es una cadena con formato híbrido hotel/hostel, con zonas comunes tipo albergue; al reservar hay que elegir explícitamente 'habitación privada' y no una cama en dormitorio compartido.",
        "url": "https://www.booking.com/hotel/it/meininger-roma-termini.html"
      },
      {
        "name": "Appartamento Roma San Giovanni",
        "type": "apartamento",
        "area": "San Giovanni, Via Magnagrecia 30 — a 2 min a pie de la estación de metro San Giovanni (línea A)",
        "price": "~€85–100 la noche para dos, según tarifas recientes de Booking (desde $97/noche); no hay tarifa específica publicada para sep 2027",
        "rating": "9,8/10 en Booking (134 reseñas) — no se encontró ficha equivalente en Tripadvisor ni Google para contrastar, así que el dato viene de una sola plataforma",
        "why": "Cocina completa y baño privado confirmados, a un salto de metro (línea A) del centro y del Coliseo, con muy buena relación precio-ubicación y anfitriona bien valorada por su atención.",
        "watch": "Solo verificado en Booking (sin segunda fuente); confirmar con el anfitrión el equipamiento exacto de la cocina antes de reservar.",
        "url": "https://www.booking.com/hotel/it/appartamento-roma-san-giovanni-roma.html"
      },
      {
        "name": "Casa in Monti",
        "type": "B&B",
        "area": "Monti, Via di San Martino ai Monti 22 — a unos 10 min a pie del Coliseo y de Termini",
        "price": "~€120–140 la noche para dos (tarifas vistas entre $134 y $146 según temporada); no hay tarifa específica publicada para sep 2027",
        "rating": "8,7/10 en Booking (1.010 reseñas) · 4,1/5 en Tripadvisor (83 reseñas)",
        "why": "Guesthouse con baño privado confirmado, jardín donde sirven el desayuno y ubicación muy cómoda para salir temprano al Coliseo/Foro a pie; nota alta y consistente en dos plataformas.",
        "watch": "No tiene ascensor y algún huésped mencionó habitaciones con poca ventilación/aire acondicionado flojo; el precio puede quedar en el límite alto del presupuesto en temporada de más demanda.",
        "url": "https://www.booking.com/hotel/it/casa-in-monti.html"
      },
      {
        "name": "Testaccio Roma Style Apartment",
        "type": "apartamento",
        "area": "Testaccio, cerca de Via Marmorata y Piazza Testaccio — barrio de comida local, bien conectado con autobús y metro B (Piramide)",
        "price": "~€85–100 la noche para dos según la mayoría de fuentes consultadas; un listado vio tarifas de hasta €159 (probablemente fechas de temporada alta), así que conviene confirmar el precio exacto para las fechas elegidas",
        "rating": "9,3/10 en Booking (120 reseñas) — no se encontró ficha equivalente en Tripadvisor para contrastar",
        "why": "Apartamento con cocina completa y baño privado en un barrio auténtico y gastronómico, con muy buena nota de limpieza y ubicación, y buena conexión al resto de la ciudad.",
        "watch": "Las fuentes de precio no coinciden entre sí (de ~€85 a ~€159); verificar la tarifa real para las fechas exactas antes de reservar. Está en tercer piso con ascensor según la ficha, confirmarlo igualmente.",
        "url": "https://www.booking.com/hotel/it/testaccio-roma-style-apartment.html"
      }
    ]
  },
  "plitvice": {
    "id": "plitvice",
    "city": "Plitvice",
    "nights": 1,
    "dates": "17 → 18 sep 2027",
    "areaAdvice": "Duermen en Jezerce o Rastovača, a menos de 10 minutos a pie de la Entrada 1 o 2, con parqueadero propio: llegan de noche desde Zagreb en carro y necesitan salir caminando a la apertura del parque (7:00–8:00) sin perder tiempo.",
    "avoid": "No conviene Korenica ni Rakovica centro: aunque hay más oferta y precios más bajos, quedan a 15-20+ minutos en carro de las entradas y hacen más difícil llegar a la apertura.",
    "candidates": [
      {
        "name": "Antemurale - Luxury rooms, Plitvice Lakes",
        "type": "hotel",
        "area": "Rastovača, ~700 m (7-8 min a pie) de la Entrada 1 del parque",
        "price": "~€110–150 la noche para dos, estimado sobre tarifas de temporada alta 2025/2026 (sin tarifa confirmada para sep 2027)",
        "rating": "9,2/10 en Booking · ~693 reseñas",
        "why": "Desayuno incluido para salir con tiempo hacia la apertura, parqueo privado gratuito y la distancia más corta a pie a la Entrada 1 de todos los candidatos.",
        "watch": "Es un hotel de habitaciones tipo B&B, no apartamento: confirmar al reservar que la habitación exacta tenga baño privado (la mayoría lo tiene, pero hay varias categorías).",
        "url": "https://www.booking.com/hotel/hr/antemurale-luxury-rooms-plitvice-lakes-plitvice-lakes.en-gb.html"
      },
      {
        "name": "Apartment I&M",
        "type": "apartamento",
        "area": "Plitvička Jezera (zona Jezerce/Plitvica Selo), ~8 min a pie de la Entrada 1",
        "price": "~€90–120 la noche para dos, sin tarifa exacta verificada para sep 2027",
        "rating": "9,5/10 en Booking · ~50 reseñas (contrastado en dos fichas de Booking)",
        "why": "Cocina propia para desayunar temprano sin depender de horario de restaurante, parqueo privado gratuito y bañera de hidromasaje para después de la caminata del día.",
        "watch": "Tiene bastantes menos reseñas que otras opciones (50); conviene confirmar disponibilidad para una sola noche con el anfitrión.",
        "url": "https://www.booking.com/hotel/hr/apartman-i-amp-m.html"
      },
      {
        "name": "Plitvice Green Apartment",
        "type": "apartamento",
        "area": "Jezerce, ~8 min a pie de la parada de bus Jezerce-Mukinje y ~1 km de la Entrada 2",
        "price": "~US$99–138 la noche (aprox. €90–125), según fechas consultadas en Booking, no confirmado para sep 2027",
        "rating": "9,4/10 en Booking · ~64 reseñas",
        "why": "Apartamento de dos habitaciones con cocina totalmente equipada y balcón, buena opción si quieren más espacio para preparar algo antes de salir al amanecer.",
        "watch": "Al ser de dos habitaciones puede quedar grande/caro para una sola noche de pareja; verificar si alquilan solo una habitación o el apartamento completo.",
        "url": "https://www.booking.com/hotel/hr/plitvice-green-apartment.en-gb.html"
      },
      {
        "name": "Eva Luxury Rooms & Apartments",
        "type": "hotel",
        "area": "Jezerce, dentro de 1 km de la Entrada 2",
        "price": "~US$62–131 la noche según tipo de habitación (aprox. €57–120), no confirmado para sep 2027",
        "rating": "8,8/10 en Booking · ~577 reseñas",
        "why": "Opción flexible con habitaciones dobles y apartamentos con cocina en el mismo lugar, respaldada por un número alto de reseñas que confirma consistencia.",
        "watch": "No todas las habitaciones tienen cocina ni el mismo tamaño de baño; al reservar, elegir explícitamente la categoría con baño privado y, si se quiere cocinar, la de apartamento.",
        "url": "https://www.booking.com/hotel/hr/eva-rooms-and-apartments.en-gb.html"
      }
    ]
  },
  "split": {
    "id": "split",
    "city": "Split",
    "nights": 4,
    "dates": "18 → 22 sep 2027",
    "areaAdvice": "Duermen en el centro histórico o a un máximo de 10-12 minutos a pie del Palacio de Diocleciano: devuelven el carro al llegar y el 22 salen en catamarán desde la Riva, así que conviene estar entre la oficina de alquiler, el casco antiguo y el puerto de ferris, todo caminable entre sí.",
    "avoid": "No reserves lejos del centro pensando en 'parqueadero gratis': no lo necesitan y perderían la cercanía al Pazar, la pescadería y el puerto.",
    "candidates": [
      {
        "name": "Split Old Town Apartments",
        "type": "apartamento",
        "area": "Narodni trg, dentro del casco antiguo, 8-12 min a pie de la estación de ferris y autobuses",
        "price": "~€73–130 la noche para dos (estudio/apartamento con terraza), según tarifas publicadas para 2025-2026",
        "rating": "8,3/10 en Booking · ~18 reseñas (nota de ubicación 9,6/10)",
        "why": "Está en pleno Palacio de Diocleciano, junto al Pazar y a la pescadería, y a un paseo corto del puerto de catamaranes: ideal para cocinar y salir temprano. Tiene cocina propia en la mayoría de unidades.",
        "watch": "El número de reseñas es bajo (18): confirmar fotos y baño privado antes de reservar, ya que algunas unidades son estudios pequeños.",
        "url": "https://www.booking.com/hotel/hr/split-old-town-apartments.html"
      },
      {
        "name": "Central Square Heritage Hotel",
        "type": "hotel",
        "area": "Ulica Kraj Svete Marije 1, dentro de las murallas del Palacio de Diocleciano",
        "price": "~€84–130 la noche para dos, según tarifas de temporada alta 2025-2026 (no hay tarifas 2027 publicadas aún)",
        "rating": "8,7/10 en Booking · ~1.129-1.164 reseñas",
        "why": "Hotel sencillo y muy bien valorado, literalmente dentro del palacio: a pasos del Pazar, la pescadería y la Riva, de donde salen los catamaranes. Buena opción de hotel simple para complementar los apartamentos.",
        "watch": "Al estar dentro de las murallas no hay acceso en carro hasta la puerta: hay que caminar con el equipaje desde el punto de bajada más cercano (no es un problema porque ya devuelven el carro, pero tenlo presente).",
        "url": "https://www.booking.com/hotel/hr/central-square-heritage.html"
      },
      {
        "name": "Centar 1 Private Room with Ensuite and Kitchenette",
        "type": "apartamento",
        "area": "Centro de Split, a 5-6 min a pie del Palacio de Diocleciano y de la playa de Bačvice",
        "price": "desde ~€116 la noche para dos, según tarifas de 2025-2026",
        "rating": "8,7/10 en Booking · ~106 reseñas (nota de ubicación 9,5/10)",
        "why": "Habitación con baño propio (ensuite) y cocineta, perfecta para desayunar en casa y guardar compras del Pazar. Reseñas destacan que queda cerca del centro, la playa, el puerto y las estaciones de tren/bus.",
        "watch": "Es un estudio dentro de un piso con otros apartamentos: confirmar que la entrada y el baño son de uso exclusivo de la pareja.",
        "url": "https://www.booking.com/hotel/hr/apartment-centar-split1.html"
      },
      {
        "name": "Salve Luxury Apartment by Litto",
        "type": "apartamento",
        "area": "Cerca de la playa de Bačvice, cita por los huéspedes como 'menos de 10 minutos al centro y al puerto'",
        "price": "~€200–220 la noche para dos (apartamento de 2 dormitorios), según tarifas de 2025-2026",
        "rating": "9,6/10 en Booking · ~8 reseñas",
        "why": "Apartamento moderno con cocina completa (lavavajillas, nevera, lavadora) a pocos minutos a pie del centro y del puerto de ferris; buena opción si quieren más espacio y cocinar en serio con lo del mercado.",
        "watch": "Muy pocas reseñas todavía (8) y precio más alto que el resto de candidatos; es un apartamento de 2 dormitorios, posiblemente más grande/caro de lo que necesitan solo dos personas.",
        "url": "https://www.booking.com/hotel/hr/salve-luxury-apartment.html",
        "overBudget": true
      }
    ]
  },
  "hvar": {
    "id": "hvar",
    "city": "Hvar",
    "nights": 3,
    "dates": "22 → 25 sep 2027",
    "areaAdvice": "Conviene dormir en Hvar ciudad, no en pueblos cercanos: llegan y salen en catamarán desde el mismo puerto, y la fortaleza Španjola, el kayak a Pakleni y los tours de bodegas salen todos de la ciudad, así que mudarse de base no compensa el ahorro. Eso sí, busquen una calle trasera o el entorno de la catedral de San Esteban (2-5 min a pie del puerto) en vez de alojamiento justo sobre el muelle, que es la zona más ruidosa de noche.",
    "avoid": "Evita cualquier cosa anunciada 'sobre la plaza' o 'frente al puerto': ahí está la fiesta y los bares hasta tarde; igual evita quedarte a más de 15 min a pie del puerto si no hay carro.",
    "candidates": [
      {
        "name": "Oleander Apartment & Room Centar",
        "type": "apartamento",
        "area": "Casco antiguo de Hvar, calle tranquila a ~5 min a pie de la plaza de San Esteban y a 450 m del puerto",
        "price": "~€110–195 la noche para dos, según tarifas de 2025-2026",
        "rating": "9,5/10 en Booking · ~189-263 reseñas (nota de ubicación 9,6/10)",
        "why": "Apartamento con cocina propia y baño privado, a un paseo corto y tranquilo del puerto: perfecto para llegar caminando con el equipaje desde el catamarán y para cocinar algo tras el tour de bodegas.",
        "watch": "Confirmar en la ficha si la unidad reservada es el apartamento completo o la habitación con cocineta compartida parcialmente; hay dos tipos de unidad en la misma propiedad.",
        "url": "https://www.booking.com/hotel/hr/oleander-studio-apartment-centar.html"
      },
      {
        "name": "Sweet Dreams Old Town Hvar",
        "type": "hotel",
        "area": "Casco antiguo, a 5 min a pie de la plaza de San Esteban y a ~300 m del puerto",
        "price": "~€150–210 la noche para dos, según tarifas de 2025-2026",
        "rating": "9,3/10 en Booking · ~112 reseñas (nota de ubicación 9,8/10)",
        "why": "Guesthouse con habitaciones con baño privado y terraza, a un paso del puerto pero en calle residencial, así que es más tranquila de noche que dormir sobre la plaza.",
        "watch": "Es un 'guesthouse' pequeño sin cocina: si quieren cocinar alguna noche, tendría que ser en otra de las opciones con cocina.",
        "url": "https://www.booking.com/hotel/hr/sweet-dreams-old-town-hvar.html"
      },
      {
        "name": "Heritage Hotel Park Hvar",
        "type": "hotel",
        "area": "Bankete, edificio del s. XVI justo sobre el puerto, a 3-5 min a pie de la plaza y la catedral",
        "price": "~€150–380 la noche para dos según la fecha exacta de septiembre (tarifas de 2025-2026; rango amplio por temporada alta)",
        "rating": "9,2-9,4/10 según plataforma en Booking/otros agregadores · cientos de reseñas (p. ej. 4/5 en Tripadvisor con 543 reseñas)",
        "why": "Hotel de 4 estrellas con vistas al puerto que las propias reseñas describen como 'a pasos de la plaza y el puerto pero más tranquilo y privado': combina la cercanía que necesitan (sin carro) con menos ruido nocturno que dormir justo en el muelle.",
        "watch": "Precio más alto que los apartmani y variable según la fuente consultada; conviene comparar tarifa directa en la fecha exacta antes de reservar.",
        "url": "https://www.booking.com/hotel/hr/heritage-park-hvar.html"
      },
      {
        "name": "Old Town Hvar (Center)",
        "type": "apartamento",
        "area": "Matija Ivanića 12, calle trasera del casco antiguo, a pocos pasos de la plaza y el puerto",
        "price": "desde ~US$97 la noche para dos, según tarifas de 2025-2026",
        "rating": "9,3/10 en Booking · ~46 reseñas (nota de ubicación 10/10)",
        "why": "Las reseñas describen la calle como tranquila para dormir pero a pocos pasos del centro; tiene cocineta y terraza con vista al casco antiguo, útil para desayunar antes de salir a kayak o a la fortaleza.",
        "watch": "Pocas reseñas todavía (46) y cocina solo tipo 'cocineta', no cocina completa: verificar equipamiento si piensan cocinar algo más que desayunos.",
        "url": "https://www.booking.com/hotel/hr/old-town-hvar-center.html"
      }
    ]
  },
  "dubrovnik": {
    "id": "dubrovnik",
    "city": "Dubrovnik",
    "nights": 4,
    "dates": "25 → 29 sep 2027",
    "areaAdvice": "Sin carro y llegando por el puerto de Gruž: Ploče (justo al otro lado de las murallas, con el teleférico cerca) o Lapad/Babin Kuk (más barato, bien conectado por bus 4/5/6 a la Ciudad Vieja) son las zonas que mejor equilibran precio, cocina propia y cercanía a los planes (murallas, teleférico, kayak, excursiones).",
    "avoid": "Dentro del centro histórico amurallado: es caro, ruidoso de madrugada por los bares y casi todos los alojamientos baratos ahí tienen tramos largos de escaleras sin ascensor.",
    "candidates": [
      {
        "name": "Apartments and Room Lora",
        "type": "apartamento",
        "area": "Ploče, ~600 m / 5-10 min a pie de la Ciudad Vieja y de Banje Beach",
        "price": "~€90–150 la noche para dos en temporada alta de sep, según tarifas de referencia 2025/2026 (sin tarifa exacta para 2027)",
        "rating": "9,3/10 en Booking · ~387 reseñas (contrastado en dos fichas de Booking)",
        "why": "Kitchenette propia para desayunar y cocinar algunas cenas, y la caminata más corta a la Ciudad Vieja de los candidatos, útil para entrar a las murallas a la apertura.",
        "watch": "Ploče tiene calles en cuesta; confirmar con el anfitrión si el acceso al edificio tiene escalones antes de reservar con maletas.",
        "url": "https://www.booking.com/hotel/hr/apartments-lora.en-gb.html"
      },
      {
        "name": "Chill Out - Old Town & Seaview Apartments",
        "type": "apartamento",
        "area": "Ploče, ~2 min a pie del teleférico al Srđ y ~7 min de Banje Beach",
        "price": "~€100–160 la noche para dos, estimado sobre tarifas 2025/2026 (sin tarifa exacta para sep 2027)",
        "rating": "8,8/10 en Booking (sin número de reseñas verificado con certeza; aparece junto a otra ficha con 8,9/10)",
        "why": "Cocina equipada completa y queda a dos minutos de la estación del teleférico, uno de los planes clave del itinerario en Dubrovnik.",
        "watch": "El número exacto de reseñas no quedó verificado de forma consistente entre fuentes; confirmar en la ficha de Booking antes de reservar.",
        "url": "https://www.booking.com/hotel/hr/chill-out-old-town-amp-seaview-apartments.html"
      },
      {
        "name": "Hotel Lapad",
        "type": "hotel",
        "area": "Lapad, Lapadska obala 37, ~5-10 min a pie de la parada de bus a la Ciudad Vieja (bus 4/5/6, unos 15 min)",
        "price": "Desde ~US$87 la noche (aprox. €80) por habitación según Booking, sin tarifa exacta verificada para sep 2027",
        "rating": "8,7/10 en Booking · ~1.888 reseñas (contrastado en dos búsquedas de Booking)",
        "why": "Hotel con desayuno, piscina y recepción 24h para los días de salidas temprano (murallas, excursión a Ston), sin depender de un anfitrión particular.",
        "watch": "No tiene cocina: sirve como base de hotel sencillo, no para cocinar cenas; confirmar baño privado está incluido en todas las categorías de habitación antes de reservar.",
        "url": "https://www.booking.com/hotel/hr/lapad.en-gb.html"
      },
      {
        "name": "Dubrovnik Luxury Apartment Lapad",
        "type": "apartamento",
        "area": "Lapad, con la parada de la línea de bus 4 hacia la Ciudad Vieja justo afuera",
        "price": "~US$226–250 la noche (aprox. €210–230), según Booking — por encima del presupuesto medio-ajustado del viaje, incluir solo si se quiere un extra de confort",
        "rating": "9,7/10 en Booking · ~39 reseñas (otra ficha muestra 9,3/10 con 35 reseñas)",
        "why": "Cocina completa, muy bien calificado y transporte directo a la Ciudad Vieja en la puerta, útil si quieren un apartamento más amplio para los 4 días.",
        "watch": "Precio notablemente más alto que el resto de candidatos; verificar si hay unidades más económicas del mismo anfitrión antes de reservar esta en concreto.",
        "url": "https://www.booking.com/hotel/hr/dubrovnik-luxury-apartment-lapad.en-gb.html",
        "overBudget": true
      }
    ]
  },
  "barcelona": {
    "id": "barcelona",
    "city": "Barcelona",
    "nights": 3,
    "dates": "29 sep → 2 oct 2027",
    "areaAdvice": "El Eixample (entre Passeig de Gràcia y Plaça Catalunya) deja Sagrada Familia, Casa Batlló y el Aerobús/Rambla a pie o a un par de paradas de metro. Para el vuelo de las 9:15 del 2 de octubre, dormir cerca de Sants/Plaça Espanya también compensa: ahí sale el tren de Montserrat y hay Aerobús, L9 (vía trasbordo) y el tren directo al aeropuerto.",
    "avoid": "Con la regulación catalana del alquiler turístico (licencias HUT que caducan en 2028 y ya no se conceden nuevas), evitar reservar un piso sin número HUTB visible en el anuncio; mejor priorizar aparthoteles o apartamentos con licencia confirmada.",
    "candidates": [
      {
        "name": "Hotel Catalonia Passeig de Gràcia",
        "type": "hotel",
        "area": "Eixample, Gran Via de les Corts Catalanes 644 — a pocos minutos a pie de Passeig de Gràcia y de la parada de Aerobús en Plaça Catalunya",
        "price": "~€195–230 la noche para dos, según tarifas recientes de Booking; no hay tarifa específica publicada para sep/oct 2027",
        "rating": "9,2/10 en Booking (3.134 reseñas) · 4,6/5 en Tripadvisor (1.598 reseñas)",
        "why": "Ubicación muy central para el Gótico/Born, Sagrada Familia y Casa Batlló caminando o en metro corto, con nota alta y consistente en dos plataformas y buen desayuno.",
        "watch": "La relación calidad-precio (8,8/10) es algo más baja que el resto de categorías; conviene comparar tarifa final con otras fechas cercanas.",
        "url": "https://www.cataloniahotels.com/en/hotel/catalonia-passeig-de-gracia",
        "overBudget": true
      },
      {
        "name": "Habitat Apartments — Eixample 1",
        "type": "apartamento",
        "area": "Eixample, a 3 manzanas de Passeig de Gràcia",
        "price": "sin tarifa publicada verificada para dos personas; consultar disponibilidad directa en la web del operador",
        "rating": "8,5/10 (10 reseñas) en la web oficial de Habitat Apartments — muestra pequeña y no se encontró ficha equivalente en Booking/Tripadvisor para contrastar",
        "why": "Apartamento con cocina completa, licencia turística visible (HUTB-003448) y ubicación céntrica en el Eixample, ideal para desayunar en casa antes de las salidas tempranas.",
        "watch": "Pocas reseñas disponibles y precio no confirmado; dado el fin de las licencias HUT en 2028, confirmar con el operador que la licencia sigue vigente antes de reservar.",
        "url": "https://www.habitatapartments.com/es/barcelona/apartment/view/eixample-1"
      },
      {
        "name": "Inside Barcelona Apartments Sants",
        "type": "aparthotel",
        "area": "Sants, a 2 min a pie de la estación de Barcelona Sants y cerca de Plaça Espanya",
        "price": "~€64–115 la noche para dos en estudio, según tarifas recientes de Booking/Kayak; no hay tarifa específica publicada para sep/oct 2027",
        "rating": "8,9/10 en Booking (216 reseñas); las fichas de Tripadvisor para este operador están dispersas (entre 3,3/5 y 4,4/5 según la sub-propiedad), así que conviene leer reseñas recientes antes de reservar",
        "why": "Estudio con cocina completa justo al lado de Sants, donde sale el tren a Montserrat (vía Plaça Espanya) y hay buena conexión al aeropuerto para la salida del 2 de octubre.",
        "watch": "No se confirmó el número de licencia HUT en las fuentes consultadas; pedirlo directamente al operador antes de pagar, y revisar las reseñas negativas recientes sobre limpieza.",
        "url": "https://insidebarcelona.com/sants-apartments/"
      },
      {
        "name": "Hotel Catalonia Born",
        "type": "hotel",
        "area": "El Born, a pocos minutos a pie de Plaça Catalunya y del Barrio Gótico",
        "price": "~€95–140 la noche para dos, según tarifas recientes de Booking; no hay tarifa específica publicada para sep/oct 2027",
        "rating": "8,7/10 en Booking (3.282 reseñas) · 4,5/5 en Tripadvisor (2.590 reseñas)",
        "why": "Base muy cómoda para explorar el Gótico y el Born a pie, con terraza/piscina en azotea y nota alta y consistente en dos plataformas distintas.",
        "watch": "Algunos huéspedes comentan que la relación calidad-precio se siente más de 3 que de 4 estrellas; confirmar tarifa final antes de reservar.",
        "url": "https://www.cataloniahotels.com/en/hotel/catalonia-born"
      }
    ]
  }
};

window.STAYS = STAYS;
