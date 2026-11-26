// =============================================================================
// Eurotrip 2027 — fotos y tips por lugar
// Las claves coinciden exactamente con los ids de STOPS y DAYTRIPS en data.js.
//
// Las fotos se enlazan desde Wikimedia Commons (no se descargan). Cada una se
// revisó a ojo para que muestre el lugar correcto, es horizontal y tiene
// licencia libre; el crédito y la licencia van en la ficha de cada lugar.
// Si alguna dejara de cargar, app.js pinta un degradado con el nombre encima.
// =============================================================================

const PLACES = {
  "milan": {
    name: "Milán",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Milan_Cathedral_from_Piazza_del_Duomo.jpg/1280px-Milan_Cathedral_from_Piazza_del_Duomo.jpg",
      credit: "Jiuguang Wang — Wikimedia Commons",
      license: "CC BY-SA 3.0",
      alt: "El Duomo de Milán visto desde la plaza, con su fachada de mármol y agujas góticas",
    },
    tips: [
      { title: "La Última Cena, ya", text: "Es lo único del viaje que se agota meses antes: entradas a la venta ~3 meses antes en el sitio oficial (cenacolovinciano.vivaticket.it). Son turnos de 15 minutos y 35 personas." },
      { title: "El techo del Duomo a la apertura", text: "Compra el ticket con ascensor y entra en el primer turno (9:00): a las 11 la terraza es una fila. Desde arriba se camina entre las agujas, es lo mejor de Milán para Helena." },
      { title: "Aperitivo, no cena", text: "En Navigli o Brera, de 18:30 a 20:30: un Negroni Sbagliato o un Franciacorta trae comida incluida. Sale más barato que cenar y es la costumbre local." },
      { title: "El error típico", text: "Dejar la Galleria Vittorio Emanuele y el Duomo para el mediodía. Con jet lag, el día 1 rinde más temprano y acabando temprano." },
    ],
  },

  "lago-garda": {
    name: "Lago de Garda",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Malcesine_at_Lake_Garda%2C_2013.JPG/1280px-Malcesine_at_Lake_Garda%2C_2013.JPG",
      credit: "High Contrast — Wikimedia Commons",
      license: "CC BY 3.0 de",
      alt: "Los tejados de Malcesine sobre el lago de Garda",
    },
    tips: [
      { title: "Parquea antes de las 9", text: "Riva del Garda y Malcesine llenan sus parqueaderos a media mañana en septiembre. Si vas a Brenta o al Baldo, sal del apartamento a las 7:30." },
      { title: "Lugana con el pescado del lago", text: "El blanco local es el Lugana DOC (uva turbiana). Pídelo con lavarello o persico del lago en cualquier trattoria de la orilla." },
      { title: "Mercado para cocinar", text: "Hay fruterías y pescaderías en Riva y Torbole: aprovecha que el apartamento tiene cocina, porque los restaurantes de la orilla son caros para lo que dan." },
      { title: "El clima manda", text: "Deja el día de Brenta y el del Monte Baldo intercambiables: mira el pronóstico la noche anterior y usa el día claro para la montaña." },
    ],
  },

  "verona": {
    name: "Verona",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Italy_-_Verona_-_Arena.jpg/1280px-Italy_-_Verona_-_Arena.jpg",
      credit: "Arne Müseler — Wikimedia Commons",
      license: "Public domain",
      alt: "Vista aérea de la Arena romana de Verona rodeada por el centro histórico",
    },
    tips: [
      { title: "Amarone de verdad", text: "Es la casa del Amarone della Valpolicella: cata uno con 5+ años en una enoteca del centro (Antica Bottega del Vino es la clásica) y compara con un Valpolicella Ripasso." },
      { title: "La Arena por dentro", text: "Entra al anfiteatro romano, no solo lo veas desde la plaza. A mediados de septiembre ya casi no hay ópera, así que se recorre libre y vacío." },
      { title: "Sube a Castel San Pietro", text: "Veinte minutos a pie cruzando Ponte Pietra para la mejor vista de la ciudad y el Adigio. Gratis y con luz de atardecer." },
      { title: "Salta el balcón de Julieta", text: "Es un patio lleno de gente y chicle en la pared. Con una noche sola, cambia esa hora por la Basílica de San Zeno (románico, puertas de bronce)." },
    ],
  },

  "florencia": {
    name: "Florencia",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/View_of_Santa_Maria_del_Fiore_in_Florence.jpg/1280px-View_of_Santa_Maria_del_Fiore_in_Florence.jpg",
      credit: "Bruce Stokes on Flickr — Wikimedia Commons",
      license: "CC BY-SA 2.0",
      alt: "La cúpula de Brunelleschi y el campanario sobre los tejados de Florencia",
    },
    tips: [
      { title: "Uffizi y David, primer turno", text: "Reserva ambos con 2 meses de antelación y toma el primer horario (8:15 Uffizi, 8:15 Accademia). Ver el David sin multitud es otra experiencia." },
      { title: "Cúpula de Brunelleschi", text: "La subida va por reserva de hora obligatoria y es lo que más le va a gustar a Helena: se ven los frescos del Juicio Final a un metro. Reserva el mismo día que las entradas del Duomo." },
      { title: "Mercato Centrale para la despensa", text: "Planta baja en la mañana: pecorino, finocchiona, pan toscano sin sal. La planta alta es patio de comidas turístico, evítala." },
      { title: "Piazzale Michelangelo al atardecer", text: "Sube caminando por la Rampa del Poggi y sigue 10 minutos más hasta San Miniato al Monte: misma vista, con abadía y sin buses." },
    ],
  },

  "val-dorcia": {
    name: "Val d'Orcia",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Val_D_Orcia_Sunrise_%28151505625%29.jpeg/1280px-Val_D_Orcia_Sunrise_%28151505625%29.jpeg",
      credit: "Giuseppe Paris — Wikimedia Commons",
      license: "CC BY 3.0",
      alt: "Amanecer con niebla sobre las colinas y cipreses del Val d'Orcia",
    },
    tips: [
      { title: "Pecorino di Pienza", text: "Compra el fresco y el stagionato en una bottega de Pienza y pídelos al vacío para llevar. Con pan y una pera es la cena perfecta en el agriturismo." },
      { title: "Brunello con cita", text: "Las bodegas de Montalcino reciben con reserva previa (no se cae de sorpresa). Pide un Rosso di Montalcino además del Brunello: misma uva, mitad de precio." },
      { title: "La luz es el plan", text: "Las vistas de cipreses (Belvedere, la capilla de Vitaleta, San Quirico) se ven mejor la primera y la última hora. Al mediodía el valle se aplana." },
      { title: "Una noche es justa", text: "Con un solo día, elige Pienza + Montepulciano o Pienza + Montalcino. Querer los tres pueblos deja todo a medias." },
    ],
  },

  "roma": {
    name: "Roma",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Colosseum_in_Rome%2C_Italy_-_April_2007.jpg/1280px-Colosseum_in_Rome%2C_Italy_-_April_2007.jpg",
      credit: "Diliff — Wikimedia Commons",
      license: "CC BY-SA 2.5",
      alt: "El Coliseo de Roma iluminado al anochecer",
    },
    tips: [
      { title: "Coliseo y Vaticano, primer turno", text: "Reserva ~2 meses antes en los sitios oficiales (coopculture para el Coliseo, museivaticani.va). El primer ingreso del Vaticano es a las 8:00 y cambia el día entero." },
      { title: "El Panteón y el Trevi de noche", text: "Las dos cosas que se ven mejor sin multitud: pasa a las 7:00 o después de las 22:00. El Panteón ahora cobra entrada, revisa el horario." },
      { title: "Cena en Trastevere, lejos de la plaza", text: "Camina 3 o 4 cuadras detrás de Santa Maria in Trastevere. Pide cacio e pepe o carbonara en una trattoria sin fotos en la carta, y un Frascati o un Cesanese." },
      { title: "Cuatro noches, un barrio por día", text: "Roma se camina mucho: Centro storico, Vaticano/Prati, Coliseo/Celio, Appia. Mezclar barrios en un día se traduce en kilómetros perdidos." },
    ],
  },

  "plitvice": {
    name: "Plitvice",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Lika-Senj_%28HR%29%2C_Plitvicer_Seen%2C_Kleiner_Pr%C5%A1tavac_--_2022_--_0152.jpg/1280px-Lika-Senj_%28HR%29%2C_Plitvicer_Seen%2C_Kleiner_Pr%C5%A1tavac_--_2022_--_0152.jpg",
      credit: "Anil Öztas — Wikimedia Commons",
      license: "CC BY-SA 4.0",
      alt: "Agua turquesa y cascadas entre la vegetación en los lagos de Plitvice",
    },
    tips: [
      { title: "Entrada con hora y a la apertura", text: "Es el parque más visitado de Croacia y la entrada es con franja horaria: reserva la primera (7:00–8:00) en np-plitvicka-jezera.hr. A las 10 los pasarelas van en fila india." },
      { title: "Entra por la Entrada 2", text: "Permite hacer el circuito de los lagos superiores primero, en contra del flujo de buses que entran por la 1." },
      { title: "Zapato cerrado y sin bañarse", text: "Las pasarelas son de madera mojada y está prohibido nadar en todo el parque. Lleva agua: dentro hay muy poco dónde comprar." },
      { title: "Dormir al lado vale la pena", text: "Por eso la noche en Plitvice: te deja entrar antes que los tours que salen de Zagreb o Split." },
    ],
  },

  "split": {
    name: "Split",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Riva_promenade_in_Split%2C_Croatia_%2848693340418%29.jpg/1280px-Riva_promenade_in_Split%2C_Croatia_%2848693340418%29.jpg",
      credit: "dronepicr — Wikimedia Commons",
      license: "CC BY 2.0",
      alt: "El paseo de la Riva de Split con palmeras y terrazas",
    },
    tips: [
      { title: "El Palacio de Diocleciano se vive, no se visita", text: "El casco antiguo está construido dentro del palacio. Paga solo el campanario de la catedral y los sótanos; el resto son calles públicas." },
      { title: "Mercado para la cocina del apartman", text: "El Pazar (mercado verde) al este del palacio y la Peškarija (pescadería) al oeste, los dos en la mañana. Pescado fresco, higos y aceite de oliva de Dalmacia." },
      { title: "Marjan temprano o al atardecer", text: "El cerro-parque se sube en 30 minutos desde Varoš. A mediodía en septiembre pega duro el sol y no hay sombra en los miradores." },
      { title: "Prueba el peka", text: "El plato dálmata de carne o pulpo cocido bajo campana de hierro: hay que pedirlo con horas de antelación. Acompáñalo con un Plavac Mali." },
    ],
  },

  "hvar": {
    name: "Hvar",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/View_of_Hvar_02.jpg/1280px-View_of_Hvar_02.jpg",
      credit: "Bernard Gagnon — Wikimedia Commons",
      license: "CC BY-SA 4.0",
      alt: "El pueblo de Hvar y su puerto vistos desde la fortaleza",
    },
    tips: [
      { title: "La fortaleza Španjola al atardecer", text: "Veinte minutos de subida desde la plaza para ver el sol caer sobre las Pakleni. Es la postal de la isla y a esa hora está casi vacía." },
      { title: "Bogdanuša, el blanco de la isla", text: "Uva local que casi no sale de Hvar; pídela fría con pescado a la parrilla. El tinto de la isla es el Plavac Mali de Sveta Nedjelja." },
      { title: "Catamarán, no ferry lento", text: "Los catamaranes a Hvar ciudad (Krilo, Jadrolinija) son ~1 h y van sin carro. Compra con 1–2 meses: en temporada se llenan los horarios buenos." },
      { title: "Cuidado con la noche", text: "Hvar ciudad tiene fama de fiesta y los precios en el puerto lo reflejan. Comer una cuadra hacia adentro cuesta la mitad." },
    ],
  },

  "dubrovnik": {
    name: "Dubrovnik",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Casco_viejo_de_Dubrovnik%2C_Croacia%2C_2014-04-14%2C_DD_07.JPG/1280px-Casco_viejo_de_Dubrovnik%2C_Croacia%2C_2014-04-14%2C_DD_07.JPG",
      credit: "Diego Delso — Wikimedia Commons",
      license: "CC BY-SA 3.0",
      alt: "La ciudad amurallada de Dubrovnik sobre el Adriático",
    },
    tips: [
      { title: "Murallas a la apertura, sin excepción", text: "Abren a las 8:00 y el circuito es de 2 km sin sombra ni salida intermedia. A las 10 con tres cruceros en puerto es insoportable." },
      { title: "Mira el calendario de cruceros", text: "En portdubrovnik.hr se ve cuántos barcos llegan cada día. Usa los días de más cruceros para las excursiones (Ston, Elafiti) y los libres para la ciudad vieja." },
      { title: "Teleférico al Srđ al final del día", text: "Se sube en 4 minutos y la vista de la ciudad amurallada con el atardecer es la mejor del viaje. Bájate caminando si quedan ganas." },
      { title: "Duerme fuera de las murallas", text: "En Ploče o Lapad el apartman cuesta mucho menos, hay cocina de verdad y la ciudad vieja queda a 10–15 minutos a pie." },
    ],
  },

  "barcelona": {
    name: "Barcelona",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/SF_octubre_26.jpg/1280px-SF_octubre_26.jpg",
      credit: "Canaan — Wikimedia Commons",
      license: "CC BY-SA 4.0",
      alt: "La Sagrada Familia de Barcelona vista desde el parque",
    },
    tips: [
      { title: "Sagrada Familia a la primera hora", text: "Reserva ~2 meses antes en sagradafamilia.org y toma el turno de las 9:00: la luz de la mañana entra por los vitrales del lado este y es cuando el interior explota de color." },
      { title: "Park Güell también con hora", text: "La zona monumental es de acceso controlado. Primer turno y entras por la puerta de Carretera del Carmel para no subir toda la cuesta." },
      { title: "Cava, Priorat y queso", text: "Para Helena: una vermutería del Born o del Poble-sec, y en la Boqueria queso de la Formatgeria. Pide un Priorat o un Montsant y compara con el Cava brut nature." },
      { title: "Compras y tax free", text: "Es la última parada: aquí se hacen las compras y aquí se consigue la maleta extra. Pide el formulario de tax free al comprar y hazlo sellar en el aeropuerto antes de facturar." },
    ],
  },

  "como": {
    name: "Lago de Como",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Sentiero_del_Viandante_DSC_6340_%2814020554463%29.jpg/1280px-Sentiero_del_Viandante_DSC_6340_%2814020554463%29.jpg",
      credit: "Luca Casartelli — Wikimedia Commons",
      license: "CC BY-SA 2.0",
      alt: "El lago de Como entre montañas, desde el Sendero del Viandante",
    },
    tips: [
      { title: "Varenna antes que Bellagio", text: "El tren desde Milano Centrale a Varenna-Esino es 1 h y llega al borde del agua. Bellagio es más famosa y mucho más llena." },
      { title: "Ferry como paseo", text: "El triángulo Varenna–Bellagio–Menaggio se hace con un billete de ferry y es la mejor forma de ver las villas desde el agua." },
      { title: "Sendero del Viandante", text: "Haz el tramo Varenna–Vezio o Varenna–Lierna: 1–2 h de camino antiguo con vista al lago, justo lo que les gusta caminar." },
      { title: "Villa del Balbianello o Monastero", text: "Si solo entran a una villa, Balbianello (con reserva) por el jardín sobre el agua; Monastero en Varenna es más barata y queda a pie." },
    ],
  },

  "brenta": {
    name: "Dolomitas de Brenta",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Cima_del_Groste.jpg/1280px-Cima_del_Groste.jpg",
      credit: "Glysiak — Wikimedia Commons",
      license: "CC BY-SA 4.0",
      alt: "Las cumbres rocosas de las Dolomitas de Brenta",
    },
    tips: [
      { title: "Lago di Tovel temprano", text: "El parqueadero de Tovel se llena antes de las 10 y es de pago. Llegando a las 8:30 se camina la vuelta al lago casi solos." },
      { title: "Molveno y el teleférico Pradel", text: "Desde Pradel hay senderos cortos con el muro del Brenta de frente, sin necesitar vía ferrata ni refugio." },
      { title: "Revisa los horarios de los teleféricos", text: "A mediados de septiembre varios cierran o recortan horario entre temporadas. Confirma el día antes en la web del impianto." },
      { title: "Lleva capas y almuerzo", text: "A 1.500–2.000 m la mañana está a 8 °C aunque en Garda hagan 25. Un almuerzo de mercado ahorra la cuenta del refugio." },
    ],
  },

  "monte-baldo": {
    name: "Monte Baldo",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Rifugio_a_Punta_Telegrafo_%28panorama%29.jpg/1280px-Rifugio_a_Punta_Telegrafo_%28panorama%29.jpg",
      credit: "Adert — Wikimedia Commons",
      license: "CC BY-SA 4.0",
      alt: "Refugio y sendero en la cresta del Monte Baldo",
    },
    tips: [
      { title: "Primer teleférico desde Malcesine", text: "La cabina gira sobre su eje y en los primeros viajes del día el lago está sin bruma. Después de las 11 se forma fila larga." },
      { title: "Camina la cresta", text: "Desde la estación alta hay un sendero fácil por la cumbre con el Garda a un lado y los Dolomitas al otro: 1–2 h ida y vuelta." },
      { title: "O bájate en bici", text: "Se puede subir la bici en el teleférico y bajar por pista. Si no, kayak en Torbole es el otro plan de ese día." },
      { title: "Es el comodín del clima", text: "Este día es el respaldo de Brenta: si el pronóstico de montaña está malo, cámbialos sin pensarlo." },
    ],
  },

  "chianti": {
    name: "Chianti",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/OBellavistaParticolareColoriGiallo.jpg/1280px-OBellavistaParticolareColoriGiallo.jpg",
      credit: "Arturo Pallanti — Wikimedia Commons",
      license: "CC BY-SA 4.0",
      alt: "Viñedos del Chianti con follaje dorado a contraluz",
    },
    tips: [
      { title: "Chianti Classico, el del gallo negro", text: "Busca el sello del Gallo Nero en la botella: es la denominación buena. Pide un Riserva o Gran Selezione para comparar con el base." },
      { title: "Una bodega, con cita", text: "Media tarde alcanza para una sola visita bien hecha, cerca de Greve o Panzano. Reserva por correo unos días antes." },
      { title: "Conduce tú poco", text: "Si van a catar los dos, considera un tour con conductor desde Florencia. Italia tiene 0,5 g/L y los caminos del Chianti son curvos." },
      { title: "Panzano para el queso y el embutido", text: "El pueblo tiene carnicería famosa y tiendas de pecorino: ideal para llevar la cena al Airbnb de Florencia." },
    ],
  },

  "montepulciano": {
    name: "Montepulciano",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Montepulciano02.jpg/1280px-Montepulciano02.jpg",
      credit: "Desconocido — Wikimedia Commons",
      license: "CC BY-SA 2.0",
      alt: "Tejados y campanarios de Montepulciano sobre el valle toscano",
    },
    tips: [
      { title: "Vino Nobile en una cantina histórica", text: "Varias bodegas del centro (Contucci, De' Ricci) tienen sótanos medievales bajo la plaza y cobran poco por la cata." },
      { title: "Sube a la Piazza Grande", text: "El pueblo es una cuesta larga; deja el carro en el parqueadero de abajo y sube caminando, que es parte del encanto." },
      { title: "Pici al ragù", text: "La pasta gruesa a mano de esta zona. Pídela con ragù de pato o con cacio e pepe toscano." },
      { title: "Elige entre Montepulciano y Montalcino", text: "Están a 45 minutos y en un día con Pienza no caben los dos. Nobile es más amable de joven; Brunello pide más años y más plata." },
    ],
  },

  "via-apia": {
    name: "Vía Apia",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Appian_Way.jpg/1280px-Appian_Way.jpg",
      credit: "Livioandronico2013 — Wikimedia Commons",
      license: "CC BY-SA 4.0",
      alt: "La calzada empedrada de la Vía Apia Antigua entre pinos romanos",
    },
    tips: [
      { title: "Domingo o temprano", text: "El tramo antiguo se cierra al tráfico los domingos; cualquier otro día, ve a primera hora. Alquila bici en el parque regional." },
      { title: "Una catacumba, no tres", text: "San Sebastián o Santa Domitila: entrada con guía obligatoria, ~40 minutos. Ver dos es redundante." },
      { title: "Lleva el adoquín en cuenta", text: "La calzada original es basalto irregular: bici de llanta ancha y guantes. Con llanta delgada se sufre." },
      { title: "Acueducto Claudio al final", text: "Si quedan fuerzas, el Parco degli Acquedotti está cerca y tiene los arcos en medio del pasto, sin un turista." },
    ],
  },

  "krka": {
    name: "Parque Nacional de Krka",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Skradinski_Buk_waterfall_wide.jpg/1280px-Skradinski_Buk_waterfall_wide.jpg",
      credit: "Irrmam — Wikimedia Commons",
      license: "CC BY-SA 4.0",
      alt: "Las cascadas de Skradinski Buk en el Parque Nacional de Krka",
    },
    tips: [
      { title: "Entra por Lozovac", text: "Es la entrada que queda de paso entre Plitvice y Split, con bus incluido hasta Skradinski Buk." },
      { title: "Ya no se puede nadar en Skradinski Buk", text: "El baño está prohibido desde 2021 en la cascada principal. No cargues con toalla contando con eso." },
      { title: "Dos horas bastan", text: "El circuito de pasarelas de Skradinski Buk es de ~2 km. Es una parada de camino, no un día entero: así llegan a Split con luz." },
      { title: "Compra la entrada en línea", text: "En np-krka.hr, con horario. En septiembre todavía hay cupos pero la fila de taquilla al mediodía es larga." },
    ],
  },

  "cueva-azul-vis": {
    name: "Cueva Azul e isla de Vis",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Entrance_of_the_Blue_Cave_on_Bisevo_island_in_Croatia_%2848693937372%29.jpg/1280px-Entrance_of_the_Blue_Cave_on_Bisevo_island_in_Croatia_%2848693937372%29.jpg",
      credit: "dronepicr — Wikimedia Commons",
      license: "CC BY 2.0",
      alt: "Una lancha entrando a la Cueva Azul de Biševo sobre agua turquesa",
    },
    tips: [
      { title: "La luz es a media mañana", text: "La Cueva Azul de Biševo se ilumina entre 10:00 y 12:00 con sol y mar en calma. Los tours que salen primero de Split son los que la alcanzan bien." },
      { title: "Puede cancelarse por oleaje", text: "Si hay viento, la cueva no se entra. Reserva con cancelación flexible y, si puedes, en los primeros días de Split para tener un día de repuesto." },
      { title: "Vis vale por sí sola", text: "Es la isla habitada más lejana, fue base militar cerrada hasta 1989 y por eso está poco construida. Komiža es el pueblo bonito." },
      { title: "Lancha rápida, no catamarán turístico", text: "Los tours en speedboat (10–12 personas) entran a calas que los barcos grandes no alcanzan. Lleva cortavientos: el viaje es mojado." },
    ],
  },

  "cetina-omis": {
    name: "Cañón del Cetina (Omiš)",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Omi%C5%A1_city_panorama_%282018-05-16%29.jpg/1280px-Omi%C5%A1_city_panorama_%282018-05-16%29.jpg",
      credit: "Sergei Gussev — Wikimedia Commons",
      license: "CC BY 2.0",
      alt: "El pueblo de Omiš en la desembocadura del río Cetina, bajo paredes de roca",
    },
    tips: [
      { title: "Rafting o canyoning, elige uno", text: "El rafting es suave y panorámico (bueno si quieren paisaje); el canyoning con neopreno es de saltos y toboganes. En septiembre el caudal está bajo, así que el rafting es tranquilo." },
      { title: "Reserva con un mes", text: "Las operadoras de Omiš trabajan por cupos de hora. Pide el turno de la mañana: en la tarde entra el viento del mar." },
      { title: "Sube a la fortaleza Mirabela", text: "Diez minutos de subida desde el casco de Omiš, vista del cañón desembocando en el Adriático." },
      { title: "No dejes cámara suelta", text: "Todo lo que lleves se moja. Funda estanca o déjalo en el carro; las operadoras suelen dar bidón seco." },
    ],
  },

  "trogir": {
    name: "Trogir",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Croatia-Trogir-Aerial-Photo-1.jpg/1280px-Croatia-Trogir-Aerial-Photo-1.jpg",
      credit: "Kucharek — Wikimedia Commons",
      license: "CC BY 3.0",
      alt: "Vista aérea de Trogir y su isla entre canales y mar",
    },
    tips: [
      { title: "El portal de Radovan", text: "La catedral de San Lorenzo tiene el mejor portal románico de Croacia (1240) y se puede subir al campanario. Lo que más le va a gustar a Helena del día." },
      { title: "Es una isla pequeña", text: "El casco antiguo se recorre en 2 h a pie. Combínalo con la tarde del Cetina, no le dediques un día." },
      { title: "Ve en bus o barco", text: "Está a 30 minutos de Split en bus local (línea 37) o en lancha en temporada; no vale la pena alquilar carro para esto." },
      { title: "Paseo por la Riva al atardecer", text: "El malecón sur con palmeras y la fortaleza Kamerlengo al final: ahí es donde se toma algo antes de volver." },
    ],
  },

  "pakleni": {
    name: "Islas Pakleni",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Pakleni_otoci_-_panoramio_%284%29.jpg/1280px-Pakleni_otoci_-_panoramio_%284%29.jpg",
      credit: "Dejan Sekuloski — Wikimedia Commons",
      license: "CC BY 3.0",
      alt: "Las islas Pakleni cubiertas de pinos frente a Hvar",
    },
    tips: [
      { title: "Kayak temprano, viento después", text: "El mar está como un plato antes de las 10; en la tarde entra el maestral y remar de vuelta cuesta el doble." },
      { title: "Palmižana y Jerolim", text: "Palmižana tiene bahía con jardín botánico y restaurantes; Jerolim es la más cercana y tranquila. Ambas a 30–50 min de remo desde Hvar." },
      { title: "Zapato de agua", text: "No hay arena: las entradas al mar son de piedra y erizos. Sandalia de goma cambia el día." },
      { title: "Si no quieren remar", text: "Hay taxi-boat constante desde el puerto de Hvar, cada media hora en temporada. Misma playa, cero esfuerzo." },
    ],
  },

  "bodegas-hvar": {
    name: "Bodegas y lavanda de Hvar",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Vineyards_Hvar.jpg/1280px-Vineyards_Hvar.jpg",
      credit: "Danilo Tic — Wikimedia Commons",
      license: "CC BY-SA 2.0",
      alt: "Viñedos en terrazas pedregosas de la isla de Hvar",
    },
    tips: [
      { title: "La costa sur es la buena", text: "Sveta Nedjelja y Ivan Dolac: viñedos en terrazas casi verticales sobre el mar. Zlatan Otok y Tomić son las bodegas clásicas." },
      { title: "La lavanda ya pasó", text: "Florece en junio y julio; en septiembre verás los campos cortados y comprarás aceite y bolsitas en Velo Grablje o Brusje. Que no te vendan la idea de los campos morados." },
      { title: "Prueba el Plavac Mali de viña vieja", text: "El de las terrazas de Dingač/Sveta Nedjelja es potente y concentrado. Pide también el blanco Bogdanuša para contrastar." },
      { title: "Tour con conductor", text: "La carretera de la costa sur es estrecha, con túnel de un carril. Si van a catar, mejor un tour o taxi que manejar." },
    ],
  },

  "ston": {
    name: "Ston y Pelješac",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/6/62/Ston_1.jpg",
      credit: "Mario Fajt — Wikimedia Commons",
      license: "CC BY 2.0",
      alt: "El pueblo de Ston con sus salinas y la muralla en la colina",
    },
    tips: [
      { title: "Ostras de Mali Ston", text: "Se comen en la bahía, recién abiertas, con limón y un vaso de blanco. Hay barcas que te llevan al criadero y las abren ahí mismo." },
      { title: "La muralla más larga de Europa", text: "5,5 km de muro del siglo XIV sobre las salinas. Se sube un tramo en 45 minutos: hazlo temprano, no hay sombra." },
      { title: "Dingač y Postup", text: "Las laderas más empinadas del Plavac Mali están en Pelješac. Para en una bodega del camino (Grgić, Saints Hills, Korta Katarina)." },
      { title: "Hora y media de carretera", text: "Desde Dubrovnik son ~1h30 cada vía, con el paso por Bosnia o el puente de Pelješac. Salgan temprano y confirmen si hace falta documento en el cruce." },
    ],
  },

  "elafiti-lokrum": {
    name: "Islas Elafiti o Lokrum",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Isla_de_Lokrum%2C_Croacia%2C_2014-04-14%2C_DD_01.JPG/1280px-Isla_de_Lokrum%2C_Croacia%2C_2014-04-14%2C_DD_01.JPG",
      credit: "Diego Delso — Wikimedia Commons",
      license: "CC BY-SA 3.0",
      alt: "La isla de Lokrum, boscosa, rodeada de mar en calma",
    },
    tips: [
      { title: "Elafiti si quieren mar, Lokrum si quieren medio día", text: "Las Elafiti (Koločep, Lopud, Šipan) son excursión de día completo en barco; Lokrum está a 15 minutos del puerto viejo y se hace en una tarde." },
      { title: "Lopud y Šunj", text: "Es la única playa de arena de verdad de la zona, al otro lado de la isla de Lopud. Llévate algo de comer, hay poco servicio." },
      { title: "Lokrum tiene pavos reales y monasterio", text: "Y un lago salado ('Mar Muerto') donde sí se puede nadar. Último barco de vuelta temprano: revisa el horario al llegar." },
      { title: "Ferry público vs. tour", text: "A las Elafiti hay ferry de línea de Jadrolinija, mucho más barato que el tour con almuerzo, si no les importa armar el día ustedes." },
    ],
  },

  "montserrat": {
    name: "Montserrat",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Montserrat_Natural_Park_4.jpg/1280px-Montserrat_Natural_Park_4.jpg",
      credit: "kallerna — Wikimedia Commons",
      license: "CC BY-SA 4.0",
      alt: "El monasterio de Montserrat al pie de sus agujas de roca",
    },
    tips: [
      { title: "Escolanía a las 13:00", text: "El coro de niños canta en la basílica solo a esa hora los días de semana (confirma el calendario). Es el motivo para subir temprano y no corriendo." },
      { title: "Tren + cremallera desde plaza España", text: "Combinado R5 hasta Monistrol y cremallera arriba: ~1h30 total. El billete TransMontserrat lo cubre todo." },
      { title: "Camina a Sant Jeroni o Santa Cova", text: "El funicular de Sant Joan deja arriba y de ahí hay sendero a la cumbre (~1 h). Santa Cova es más corto y va por el acantilado." },
      { title: "O cámbialo por la Boqueria", text: "Es el último día completo: si prefieren compras, mercado y empacar sin afán, Montserrat es lo primero que se cae del plan." },
    ],
  },

};

window.PLACES = PLACES;
