export const locales = ["es-AR", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es-AR";

const es = {
  brand: {
    name: "SuelosAR",
  },
  meta: {
    title: "Mapas y Cartas de Suelo: Buenos Aires, Santa Fe y más | SuelosAR",
    description: "Mapas y cartas de suelo de Buenos Aires, Santa Fe, Córdoba y San Luis, con cartografía del INTA. App gratis para Android y Windows, también sin conexión.",
  },
  language: {
    selectorLabel: "Seleccionar idioma",
    spanish: "Español",
    english: "English",
  },
  navigation: {
    maps: "Provincias",
  },
  accessibility: {
    skipToContent: "Saltar al contenido",
    siteHeader: "Encabezado del sitio",
    mainNavigation: "Navegación principal",
    homeLink: "SuelosAR, inicio",
    footer: "Pie de página",
    deviceMockup: "Dispositivo Android",
    androidDevice: "SuelosAR en un teléfono Android",
    windowsDevice: "SuelosAR en una notebook con Windows",
    applicationCapabilities: "Funciones de la aplicación",
    expandImage: "Ampliar imagen: {alt}",
    closeImage: "Cerrar imagen ampliada",
  },
  theme: {
    activateLight: "Activar tema claro",
    activateDark: "Activar tema oscuro",
  },
  hero: {
    label: "Disponible para Android y Windows",
    titleLineOne: "Mapas de suelos y cartografía oficial de la Provincia de Buenos Aires.",
    titleLineTwo: "En cualquier lugar. Incluso sin conexión.",
    description: "Consultá mapas y cartografía de suelos, Cartas de Suelo en PDF y herramientas GPS desde una aplicación independiente diseñada para trabajar completamente offline.",
    downloadAndroid: "Descargar para Android",
    downloadWindows: "Descargar para Windows",
    compatibility: "Compatible con Android 10+ y Windows 10/11",
    badges: ["Gratis", "Sin conexión", "Fuentes cartográficas del INTA", "Proyecto independiente"],
    androidScreenAlt: "Mapa de suelos abierto en SuelosAR para Android",
    windowsScreenAlt: "Mapa de suelos y búsqueda cartográfica en SuelosAR para Windows",
  },
  features: {
    title: "Mapas de suelos y herramientas GIS para el campo",
    subtitle: {
      beforeProvinces: "Mapas de suelos, Cartas de Suelo y herramientas GIS para la agronomía y la planificación agrícola en ",
      conjunction: ", ",
      lastConjunction: " y ",
      afterProvinces: ", Argentina. Pensado para productores agropecuarios, consultores, investigadores y estudiantes.",
    },
    statisticsIntro: "SuelosAR actualmente cuenta con",
    statistics: {
      provinces: { label: "Provincias con cobertura" },
      buenosAires: { label: "Cartas de Suelo · Buenos Aires" },
      santaFe: { label: "Series de suelo · Santa Fe" },
      cordoba: { label: "Series de suelo · Córdoba" },
      sanLuis: { label: "Series de suelo · San Luis" },
    },
    roadmap: {
      buenosAires: "Buenos Aires",
      santaFe: "Santa Fe",
      cordoba: "Córdoba",
      entreRios: "Entre Ríos",
      available: "Disponible",
      nextObjective: "Próximo objetivo",
      buenosAiresMilestone: "Vinculación entre dispositivos",
      santaFeMilestone: "Descarga bajo demanda",
      cordobaMilestone: "Nuevo motor de render",
    },
    deviceLinking: {
      title: "Vinculación entre dispositivos",
      subtitle: "Conservá tus mediciones, marcadores y favoritos entre Windows y Android.",
      windowsLabel: "SuelosAR en Windows",
      androidLabel: "SuelosAR en Android",
      linkedLabel: "Vinculados",
      measurements: "Mediciones",
      markers: "Marcadores",
      favorites: "Favoritos",
    },
    items: [
      { title: "Mapa GIS interactivo", description: "Explorá mapas de suelos de Buenos Aires, Santa Fe, Córdoba y San Luis en un entorno GIS rápido e intuitivo, diseñado para el trabajo de campo.", imageAlt: "Mapa GIS interactivo de SuelosAR con cartografía de suelos de Buenos Aires, Santa Fe, Córdoba y San Luis" },
      { title: "Cartografía oficial", description: "Consultá Cartas de Suelo con información de unidades cartográficas, series de suelo y descripciones del paisaje directamente desde el mapa.", imageAlt: "Carta de Suelo con unidades cartográficas y series de suelo en SuelosAR" },
      { title: "Visor PDF integrado", description: "Abrí informes oficiales de suelos al instante sin salir de la aplicación.", imageAlt: "Informe oficial de suelos abierto en el visor PDF integrado de SuelosAR" },
      { title: "Herramientas de medición", description: "Medí distancias y superficies directamente sobre el mapa para la planificación y el análisis a campo.", imageAlt: "Herramientas de medición de distancias y superficies sobre el mapa" },
      { title: "Marcadores personalizados", description: "Guardá observaciones y organizá ubicaciones importantes con marcadores personalizados.", imageAlt: "Marcadores personalizados organizados en SuelosAR" },
      { title: "Favoritos", description: "Accedé rápidamente a las unidades de suelo y los documentos que más usás desde una sección de favoritos.", imageAlt: "Sección de favoritos de SuelosAR con unidades de suelo y documentos guardados" },
    ],
  },
  catalog: {
    metaTitle: "Mapa de suelos de Argentina por provincia",
    metaDescription: "Mapas y cartas de suelo de Argentina por provincia: Buenos Aires, Santa Fe, Córdoba y San Luis. Qué información hay en cada una y cómo consultarla gratis.",
    eyebrow: "Cartografía provincial disponible",
    title: "Mapas de suelos de Argentina",
    description: "Conocé qué cartografía de suelos está disponible en cada provincia, cómo se organiza y cómo acceder a ella mediante SuelosAR.",
    cards: {
      buenosAires: {
        title: "Buenos Aires",
        description: "Consultá Cartas de Suelo por localidad, con series y unidades cartográficas.",
      },
      santaFe: {
        title: "Santa Fe",
        description: "Accedé al documento consolidado del INTA EEA Rafaela y consultá sus series de suelo.",
      },
      cordoba: {
        title: "Córdoba",
        description: "Recorré las unidades de suelo sobre el mapa y abrí las fichas de 409 series.",
      },
      sanLuis: {
        title: "San Luis",
        description: "Consultá 70 series de suelo y la composición de cada unidad en siete hojas.",
      },
    },
    availableLabel: "Disponible",
    preparationLabel: "En preparación",
    cardLinkLabel: "Conocer la cartografía",
    provinceLinkPrefix: "Mapa de suelos de",
    sections: [
      { heading: "Mapa de suelos de Argentina, provincia por provincia", paragraphs: ["SuelosAR reúne mapas y cartas de suelo de Buenos Aires, Santa Fe, Córdoba y San Luis, con cartografía del INTA y organismos provinciales. Elegí tu provincia para ver qué series y cartas incluye, y consultalas gratis en Android o Windows, también sin conexión."] },
    ],
  },
  gallery: {
    title: "SuelosAR en Android",
    subtitle: "Mapas, documentos y ajustes pensados para un flujo de trabajo móvil ágil.",
    screenAltSuffix: "en SuelosAR",
    items: [
      { src: "/images/screenshots/gis.jpg", title: "Flujo de trabajo móvil", description: "Accedé rápidamente a mapas, documentos y herramientas desde tu teléfono.", imageAlt: "Mapa GIS y accesos a documentos y herramientas en SuelosAR para Android", screenPosition: "50% 0%" },
      { src: "/images/screenshots/configuracion.jpg", title: "Configuración", description: "Personalizá la experiencia según tu dispositivo y forma de trabajo.", imageAlt: "Opciones de configuración de SuelosAR para Android", screenPosition: "50% 0%" },
    ],
  },
  faq: {
    title: "Preguntas frecuentes",
    subtitle: "Todo lo esencial sobre SuelosAR, su cobertura y su funcionamiento.",
    items: [
      { question: "¿Qué es SuelosAR?", answer: "SuelosAR es una aplicación independiente para Android y Windows que permite consultar cartografía de suelos y trabajar con herramientas GIS." },
      { question: "¿Funciona sin internet?", answer: "Sí. La cartografía y las herramientas principales siguen disponibles sin conexión." },
      { question: "¿Qué provincias incluye actualmente?", answer: "La aplicación incluye cartografía de Buenos Aires, Santa Fe, Córdoba y San Luis." },
      { question: "¿Dónde puedo ver el mapa de suelos de la Provincia de Buenos Aires?", answer: "La página provincial detalla la cobertura disponible y cómo consultarla.", link: { href: "/mapa-suelos-buenos-aires", label: "Ver el mapa y las Cartas de Suelo de Buenos Aires." } },
      { question: "¿Dónde puedo ver el mapa de suelos de la Provincia de Santa Fe?", answer: "La página provincial explica el documento consolidado y cómo consultar sus series.", link: { href: "/mapa-suelos-santa-fe", label: "Ver las series de suelo de Santa Fe." } },
      { question: "¿Dónde puedo ver el mapa de suelos de la Provincia de Córdoba?", answer: "La página provincial explica qué series y unidades incluye y a qué escala.", link: { href: "/mapa-suelos-cordoba", label: "Ver el mapa y las series de suelo de Córdoba." } },
      { question: "¿Dónde puedo ver el mapa de suelos de la Provincia de San Luis?", answer: "La página provincial detalla las hojas disponibles y la composición de sus unidades.", link: { href: "/mapa-suelos-san-luis", label: "Ver el mapa y las series de suelo de San Luis." } },
      { question: "¿De dónde provienen los datos?", answer: "La información proviene de Cartas de Suelo y cartografía del INTA y, en Córdoba y San Luis, también de los gobiernos provinciales.", link: { href: "/data-sources", label: "Consultá las fuentes de cartografía de suelos." } },
      { question: "¿Es gratuita?", answer: "Sí. SuelosAR se puede descargar y utilizar de forma gratuita." },
      { question: "¿Qué dispositivos son compatibles?", answer: "SuelosAR es compatible con Android 10 o posterior y Windows 10/11." },
    ],
  },
  soilMap: {
    nameIndex: {
      title: "Cartas de Suelo de Buenos Aires por localidad",
      text: "Buscá tu zona en el listado: Pergamino, Junín, Balcarce, Tandil, Tres Arroyos, Bahía Blanca, Olavarría y muchas más. Cada nombre es una Carta de Suelo o una ficha de serie que podés abrir en SuelosAR.",
      toggle: "Ver todas las cartas y fichas",
    },
    badge: "Provincia de Buenos Aires",
    title: "Mapa de Suelos de la Provincia de Buenos Aires",
    subtitle: "Consultá las 386 Cartas de Suelo de Buenos Aires en PDF y sin conexión, basadas en fuentes oficiales del INTA.",
    intro: {
      title: "¿Qué es un mapa de suelos?",
      paragraph: "Organiza el territorio en unidades según sus características de suelo — una referencia para la agronomía, la planificación y el trabajo de campo.",
    },
    glossary: [
      { term: "Unidad cartográfica", description: "Cada zona delimitada en el mapa según sus características de suelo." },
      { term: "Serie de suelo", description: "Clasifica el tipo de suelo y sus propiedades dentro de una unidad." },
      { term: "Carta de Suelo", description: "El informe oficial que documenta una unidad y sus series." },
    ],
    inta: {
      title: "Mapa de suelos de Buenos Aires e INTA",
      paragraph: "La cartografía se basa en fuentes oficiales del INTA, sin implicar afiliación con el organismo.",
      linkLabel: "Conocé las fuentes de datos.",
    },
    stats: [
      { value: "386", label: "Cartas de Suelo" },
      { value: "407", label: "Series de suelo" },
      { value: "2.274", label: "Unidades" },
    ],
    usage: {
      title: "¿Para qué sirve?",
      items: [
        "Interpretar el territorio y sus características de suelo.",
        "Planificar decisiones agrícolas y productivas.",
        "Dar apoyo al trabajo de campo.",
        "Habilitar análisis territoriales con GIS.",
      ],
    },
    howTo: {
      title: "¿Cómo consultarla?",
      text: "Buscá una localidad, unidad o serie en SuelosAR para abrir su Carta de Suelo.",
      linkLabel: "Ver todas las funcionalidades.",
    },
    coverage: {
      title: "Cobertura actual",
      text: "386 Cartas de Suelo por localidad y 17 fichas de series de suelo de los partidos de Patagones y Villarino. SuelosAR también cubre Santa Fe, Córdoba y San Luis.",
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        { question: "¿Qué es un mapa de suelos?", answer: "Representación cartográfica que organiza el territorio en unidades según sus características de suelo." },
        { question: "¿Qué es una Carta de Suelo?", answer: "El informe oficial que describe una unidad cartográfica y sus series de suelo asociadas." },
        { question: "¿Qué diferencia hay entre un mapa de suelos y una Carta de Suelo?", answer: "El mapa muestra la ubicación de cada unidad; la Carta de Suelo la describe en detalle." },
        { question: "¿Qué información puedo consultar en la cartografía?", answer: "Unidades cartográficas, series de suelo, descripciones del paisaje y Cartas de Suelo en PDF." },
        { question: "¿Hay información de suelos de Patagones y Villarino?", answer: "Sí. SuelosAR incluye 17 fichas de series de suelo de Patagones y Villarino, además de las 386 Cartas de Suelo de la provincia." },
      ],
    },
    closing: {
      title: "¿Querés explorar esta cartografía vos mismo?",
      text: "Descargá SuelosAR para Android o Windows.",
    },
    imageAlt: "Carta de Suelo con unidades cartográficas y series de suelo consultada en SuelosAR",
    deviceLabel: "Ejemplo de una Carta de Suelo",
    showcase: {
      headline: "386 Cartas de Suelo.",
      supporting: "Cartografía oficial del INTA para toda la Provincia de Buenos Aires.",
    },
  },
  soilMapSantaFe: {
    nameIndex: {
      title: "Series de suelo de Santa Fe por nombre",
      text: "Muchas series llevan el nombre de una localidad: Zavalla, Rafaela, Casilda, Venado Tuerto, Reconquista, Esperanza o Tostado. Buscá la tuya: cada ficha se puede abrir en SuelosAR.",
      toggle: "Ver las 213 series de Santa Fe",
    },
    badge: "Provincia de Santa Fe",
    title: "Mapa de Suelos de la Provincia de Santa Fe",
    subtitle: "213 series de suelo en un documento consolidado de 640 páginas del INTA EEA Rafaela.",
    intro: {
      title: "¿Qué cubre SuelosAR en Santa Fe?",
      paragraph: "SuelosAR reúne la información de suelos de la Provincia de Santa Fe en un documento consolidado de 640 páginas que describe sus 213 series de suelo, elaborado por el INTA EEA Rafaela.",
    },
    glossary: [
      { term: "Serie de suelo", description: "Clasifica el tipo de suelo y sus propiedades dentro de una zona de la provincia." },
      { term: "Documento consolidado", description: "El informe único que reúne la descripción de todas las series de suelo de Santa Fe." },
      { term: "INTA EEA Rafaela", description: "La Estación Experimental Agropecuaria del INTA que elaboró el relevamiento utilizado como fuente." },
    ],
    inta: {
      title: "Mapa de suelos de Santa Fe e INTA",
      paragraph: "La información se basa en el relevamiento de suelos del INTA EEA Rafaela, sin implicar afiliación con el organismo.",
      linkLabel: "Conocé las fuentes de datos.",
    },
    stats: [
      { value: "213", label: "Series de suelo" },
      { value: "1", label: "Documento consolidado" },
      { value: "640", label: "Páginas" },
    ],
    usage: {
      title: "¿Para qué sirve?",
      items: [
        "Consultar las series de suelo presentes en cada zona de la provincia.",
        "Planificar decisiones agrícolas y productivas.",
        "Dar apoyo al trabajo de campo.",
        "Complementar el análisis territorial con GIS.",
      ],
    },
    howTo: {
      title: "¿Cómo consultarla?",
      text: "Buscá tu zona o serie de suelo en SuelosAR para abrirla dentro del documento consolidado de Santa Fe, disponible también sin conexión.",
      linkLabel: "Ver todas las funcionalidades.",
    },
    coverage: {
      title: "Cobertura actual",
      text: "Disponible para Android y Windows, con uso offline, junto a Buenos Aires, Córdoba y San Luis.",
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        { question: "¿Cuántas series de suelo de Santa Fe están disponibles en SuelosAR?", answer: "SuelosAR incluye las 213 series de suelo relevadas por el INTA EEA Rafaela para la Provincia de Santa Fe." },
        { question: "¿SuelosAR tiene cartas de suelo de Santa Fe?", answer: "No como documentos individuales por localidad. A diferencia de Buenos Aires, que sí cuenta con Cartas de Suelo por localidad, Santa Fe se consulta a través de un único documento consolidado de 640 páginas que reúne sus 213 series de suelo, elaborado por el INTA EEA Rafaela." },
        { question: "¿Cuál es la fuente de la información de suelos de Santa Fe?", answer: "La fuente es el relevamiento de suelos del INTA EEA Rafaela." },
        { question: "¿SuelosAR funciona sin conexión en Santa Fe?", answer: "Sí. La documentación de suelos de Santa Fe, igual que la de Buenos Aires, está disponible sin conexión dentro de SuelosAR." },
        { question: "¿SuelosAR es un producto oficial del INTA?", answer: "No. SuelosAR es un proyecto independiente que utiliza fuentes públicas del INTA, sin afiliación ni respaldo oficial del organismo." },
      ],
    },
    closing: {
      title: "¿Querés consultar las series de suelo de Santa Fe?",
      text: "Descargá SuelosAR para Android o Windows.",
    },
    imageAlt: "Entorno GIS de SuelosAR utilizado para consultar cartografía de suelos",
    deviceLabel: "Ejemplo del entorno GIS de SuelosAR",
    showcase: {
      headline: "213 series de suelo.",
      supporting: "Una fuente consolidada de 640 páginas del INTA EEA Rafaela.",
    },
  },
  soilMapCordoba: {
    nameIndex: {
      title: "Series de suelo de Córdoba por nombre",
      text: "Muchas series llevan el nombre de una localidad: Río Cuarto, Marcos Juárez, Villa María, San Francisco, Oncativo, Laboulaye o Jesús María. Buscá la tuya: cada ficha se puede abrir en SuelosAR.",
      toggle: "Ver las 409 series de Córdoba",
    },
    badge: "Provincia de Córdoba",
    title: "Mapa de Suelos de la Provincia de Córdoba",
    subtitle: "409 series de suelo y unidades cartográficas sobre el mapa, a partir de las Cartas de Suelos del INTA y el Gobierno de Córdoba.",
    intro: {
      title: "¿Qué cubre SuelosAR en Córdoba?",
      paragraph: "SuelosAR muestra las unidades de suelo de Córdoba sobre el mapa y las vincula con la descripción de sus series: 409 fichas reunidas en un PDF de 833 páginas.",
    },
    glossary: [
      {
        term: "Unidad cartográfica",
        description: "Cada área delimitada en el mapa, con su símbolo, clase de capacidad de uso e índice de productividad cuando la fuente los informa.",
      },
      {
        term: "Serie de suelo",
        description: "Clasifica el tipo de suelo y sus propiedades. Córdoba reúne 409 en la aplicación.",
      },
      {
        term: "Hoja",
        description: "Cada porción del territorio en que se publican las Cartas de Suelos, identificada con el nombre de una localidad.",
      }
    ],
    inta: {
      title: "Cartas de Suelos de Córdoba e INTA",
      paragraph: "La información proviene de las Cartas de Suelos de Córdoba, del INTA y el Gobierno de Córdoba, sin implicar afiliación con esos organismos.",
      linkLabel: "Conocé las fuentes de datos.",
    },
    stats: [
      {
        value: "409",
        label: "Series de suelo",
      },
      {
        value: "59",
        label: "Hojas con paisaje descripto",
      },
      {
        value: "833",
        label: "Páginas de fichas",
      }
    ],
    usage: {
      title: "¿Para qué sirve?",
      items: [
        "Reconocer qué suelos hay en un campo o una zona de la provincia.",
        "Consultar la capacidad de uso y el paisaje de cada unidad.",
        "Planificar decisiones agrícolas y productivas.",
        "Dar apoyo al trabajo de campo con GPS.",
      ]
    },
    howTo: {
      title: "¿Cómo consultarla?",
      text: "Tocá una unidad en el mapa de Córdoba para ver sus series y abrir la ficha en PDF, o buscá la serie por su nombre.",
      linkLabel: "Ver todas las funcionalidades.",
    },
    coverage: {
      title: "Cobertura actual",
      text: "Disponible para Android y Windows, junto a Buenos Aires, Santa Fe y San Luis. La cartografía de base es 1:50.000 y 1:100.000, con cobertura residual 1:500.000.",
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        {
          question: "¿Cuántas series de suelo de Córdoba incluye SuelosAR?",
          answer: "SuelosAR incluye las fichas de 409 series de suelo de Córdoba, reunidas en un PDF de 833 páginas.",
        },
        {
          question: "¿Dónde puedo ver las Cartas de Suelo de Córdoba?",
          answer: "En SuelosAR podés recorrer las unidades de suelo de Córdoba sobre el mapa y abrir la ficha de cada serie. La publicación original corresponde al INTA y al Gobierno de Córdoba.",
        },
        {
          question: "¿A qué escala está el mapa de suelos de Córdoba?",
          answer: "La cartografía combina escalas 1:50.000 y 1:100.000, con cobertura residual 1:500.000 donde no hay información más detallada.",
        },
        {
          question: "¿Funciona sin conexión en Córdoba?",
          answer: "Sí. En Android, primero descargás la cartografía de la provincia desde la aplicación; después podés usarla sin conexión.",
        },
        {
          question: "¿SuelosAR es un producto oficial del INTA?",
          answer: "No. SuelosAR es un proyecto independiente que utiliza fuentes públicas, sin afiliación ni respaldo oficial del INTA ni del Gobierno de Córdoba.",
        }
      ],
    },
    closing: {
      title: "¿Querés consultar los suelos de Córdoba?",
      text: "Descargá SuelosAR para Android o Windows.",
    },
    imageAlt: "Listado de series de suelo de Córdoba en SuelosAR",
    deviceLabel: "Listado de series de suelo de Córdoba en SuelosAR",
    showcase: {
      headline: "409 series de suelo.",
      supporting: "Cartas de Suelos del INTA y el Gobierno de Córdoba.",
    }
  },
  soilMapSanLuis: {
    nameIndex: {
      title: "Series de suelo de San Luis por nombre",
      text: "Muchas series llevan el nombre de una localidad: Villa Mercedes, Buena Esperanza, Naschel, Quines, Arizona, Batavia o Fraga. Buscá la tuya: cada ficha se puede abrir en SuelosAR.",
      toggle: "Ver las 70 series de San Luis",
    },
    badge: "Provincia de San Luis",
    title: "Mapa de Suelos de la Provincia de San Luis",
    subtitle: "70 series de suelo y la composición de las unidades cartográficas, a partir de las Cartas de Suelos del INTA.",
    intro: {
      title: "¿Qué cubre SuelosAR en San Luis?",
      paragraph: "SuelosAR muestra las unidades de suelo de San Luis sobre el mapa. En 379 de ellas podés ver qué series las componen y en qué porcentaje, y abrir la ficha de cada una de las 70 series.",
    },
    glossary: [
      {
        term: "Unidad cartográfica",
        description: "Cada área delimitada en el mapa. Puede ser una consociación, una asociación, un complejo o un grupo de suelos.",
      },
      {
        term: "Serie de suelo",
        description: "Clasifica el tipo de suelo y sus propiedades. San Luis reúne 70 fichas en la aplicación.",
      },
      {
        term: "Composición",
        description: "Las series que forman una unidad, con el porcentaje y la fase que informa la Carta de Suelos.",
      }
    ],
    inta: {
      title: "Cartas de Suelos de San Luis e INTA",
      paragraph: "La información proviene del INTA y el Gobierno de la Provincia de San Luis, sin implicar afiliación con esos organismos.",
      linkLabel: "Conocé las fuentes de datos.",
    },
    stats: [
      {
        value: "70",
        label: "Series de suelo",
      },
      {
        value: "379",
        label: "Unidades con composición",
      },
      {
        value: "7",
        label: "Hojas",
      }
    ],
    usage: {
      title: "¿Para qué sirve?",
      items: [
        "Reconocer qué suelos hay en un campo o una zona de la provincia.",
        "Conocer el porcentaje de cada serie dentro de una unidad.",
        "Planificar decisiones agrícolas y ganaderas.",
        "Dar apoyo al trabajo de campo con GPS.",
      ]
    },
    howTo: {
      title: "¿Cómo consultarla?",
      text: "Tocá una unidad en el mapa de San Luis para ver su composición y su paisaje, y abrí desde ahí la ficha de cada serie.",
      linkLabel: "Ver todas las funcionalidades.",
    },
    coverage: {
      title: "Cobertura actual",
      text: "Hojas Arizona, Buena Esperanza, Concarán, Martín de Loyola y Varela, San Luis, Villa General Roca y Villa Mercedes. Disponible para Android y Windows, junto a Buenos Aires, Santa Fe y Córdoba.",
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        {
          question: "¿Cuántas series de suelo de San Luis incluye SuelosAR?",
          answer: "SuelosAR incluye las fichas de 70 series de suelo de San Luis, reunidas en un PDF de 144 páginas.",
        },
        {
          question: "¿Qué Cartas de Suelo de San Luis están disponibles?",
          answer: "La composición de las unidades proviene de siete hojas: Arizona, Buena Esperanza, Concarán, Martín de Loyola y Varela, San Luis, Villa General Roca y Villa Mercedes.",
        },
        {
          question: "¿Qué información muestra cada unidad?",
          answer: "El tipo de unidad, las series que la componen con su porcentaje y fase, y la descripción del paisaje, cuando la fuente los informa.",
        },
        {
          question: "¿Funciona sin conexión en San Luis?",
          answer: "Sí. En Android, primero descargás la cartografía de la provincia desde la aplicación; después podés usarla sin conexión.",
        },
        {
          question: "¿SuelosAR es un producto oficial del INTA?",
          answer: "No. SuelosAR es un proyecto independiente, sin afiliación ni respaldo oficial del INTA ni del Gobierno de San Luis.",
        }
      ],
    },
    closing: {
      title: "¿Querés consultar los suelos de San Luis?",
      text: "Descargá SuelosAR para Android o Windows.",
    },
    imageAlt: "Listado de series de suelo de San Luis en SuelosAR",
    deviceLabel: "Listado de series de suelo de San Luis en SuelosAR",
    showcase: {
      headline: "70 series de suelo.",
      supporting: "Con la composición de cada unidad cartográfica.",
    }
  },
  downloadUnavailable: {
    eyebrow: "Descarga temporalmente no disponible",
    title: "La versión para {platform} todavía no está publicada.",
    description: "Estamos preparando el instalador para su distribución pública. Volvé a intentarlo más adelante o escribinos si necesitás información sobre la próxima versión.",
    android: "Android",
    windows: "Windows",
    backHome: "Volver al inicio",
    contact: "Contactar",
  },
  notFound: {
    eyebrow: "Error 404",
    title: "No encontramos esta página.",
    description: "Es posible que el enlace haya cambiado o que la dirección no sea correcta.",
    action: "Volver al inicio",
  },
  cta: {
    title: "Llevá la cartografía oficial al campo.",
    description: "Descargá SuelosAR y consultá cartografía de suelos de Buenos Aires, Santa Fe, Córdoba y San Luis, incluso sin conexión.",
    downloadAndroid: "Descargar para Android",
    downloadOfflineApk: "Descargar APK Offline",
    downloadWindows: "Descargar para Windows",
    trustLabel: "Información de confianza",
    badges: ["Buenos Aires, Santa Fe, Córdoba y San Luis", "Basado en cartografía oficial del INTA", "Funciona sin conexión"],
    provincesLinkLabel: "Explorar provincias",
  },
  footer: {
    description: "Proyecto independiente de cartografía digital de suelos para el trabajo profesional y académico en el campo.",
    quickLinksTitle: "Enlaces rápidos",
    quickLinks: [
      { label: "Inicio", href: "#contenido" },
      { label: "Características", href: "#features" },
      { label: "Galería", href: "#screenshots" },
      { label: "Preguntas frecuentes", href: "#faq" },
      { label: "Explorar provincias", href: "/mapas-de-suelos" },
      { label: "Descargar", href: "#download" },
    ],
    legalTitle: "Legal",
    legalItems: [
      { label: "Política de privacidad", href: "/privacy" },
      { label: "Términos de uso", href: "/terms" },
      { label: "Aviso legal", href: "/disclaimer" },
      { label: "Fuentes de datos", href: "/data-sources" },
    ],
    dataSourcesTitle: "Fuentes de datos",
    dataSource: "Cartografía oficial de suelos publicada por el INTA.",
    disclaimer: "SuelosAR es un proyecto independiente y no está afiliado ni cuenta con el respaldo oficial del INTA.",
    coverageLabel: "Cobertura actual",
    futureCoverage: "La cobertura puede cambiar entre versiones.",
    contactTitle: "Contacto",
    github: "GitHub",
    email: "Correo electrónico",
    copyright: "© 2026 SuelosAR",
    social: {
      youtube: "SuelosAR en YouTube",
      tiktok: "SuelosAR en TikTok",
      instagram: "SuelosAR en Instagram",
      facebook: "SuelosAR en Facebook",
    },
  },
  legal: {
    backHome: "Volver al inicio",
    lastUpdated: "Última actualización",
    updatedDate: "15 de julio de 2026",
    privacyUpdatedDate: "9 de diciembre de 2026",
    pages: {
      privacy: {
        title: "Política de privacidad",
        intro: "Esta política describe cómo el sitio web y la aplicación SuelosAR tratan la información necesaria para ofrecer sus funciones.",
        sections: [
          { heading: "Información del sitio web", paragraphs: ["El sitio no requiere crear una cuenta ni completar formularios. Las preferencias de idioma y tema se guardan localmente en el navegador para mantener la configuración elegida."] },
          { heading: "Vercel Web Analytics", paragraphs: ["El sitio usa Vercel Web Analytics, un servicio de analítica de Vercel, para medir visitas y páginas vistas. Este servicio se carga desde el propio sitio y es operado por Vercel, que procesa los datos según sus políticas. SuelosAR no usa Vercel Web Analytics para identificar a personas ni combina esos datos con otras fuentes; los resultados se usan solo para entender el uso general del sitio."] },
          { heading: "Mediciones agregadas", paragraphs: ["El sitio mantiene dos contadores agregados: los clics en los botones que abren SuelosAR en Google Play y la suma del contador de descargas que GitHub reporta para los instaladores .exe de releases públicas de la aplicación. El contador de clics no guarda direcciones IP, agentes de usuario, cookies, identificadores ni datos por visitante. Un límite antiabuso usa temporalmente un contador global, sin claves por persona.", "La aplicación de escritorio para Windows envía a Google Analytics 4, mediante un endpoint de SuelosAR en Vercel, un identificador aleatorio persistente por instalación y los eventos de primera apertura y apertura diaria. El identificador es seudónimo, no se deriva del equipo ni se reutiliza el UUID de sincronización. Permite contar instalaciones únicas que abrieron la aplicación; no incluye nombre, correo, ubicación, contenido del usuario, identificadores publicitarios ni huellas del dispositivo. El endpoint no guarda el identificador en Redis: allí solo suma totales diarios agregados de instalaciones activas y nuevas.", "La cifra de GitHub puede incluir descargas iniciadas desde cualquier origen; no permite confirmar que la transferencia haya terminado ni que la aplicación se haya instalado. Los contadores de esta sección no miden páginas vistas, ubicaciones ni características del dispositivo; las visitas al sitio se miden aparte con Vercel Web Analytics, descrito arriba. Para proteger el acceso al panel privado, Auth.js usa OAuth de GitHub y una cookie de sesión segura, HttpOnly y limitada al administrador; esta autenticación no se utiliza para los contadores.", "Vercel, Upstash, GitHub y Google, como proveedores de alojamiento, almacenamiento, autenticación, archivos y analítica, pueden procesar o conservar metadatos técnicos conforme a sus propias políticas y configuraciones. El sistema de métricas solo persiste los contadores agregados de la web; no copia esos metadatos técnicos a Redis."] },
          { heading: "Ubicación y funciones del dispositivo", paragraphs: ["SuelosAR puede solicitar acceso a la ubicación cuando se utilizan herramientas GPS. El permiso es administrado por el sistema operativo y puede desactivarse desde la configuración del dispositivo.", "La aplicación está diseñada para funcionar localmente y sin conexión. Las funciones de ubicación se utilizan para representar la posición y asistir el trabajo cartográfico dentro de la aplicación."] },
          { heading: "Servicios de terceros", paragraphs: ["Los enlaces externos, las plataformas de distribución y los repositorios de código pueden aplicar sus propias políticas de privacidad. SuelosAR no controla las prácticas de esos servicios."] },
          { heading: "Contacto", paragraphs: ["Las consultas relacionadas con privacidad pueden enviarse al correo de contacto publicado en el pie de página."] },
        ],
      },
      terms: {
        title: "Términos de uso",
        intro: "Al utilizar SuelosAR aceptás estos términos y reconocés el alcance informativo y técnico de la aplicación.",
        sections: [
          { heading: "Uso permitido", paragraphs: ["SuelosAR puede utilizarse con fines profesionales, académicos, educativos y de consulta. El usuario es responsable de emplear la información de acuerdo con la legislación y las prácticas aplicables a su actividad."] },
          { heading: "Disponibilidad", paragraphs: ["La aplicación y sus instaladores se ofrecen según disponibilidad. Las funciones, requisitos, cobertura y contenidos pueden cambiar entre versiones para mejorar la estabilidad o actualizar la información disponible."] },
          { heading: "Decisiones profesionales", paragraphs: ["SuelosAR es una herramienta de consulta y no reemplaza relevamientos, análisis especializados, asesoramiento profesional ni verificaciones realizadas sobre el terreno."] },
          { heading: "Propiedad intelectual", paragraphs: ["La aplicación, su identidad visual y su código pertenecen a sus respectivos titulares. La información cartográfica, marcas y contenidos de terceros conservan la titularidad y las condiciones definidas por sus organizaciones de origen."] },
          { heading: "Cambios en estos términos", paragraphs: ["Estos términos pueden actualizarse cuando cambien la aplicación, sus canales de distribución o los requisitos legales. La fecha de actualización se indica al comienzo de la página."] },
        ],
      },
      dataSources: {
        title: "Fuentes de cartografía de suelos",
        intro: "SuelosAR organiza y presenta cartografía de suelos de las Provincias de Buenos Aires, Santa Fe, Córdoba y San Luis para facilitar su consulta en dispositivos Android y Windows.",
        sections: [
          { heading: "Fuente cartográfica", paragraphs: ["La información de suelos de la Provincia de Buenos Aires se basa en cartografía oficial publicada por el Instituto Nacional de Tecnología Agropecuaria (INTA).", "La información de suelos de la Provincia de Santa Fe proviene del documento consolidado de series de suelo elaborado por el INTA EEA Rafaela.", "La información de suelos de la Provincia de Córdoba proviene de las Cartas de Suelos de Córdoba, del INTA y el Gobierno de Córdoba.", "La información de suelos de la Provincia de San Luis proviene del INTA y el Gobierno de la Provincia de San Luis; la composición de las unidades se tomó de las Cartas de Suelos del INTA."] },
          { heading: "Titularidad", paragraphs: ["Los datos, documentos, denominaciones y materiales originales pertenecen a sus respectivas organizaciones y titulares. Su inclusión en SuelosAR no transfiere derechos de propiedad ni implica patrocinio."] },
          { heading: "Cobertura actual", paragraphs: ["La versión actual incluye las Provincias de Buenos Aires, Santa Fe, Córdoba y San Luis. La cobertura puede ampliarse en versiones futuras cuando existan fuentes adecuadas y se complete su integración técnica."] },
          { heading: "Actualización y verificación", paragraphs: ["La fecha, escala y precisión dependen de cada fuente original. Para decisiones críticas se recomienda consultar también la publicación oficial correspondiente y verificar la información sobre el terreno."] },
        ],
      },
      disclaimer: {
        title: "Aviso legal",
        intro: "SuelosAR es un proyecto independiente creado para facilitar el acceso y la consulta de cartografía de suelos.",
        sections: [
          { heading: "Independencia institucional", paragraphs: ["SuelosAR no está afiliado, administrado, patrocinado ni respaldado oficialmente por el INTA. La referencia al organismo identifica la procedencia de la información cartográfica y no implica una relación institucional."] },
          { heading: "Alcance de la información", paragraphs: ["La cartografía y los documentos se proporcionan con fines informativos. Pueden existir diferencias de escala, fecha, interpretación, precisión o actualización respecto de las condiciones actuales del terreno."] },
          { heading: "Limitación de responsabilidad", paragraphs: ["Las decisiones productivas, técnicas, académicas o económicas deben complementarse con asesoramiento profesional y verificaciones apropiadas. El uso de la aplicación y de la información consultada queda bajo responsabilidad del usuario."] },
          { heading: "Marcas y contenidos", paragraphs: ["INTA y las demás denominaciones mencionadas pertenecen a sus respectivos titulares. SuelosAR respeta la autoría, atribución y titularidad de las fuentes utilizadas."] },
        ],
      },
    },
  },
} as const;

type DeepString<T> = T extends string
  ? string
  : T extends readonly (infer Item)[]
    ? readonly DeepString<Item>[]
    : T extends object
      ? { [Key in keyof T]: DeepString<T[Key]> }
      : T;

export type Dictionary = DeepString<typeof es>;

const en: Dictionary = {
  brand: {
    name: "SuelosAR",
  },
  meta: {
    title: "Soil Maps and Surveys: Buenos Aires, Santa Fe and More | SuelosAR",
    description: "Soil maps and surveys for Buenos Aires, Santa Fe, Córdoba and San Luis, based on INTA cartography. Free app for Android and Windows, also offline.",
  },
  language: {
    selectorLabel: "Select language",
    spanish: "Español",
    english: "English",
  },
  navigation: {
    maps: "Provinces",
  },
  accessibility: {
    skipToContent: "Skip to content",
    siteHeader: "Site header",
    mainNavigation: "Main navigation",
    homeLink: "SuelosAR, home",
    footer: "Footer",
    deviceMockup: "Android device",
    androidDevice: "SuelosAR on an Android phone",
    windowsDevice: "SuelosAR on a Windows laptop",
    applicationCapabilities: "Application capabilities",
    expandImage: "Expand image: {alt}",
    closeImage: "Close expanded image",
  },
  theme: {
    activateLight: "Activate light theme",
    activateDark: "Activate dark theme",
  },
  hero: {
    label: "Available for Android and Windows",
    titleLineOne: "Official soil cartography of Buenos Aires Province.",
    titleLineTwo: "Anywhere. Even Offline.",
    description: "Consult soil maps, PDF soil surveys and GPS tools in an independent application designed to work completely offline.",
    downloadAndroid: "Download for Android",
    downloadWindows: "Download for Windows",
    compatibility: "Compatible with Android 10+ and Windows 10/11",
    badges: ["Free", "Offline", "INTA cartographic sources", "Independent project"],
    androidScreenAlt: "Soil map open in SuelosAR for Android",
    windowsScreenAlt: "Soil map and cartography search in SuelosAR for Windows",
  },
  features: {
    title: "Soil maps and GIS tools for field work",
    subtitle: {
      beforeProvinces: "Soil maps, soil surveys and GIS tools for agronomy and agricultural planning in ",
      conjunction: ", ",
      lastConjunction: " and ",
      afterProvinces: ", Argentina. Built for agricultural producers, consultants, researchers and students.",
    },
    statisticsIntro: "SuelosAR currently includes",
    statistics: {
      provinces: { label: "Provinces with coverage" },
      buenosAires: { label: "Soil surveys · Buenos Aires" },
      santaFe: { label: "Soil series · Santa Fe" },
      cordoba: { label: "Soil series · Córdoba" },
      sanLuis: { label: "Soil series · San Luis" },
    },
    roadmap: {
      buenosAires: "Buenos Aires",
      santaFe: "Santa Fe",
      cordoba: "Córdoba",
      entreRios: "Entre Ríos",
      available: "Available",
      nextObjective: "Next objective",
      buenosAiresMilestone: "Cross-device sync",
      santaFeMilestone: "On-demand download",
      cordobaMilestone: "New rendering engine",
    },
    deviceLinking: {
      title: "Cross-device linking",
      subtitle: "Keep your measurements, markers and favorites in sync between Windows and Android.",
      windowsLabel: "SuelosAR on Windows",
      androidLabel: "SuelosAR on Android",
      linkedLabel: "Linked",
      measurements: "Measurements",
      markers: "Markers",
      favorites: "Favorites",
    },
    items: [
      { title: "Interactive GIS Map", description: "Explore soil maps of Buenos Aires, Santa Fe, Córdoba and San Luis in a fast, intuitive GIS environment designed for field work.", imageAlt: "Interactive SuelosAR GIS map displaying soil maps of Buenos Aires, Santa Fe, Córdoba and San Luis" },
      { title: "Official Cartography", description: "Consult soil surveys with mapping units, soil series and landscape descriptions directly from the map.", imageAlt: "SuelosAR soil survey with mapping units, soil series and landscape information" },
      { title: "Integrated PDF Viewer", description: "Open official soil reports instantly without leaving the application.", imageAlt: "Official soil report open in the integrated SuelosAR PDF viewer" },
      { title: "Measurement Tools", description: "Measure distances and areas directly on the map for planning and field analysis.", imageAlt: "Distance and area measurement tools displayed on the map" },
      { title: "Custom Markers", description: "Save observations and organize important locations with personalized markers.", imageAlt: "Personalized location markers organized in SuelosAR" },
      { title: "Favorites", description: "Quickly access frequently used soil units and documents from a dedicated favorites section.", imageAlt: "SuelosAR favorites section with saved soil units and documents" },
    ],
  },
  catalog: {
    metaTitle: "Soil Maps of Argentina",
    metaDescription: "Soil maps and surveys of Argentina by province: Buenos Aires, Santa Fe, Córdoba and San Luis. See what each one includes and how to consult it for free.",
    eyebrow: "Available provincial cartography",
    title: "Soil Maps of Argentina",
    description: "See what soil cartography is available in each province, how it is organized, and how to access it through SuelosAR.",
    cards: {
      buenosAires: {
        title: "Buenos Aires",
        description: "Explore soil surveys by locality, including soil series and mapping units.",
      },
      santaFe: {
        title: "Santa Fe",
        description: "Access the consolidated INTA EEA Rafaela document and consult its soil series.",
      },
      cordoba: {
        title: "Córdoba",
        description: "Browse soil units on the map and open the sheets for 409 series.",
      },
      sanLuis: {
        title: "San Luis",
        description: "Consult 70 soil series and the composition of each unit across seven map sheets.",
      },
    },
    availableLabel: "Available",
    preparationLabel: "In preparation",
    cardLinkLabel: "Explore the soil information",
    provinceLinkPrefix: "Soil map of",
    sections: [
      { heading: "Soil map of Argentina, province by province", paragraphs: ["SuelosAR brings together soil maps and surveys for Buenos Aires, Santa Fe, Córdoba and San Luis, with cartography from INTA and provincial agencies. Choose your province to see which series and surveys it includes, and consult them for free on Android or Windows, also offline."] },
    ],
  },
  gallery: {
    title: "SuelosAR on Android",
    subtitle: "Maps, documents and settings for an efficient mobile workflow. Screenshots are currently shown in Spanish.",
    screenAltSuffix: "in SuelosAR",
    items: [
      { src: "/images/screenshots/gis.jpg", title: "Mobile workflow", description: "Quickly access maps, documents and tools directly from your phone.", imageAlt: "GIS map with document and tool access in SuelosAR for Android", screenPosition: "50% 0%" },
      { src: "/images/screenshots/configuracion.jpg", title: "Settings", description: "Personalize the experience for your device and the way you work.", imageAlt: "SuelosAR configuration options on Android", screenPosition: "50% 0%" },
    ],
  },
  faq: {
    title: "Frequently asked questions",
    subtitle: "Essential information about SuelosAR, its coverage and how it works.",
    items: [
      { question: "What is SuelosAR?", answer: "SuelosAR is an independent Android and Windows application for consulting soil cartography and working with GIS tools." },
      { question: "Does it work without internet?", answer: "Yes. The cartography and core tools remain available without a connection." },
      { question: "Which provinces are currently included?", answer: "The application includes soil cartography for Buenos Aires, Santa Fe, Córdoba and San Luis." },
      { question: "Where can I see the Buenos Aires Province soil map?", answer: "The provincial page explains its available coverage and how to consult it.", link: { href: "/mapa-suelos-buenos-aires", label: "View Buenos Aires maps and soil surveys." } },
      { question: "Where can I see the Santa Fe Province soil map?", answer: "The provincial page explains the consolidated document and how to consult its soil series.", link: { href: "/mapa-suelos-santa-fe", label: "View Santa Fe soil series." } },
      { question: "Where can I see the Córdoba Province soil map?", answer: "The provincial page explains which series and units it includes and at what scale.", link: { href: "/mapa-suelos-cordoba", label: "View the Córdoba map and soil series." } },
      { question: "Where can I see the San Luis Province soil map?", answer: "The provincial page details the available sheets and the composition of their units.", link: { href: "/mapa-suelos-san-luis", label: "View the San Luis map and soil series." } },
      { question: "Where does the data come from?", answer: "The information comes from INTA soil maps and surveys and, in Córdoba and San Luis, also from the provincial governments.", link: { href: "/data-sources", label: "Review the soil cartography sources." } },
      { question: "Is it free?", answer: "Yes. SuelosAR can be downloaded and used free of charge." },
      { question: "Which devices are supported?", answer: "SuelosAR supports Android 10 or later and Windows 10/11." },
    ],
  },
  soilMap: {
    nameIndex: {
      title: "Buenos Aires soil surveys by locality",
      text: "Find your area in the list: Pergamino, Junín, Balcarce, Tandil, Tres Arroyos, Bahía Blanca, Olavarría and many more. Each name is a soil survey or series sheet you can open in SuelosAR.",
      toggle: "View all surveys and sheets",
    },
    badge: "Buenos Aires Province",
    title: "Soil Map of Buenos Aires Province",
    subtitle: "Consult 386 Buenos Aires soil surveys in PDF, offline, based on official INTA sources.",
    intro: {
      title: "What is a soil map?",
      paragraph: "It organizes the territory into units based on soil characteristics — a reference for agronomy, planning and field work.",
    },
    glossary: [
      { term: "Mapping unit", description: "Each area delimited on the map according to its soil characteristics." },
      { term: "Soil series", description: "Classifies the soil type and its properties within a unit." },
      { term: "Soil survey", description: "The official report documenting a unit and its series." },
    ],
    inta: {
      title: "Buenos Aires Soil Map and INTA",
      paragraph: "The cartography is based on official INTA sources, without implying affiliation with the organization.",
      linkLabel: "Learn about the data sources.",
    },
    stats: [
      { value: "386", label: "Soil Maps" },
      { value: "407", label: "Soil Series" },
      { value: "2,274", label: "Units" },
    ],
    usage: {
      title: "What is a soil map used for?",
      items: [
        "Interpret the territory and its soil characteristics.",
        "Plan agricultural and production decisions.",
        "Support field work.",
        "Enable land analysis with GIS.",
      ],
    },
    howTo: {
      title: "How to consult it?",
      text: "Search for a locality, unit or series in SuelosAR to open its soil survey.",
      linkLabel: "See all SuelosAR features.",
    },
    coverage: {
      title: "Current coverage",
      text: "386 soil surveys by locality and 17 soil series sheets for the Patagones and Villarino districts. SuelosAR also covers Santa Fe, Córdoba and San Luis.",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        { question: "What is a soil map?", answer: "A cartographic representation that organizes the territory into units based on soil characteristics." },
        { question: "What is a soil survey?", answer: "The official report that describes a mapping unit and its associated soil series." },
        { question: "What's the difference between a soil map and a soil survey?", answer: "The map shows the location of each unit; the soil survey describes it in detail." },
        { question: "What information can I consult in the cartography?", answer: "Mapping units, soil series, landscape descriptions and soil surveys in PDF." },
        { question: "Is there soil information for Patagones and Villarino?", answer: "Yes. SuelosAR includes 17 soil series sheets for Patagones and Villarino, in addition to the province's 386 soil surveys." },
      ],
    },
    closing: {
      title: "Want to explore this cartography yourself?",
      text: "Download SuelosAR for Android or Windows.",
    },
    imageAlt: "Soil survey with mapping units and soil series consulted in SuelosAR",
    deviceLabel: "Example of a soil survey",
    showcase: {
      headline: "386 Soil Maps.",
      supporting: "Official INTA cartography for the entire Buenos Aires Province.",
    },
  },
  soilMapSantaFe: {
    nameIndex: {
      title: "Santa Fe soil series by name",
      text: "Many series are named after a locality: Zavalla, Rafaela, Casilda, Venado Tuerto, Reconquista, Esperanza or Tostado. Find yours: every sheet can be opened in SuelosAR.",
      toggle: "View the 213 Santa Fe series",
    },
    badge: "Santa Fe Province",
    title: "Soil Map of Santa Fe Province",
    subtitle: "213 soil series in a 640-page consolidated document from INTA EEA Rafaela.",
    intro: {
      title: "What does SuelosAR cover in Santa Fe?",
      paragraph: "SuelosAR brings together Santa Fe Province's soil information in a 640-page consolidated document describing its 213 soil series, prepared by INTA EEA Rafaela.",
    },
    glossary: [
      { term: "Soil series", description: "Classifies the soil type and its properties within an area of the province." },
      { term: "Consolidated document", description: "The single report that brings together the description of all of Santa Fe's soil series." },
      { term: "INTA EEA Rafaela", description: "The INTA experimental station that prepared the survey used as a source." },
    ],
    inta: {
      title: "Santa Fe Soil Map and INTA",
      paragraph: "The information is based on the soil survey from INTA EEA Rafaela, without implying affiliation with the organization.",
      linkLabel: "Learn about the data sources.",
    },
    stats: [
      { value: "213", label: "Soil series" },
      { value: "1", label: "Consolidated document" },
      { value: "640", label: "Pages" },
    ],
    usage: {
      title: "What is it used for?",
      items: [
        "Look up the soil series present in each area of the province.",
        "Plan agricultural and production decisions.",
        "Support field work.",
        "Complement land analysis with GIS.",
      ],
    },
    howTo: {
      title: "How to consult it?",
      text: "Search for your area or soil series in SuelosAR to open it within Santa Fe's consolidated document, also available offline.",
      linkLabel: "See all SuelosAR features.",
    },
    coverage: {
      title: "Current coverage",
      text: "Available for Android and Windows, with offline use, alongside Buenos Aires, Córdoba and San Luis.",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        { question: "How many Santa Fe soil series are available in SuelosAR?", answer: "SuelosAR includes the 213 soil series surveyed by INTA EEA Rafaela for Santa Fe Province." },
        { question: "Does SuelosAR have Santa Fe soil surveys?", answer: "Not as individual documents per locality. Unlike Buenos Aires, which does have individual soil surveys per locality, Santa Fe is consulted through a single 640-page consolidated document that brings together its 213 soil series, prepared by INTA EEA Rafaela." },
        { question: "What is the source of the Santa Fe soil information?", answer: "The source is the soil survey from INTA EEA Rafaela." },
        { question: "Does SuelosAR work offline in Santa Fe?", answer: "Yes. Santa Fe's soil documentation, like Buenos Aires', is available offline within SuelosAR." },
        { question: "Is SuelosAR an official INTA product?", answer: "No. SuelosAR is an independent project that uses public INTA sources, without affiliation or official endorsement from the organization." },
      ],
    },
    closing: {
      title: "Want to consult Santa Fe's soil series?",
      text: "Download SuelosAR for Android or Windows.",
    },
    imageAlt: "SuelosAR GIS environment used to consult soil cartography",
    deviceLabel: "Example of the SuelosAR GIS environment",
    showcase: {
      headline: "213 soil series.",
      supporting: "A consolidated 640-page source from INTA EEA Rafaela.",
    },
  },
  soilMapCordoba: {
    nameIndex: {
      title: "Córdoba soil series by name",
      text: "Many series are named after a locality: Río Cuarto, Marcos Juárez, Villa María, San Francisco, Oncativo, Laboulaye or Jesús María. Find yours: every sheet can be opened in SuelosAR.",
      toggle: "View the 409 Córdoba series",
    },
    badge: "Córdoba Province",
    title: "Soil Map of Córdoba Province",
    subtitle: "409 soil series and mapping units on the map, based on the soil surveys by INTA and the Government of Córdoba.",
    intro: {
      title: "What does SuelosAR cover in Córdoba?",
      paragraph: "SuelosAR shows Córdoba's soil units on the map and links them to their series descriptions: 409 sheets in an 833-page PDF.",
    },
    glossary: [
      {
        term: "Mapping unit",
        description: "Each area delimited on the map, with its symbol, land capability class and productivity index when the source reports them.",
      },
      {
        term: "Soil series",
        description: "Classifies the soil type and its properties. The app includes 409 for Córdoba.",
      },
      {
        term: "Map sheet",
        description: "Each portion of the territory in which the soil surveys are published, named after a locality.",
      }
    ],
    inta: {
      title: "Córdoba Soil Surveys and INTA",
      paragraph: "The information comes from the Córdoba soil surveys by INTA and the Government of Córdoba, without implying affiliation with them.",
      linkLabel: "Learn about the data sources.",
    },
    stats: [
      {
        value: "409",
        label: "Soil series",
      },
      {
        value: "59",
        label: "Sheets with landscape notes",
      },
      {
        value: "833",
        label: "Pages of series sheets",
      }
    ],
    usage: {
      title: "What is it used for?",
      items: [
        "Identify the soils in a field or area of the province.",
        "Check the land capability and landscape of each unit.",
        "Plan agricultural and production decisions.",
        "Support field work with GPS.",
      ]
    },
    howTo: {
      title: "How to consult it?",
      text: "Tap a unit on the Córdoba map to see its series and open the PDF sheet, or search for a series by name.",
      linkLabel: "See all SuelosAR features.",
    },
    coverage: {
      title: "Current coverage",
      text: "Available for Android and Windows, alongside Buenos Aires, Santa Fe and San Luis. Base cartography is 1:50,000 and 1:100,000, with residual 1:500,000 coverage.",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          question: "How many Córdoba soil series does SuelosAR include?",
          answer: "SuelosAR includes sheets for 409 Córdoba soil series in an 833-page PDF.",
        },
        {
          question: "Where can I see the Córdoba soil surveys?",
          answer: "In SuelosAR you can browse Córdoba's soil units on the map and open the sheet for each series. The original publication belongs to INTA and the Government of Córdoba.",
        },
        {
          question: "What scale is the Córdoba soil map?",
          answer: "The cartography combines 1:50,000 and 1:100,000 scales, with residual 1:500,000 coverage where no more detailed information exists.",
        },
        {
          question: "Does it work offline in Córdoba?",
          answer: "Yes. On Android, first download the province's cartography in the app; then you can use it offline.",
        },
        {
          question: "Is SuelosAR an official INTA product?",
          answer: "No. SuelosAR is an independent project that uses public sources, without affiliation or official endorsement from INTA or the Government of Córdoba.",
        }
      ],
    },
    closing: {
      title: "Want to consult Córdoba's soils?",
      text: "Download SuelosAR for Android or Windows.",
    },
    imageAlt: "List of Córdoba soil series in SuelosAR",
    deviceLabel: "List of Córdoba soil series in SuelosAR",
    showcase: {
      headline: "409 soil series.",
      supporting: "Soil surveys by INTA and the Government of Córdoba.",
    }
  },
  soilMapSanLuis: {
    nameIndex: {
      title: "San Luis soil series by name",
      text: "Many series are named after a locality: Villa Mercedes, Buena Esperanza, Naschel, Quines, Arizona, Batavia or Fraga. Find yours: every sheet can be opened in SuelosAR.",
      toggle: "View the 70 San Luis series",
    },
    badge: "San Luis Province",
    title: "Soil Map of San Luis Province",
    subtitle: "70 soil series and the composition of mapping units, based on INTA soil surveys.",
    intro: {
      title: "What does SuelosAR cover in San Luis?",
      paragraph: "SuelosAR shows San Luis' soil units on the map. For 379 of them you can see which series they contain and in what percentage, and open the sheet for each of the 70 series.",
    },
    glossary: [
      {
        term: "Mapping unit",
        description: "Each area delimited on the map. It can be a consociation, an association, a complex or a soil group.",
      },
      {
        term: "Soil series",
        description: "Classifies the soil type and its properties. The app includes 70 sheets for San Luis.",
      },
      {
        term: "Composition",
        description: "The series that make up a unit, with the percentage and phase reported by the soil survey.",
      }
    ],
    inta: {
      title: "San Luis Soil Surveys and INTA",
      paragraph: "The information comes from INTA and the Government of San Luis Province, without implying affiliation with them.",
      linkLabel: "Learn about the data sources.",
    },
    stats: [
      {
        value: "70",
        label: "Soil series",
      },
      {
        value: "379",
        label: "Units with composition",
      },
      {
        value: "7",
        label: "Map sheets",
      }
    ],
    usage: {
      title: "What is it used for?",
      items: [
        "Identify the soils in a field or area of the province.",
        "See the percentage of each series within a unit.",
        "Plan crop and livestock decisions.",
        "Support field work with GPS.",
      ]
    },
    howTo: {
      title: "How to consult it?",
      text: "Tap a unit on the San Luis map to see its composition and landscape, and open the sheet for each series from there.",
      linkLabel: "See all SuelosAR features.",
    },
    coverage: {
      title: "Current coverage",
      text: "Sheets: Arizona, Buena Esperanza, Concarán, Martín de Loyola y Varela, San Luis, Villa General Roca and Villa Mercedes. Available for Android and Windows, alongside Buenos Aires, Santa Fe and Córdoba.",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          question: "How many San Luis soil series does SuelosAR include?",
          answer: "SuelosAR includes sheets for 70 San Luis soil series in a 144-page PDF.",
        },
        {
          question: "Which San Luis soil surveys are available?",
          answer: "Unit composition comes from seven sheets: Arizona, Buena Esperanza, Concarán, Martín de Loyola y Varela, San Luis, Villa General Roca and Villa Mercedes.",
        },
        {
          question: "What information does each unit show?",
          answer: "The unit type, its series with their percentage and phase, and the landscape description, when the source reports them.",
        },
        {
          question: "Does it work offline in San Luis?",
          answer: "Yes. On Android, first download the province's cartography in the app; then you can use it offline.",
        },
        {
          question: "Is SuelosAR an official INTA product?",
          answer: "No. SuelosAR is an independent project, without affiliation or official endorsement from INTA or the Government of San Luis.",
        }
      ],
    },
    closing: {
      title: "Want to consult San Luis' soils?",
      text: "Download SuelosAR for Android or Windows.",
    },
    imageAlt: "List of San Luis soil series in SuelosAR",
    deviceLabel: "List of San Luis soil series in SuelosAR",
    showcase: {
      headline: "70 soil series.",
      supporting: "With the composition of each mapping unit.",
    }
  },
  downloadUnavailable: {
    eyebrow: "Download temporarily unavailable",
    title: "The {platform} version has not been published yet.",
    description: "We are preparing the installer for public distribution. Please try again later or contact us for information about the next release.",
    android: "Android",
    windows: "Windows",
    backHome: "Back to home",
    contact: "Contact us",
  },
  notFound: {
    eyebrow: "Error 404",
    title: "We couldn’t find this page.",
    description: "The link may have changed or the address may be incorrect.",
    action: "Back to home",
  },
  cta: {
    title: "Take official soil cartography into the field.",
    description: "Download SuelosAR and consult soil cartography for Buenos Aires, Santa Fe, Córdoba and San Luis, even offline.",
    downloadAndroid: "Download for Android",
    downloadOfflineApk: "Download Offline APK",
    downloadWindows: "Download for Windows",
    trustLabel: "Trusted information",
    badges: ["Buenos Aires, Santa Fe, Córdoba and San Luis", "Based on official INTA soil cartography", "Works offline"],
    provincesLinkLabel: "Explore provinces",
  },
  footer: {
    description: "An independent digital soil cartography project for professional and academic field work.",
    quickLinksTitle: "Quick Links",
    quickLinks: [
      { label: "Home", href: "#contenido" },
      { label: "Features", href: "#features" },
      { label: "Gallery", href: "#screenshots" },
      { label: "FAQ", href: "#faq" },
      { label: "Explore provinces", href: "/mapas-de-suelos" },
      { label: "Download", href: "#download" },
    ],
    legalTitle: "Legal",
    legalItems: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Data Sources", href: "/data-sources" },
    ],
    dataSourcesTitle: "Data Sources",
    dataSource: "Official soil cartography published by INTA.",
    disclaimer: "SuelosAR is an independent project and is not affiliated with or officially endorsed by INTA.",
    coverageLabel: "Current coverage",
    futureCoverage: "Coverage may change between versions.",
    contactTitle: "Contact",
    github: "GitHub",
    email: "Email",
    copyright: "© 2026 SuelosAR",
    social: {
      youtube: "SuelosAR on YouTube",
      tiktok: "SuelosAR on TikTok",
      instagram: "SuelosAR on Instagram",
      facebook: "SuelosAR on Facebook",
    },
  },
  legal: {
    backHome: "Back to home",
    lastUpdated: "Last updated",
    updatedDate: "July 15, 2026",
    privacyUpdatedDate: "December 9, 2026",
    pages: {
      privacy: {
        title: "Privacy Policy",
        intro: "This policy explains how the SuelosAR website and application handle the information required to provide their functions.",
        sections: [
          { heading: "Website information", paragraphs: ["The website does not require an account or forms. Language and theme preferences are stored locally in the browser to preserve the selected configuration."] },
          { heading: "Vercel Web Analytics", paragraphs: ["The website uses Vercel Web Analytics, a Vercel analytics service, to measure visits and page views. This service is loaded from the site itself and is operated by Vercel, which processes data under its own policies. SuelosAR does not use Vercel Web Analytics to identify people or combine that data with other sources; results are used only to understand overall site usage."] },
          { heading: "Aggregate measurements", paragraphs: ["The website keeps two aggregate counters: clicks on buttons that open SuelosAR on Google Play, and the sum of GitHub-reported downloads for .exe installers attached to public application releases. The click counter does not store IP addresses, user agents, cookies, identifiers, or visitor-level data. A global anti-abuse limit temporarily uses an aggregate counter, without per-person keys.", "The Windows desktop application sends Google Analytics 4, through a SuelosAR endpoint hosted on Vercel, a persistent random installation identifier and first-open and daily-open events. The identifier is pseudonymous, is not derived from the computer, and is not reused from the sync UUID. It is used to count unique installations that opened the app; no name, email, location, user content, advertising identifier, or device fingerprint is sent. The endpoint does not store the identifier in Redis: it only adds to aggregate daily totals of active and new installations there.", "GitHub's reported figure may include downloads started from any source; it cannot confirm that a transfer completed or that the application was installed. These counters do not measure page views, locations, or device characteristics; website visits are measured separately with Vercel Web Analytics, described above. To protect the private dashboard, Auth.js uses GitHub OAuth and a secure, HttpOnly session cookie restricted to the administrator; this authentication is not used for the counters.", "Vercel, Upstash, GitHub, and Google, as hosting, storage, authentication, file, and analytics providers, may process or retain technical request metadata under their own policies and settings. The website metrics system persists only aggregate counters; it does not copy technical request metadata into Redis."] },
          { heading: "Location and device features", paragraphs: ["SuelosAR may request location access when GPS tools are used. Permission is managed by the operating system and can be disabled in the device settings.", "The application is designed to work locally and offline. Location features are used to display position and support cartographic work inside the application."] },
          { heading: "Third-party services", paragraphs: ["External links, distribution platforms and code repositories may apply their own privacy policies. SuelosAR does not control the practices of those services."] },
          { heading: "Contact", paragraphs: ["Privacy-related questions can be sent to the contact email published in the footer."] },
        ],
      },
      terms: {
        title: "Terms of Use",
        intro: "By using SuelosAR, you accept these terms and acknowledge the informational and technical scope of the application.",
        sections: [
          { heading: "Permitted use", paragraphs: ["SuelosAR may be used for professional, academic, educational and consultation purposes. Users are responsible for using the information in accordance with the laws and practices applicable to their activity."] },
          { heading: "Availability", paragraphs: ["The application and its installers are provided subject to availability. Features, requirements, coverage and content may change between releases to improve stability or update available information."] },
          { heading: "Professional decisions", paragraphs: ["SuelosAR is a consultation tool and does not replace surveys, specialized analysis, professional advice or field verification."] },
          { heading: "Intellectual property", paragraphs: ["The application, its visual identity and its code belong to their respective owners. Cartographic information, trademarks and third-party content retain the ownership and conditions established by their source organizations."] },
          { heading: "Changes to these terms", paragraphs: ["These terms may be updated when the application, its distribution channels or legal requirements change. The update date is shown at the top of this page."] },
        ],
      },
      dataSources: {
        title: "Soil Cartography Sources",
        intro: "SuelosAR organizes and presents soil cartography for Buenos Aires, Santa Fe, Córdoba and San Luis Provinces for easier consultation on Android and Windows devices.",
        sections: [
          { heading: "Cartographic source", paragraphs: ["Soil information for Buenos Aires Province is based on official cartography published by Argentina’s National Agricultural Technology Institute (INTA).", "Soil information for Santa Fe Province comes from the consolidated soil series document prepared by INTA EEA Rafaela.", "Soil information for Córdoba Province comes from the Córdoba soil surveys by INTA and the Government of Córdoba.", "Soil information for San Luis Province comes from INTA and the Government of San Luis Province; unit composition was taken from INTA soil surveys."] },
          { heading: "Ownership", paragraphs: ["Original data, documents, names and materials belong to their respective organizations and owners. Their inclusion in SuelosAR does not transfer ownership or imply sponsorship."] },
          { heading: "Current coverage", paragraphs: ["The current version covers Buenos Aires, Santa Fe, Córdoba and San Luis Provinces. Coverage may expand in future releases when suitable sources are available and their technical integration is complete."] },
          { heading: "Updates and verification", paragraphs: ["Date, scale and accuracy depend on each original source. For critical decisions, users should also consult the corresponding official publication and verify information in the field."] },
        ],
      },
      disclaimer: {
        title: "Disclaimer",
        intro: "SuelosAR is an independent project created to make soil cartography easier to access and consult.",
        sections: [
          { heading: "Institutional independence", paragraphs: ["SuelosAR is not affiliated with, managed by, sponsored by or officially endorsed by INTA. References to the organization identify the source of cartographic information and do not imply an institutional relationship."] },
          { heading: "Scope of information", paragraphs: ["Cartography and documents are provided for informational purposes. Scale, date, interpretation, accuracy or update differences may exist compared with current field conditions."] },
          { heading: "Limitation of liability", paragraphs: ["Productive, technical, academic or economic decisions should be supported by professional advice and appropriate verification. Use of the application and consulted information remains the user’s responsibility."] },
          { heading: "Trademarks and content", paragraphs: ["INTA and all other names mentioned belong to their respective owners. SuelosAR respects the authorship, attribution and ownership of the sources it uses."] },
        ],
      },
    },
  },
};

export const dictionaries: Record<Locale, Dictionary> = { "es-AR": es, en };

export function isLocale(value: string | null): value is Locale {
  return locales.includes(value as Locale);
}
