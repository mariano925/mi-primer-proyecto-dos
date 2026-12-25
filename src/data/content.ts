import type {
  GalleryItem,
  GenreGroup,
  GenreId,
  HeroSlide,
  InfoCard,
  LocalizedText,
  NavItem,
  StoryItem,
} from './types';

export const IMAGES = {
  plaza: '/images/plaza.jpg',
  carnaval: '/images/carnaval.jpg',
  costanera: '/images/costanera.jpg',
  asado: '/images/asado.jpg',
  gastronomia: '/images/gastronomia.jpg',
  cultura: '/images/cultura.jpg',
  chipa: '/images/chipa.jpg',
  milanesas: '/images/milanesas.jpg',
  empanadas: '/images/empanadas.jpg',
  galletas: '/images/galletas-horno.jpg',
} as const;

export const CARNAVAL_VIDEO_URL =
  'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2F100064731517466%2Fvideos%2F2046865925550354%2F';

export const CARNAVAL_EXTERNAL_URL =
  'https://www.facebook.com/100064731517466/videos/2046865925550354/';

export const SITE_NAV: NavItem[] = [
  { id: 'inicio', href: '/', label: { es: 'Inicio', en: 'Home' } },
  { id: 'naturaleza', href: '/naturaleza', label: { es: 'Naturaleza', en: 'Nature' } },
  { id: 'gastronomia', href: '/gastronomia', label: { es: 'Gastronomía', en: 'Gastronomy' } },
  { id: 'servicios', href: '/servicios', label: { es: 'Servicios', en: 'Services' } },
  { id: 'eventos', href: '/eventos', label: { es: 'Eventos', en: 'Events' } },
  { id: 'cultura', href: '/cultura', label: { es: 'Cultura', en: 'Culture' } },
  { id: 'grilla', href: '/grilla', label: { es: 'Grilla', en: 'Lineup' } },
];

export const HEADER_NAV_LINKS: NavItem[] = [
  { id: 'naturaleza', href: '/naturaleza', label: { es: 'Naturaleza', en: 'Nature' } },
  { id: 'gastronomia', href: '/gastronomia', label: { es: 'Gastronomía', en: 'Gastronomy' } },
  { id: 'servicios', href: '/servicios', label: { es: 'Servicios', en: 'Services' } },
  { id: 'eventos', href: '/eventos', label: { es: 'Eventos', en: 'Events' } },
  { id: 'cultura', href: '/cultura', label: { es: 'Cultura', en: 'Culture' } },
  { id: 'grilla', href: '/grilla', label: { es: 'Artistas', en: 'Lineup' } },
];

export const UI_COPY = {
  brandWordmark: 'GUALEGUAY',
  headerCta: { es: 'Contacto', en: 'Contact' },
  menuOpen: { es: 'Abrir menú', en: 'Open menu' },
  menuClose: { es: 'Cerrar menú', en: 'Close menu' },
  backToTop: { es: 'Volver arriba', en: 'Back to top' },
  langSwitchTo: { es: 'English', en: 'Español' },
  viewMore: { es: 'Ver más', en: 'Explore' },
  viewServices: { es: 'Ver servicios', en: 'View services' },
  close: { es: 'Cerrar', en: 'Close' },
  previous: { es: 'Anterior', en: 'Previous' },
  next: { es: 'Siguiente', en: 'Next' },
  heroBadge: { es: 'Turismo Gualeguay · Entre Ríos', en: 'Gualeguay Tourism · Entre Ríos' },
  footerRights: {
    es: '© 2025 Turismo en Gualeguay — Todos los derechos reservados',
    en: '© 2025 Tourism in Gualeguay — All rights reserved',
  },
  footerAddress: {
    es: 'Gualeguay, Entre Ríos, Argentina',
    en: 'Gualeguay, Entre Ríos, Argentina',
  },
  sidebarNavTitle: { es: 'Navegación rápida', en: 'Quick navigation' },
  sidebarDidYouKnowTitle: { es: '¿Sabías que...?', en: 'Did you know?' },
  sidebarDidYouKnowText: {
    es: 'Gualeguay es conocida como "La Perla del Entre Ríos" y sus carnavales son declarados de interés provincial.',
    en: 'Gualeguay is known as "The Pearl of Entre Ríos" and its carnivals are declared of provincial interest.',
  },
  sidebarWeatherTitle: { es: 'Clima', en: 'Weather' },
  sidebarWeatherText: {
    es: 'Temperatura media anual: 18 °C. La mejor época para visitar es primavera y otoño.',
    en: 'Average annual temperature: 18 °C. The best time to visit is spring and autumn.',
  },
  contact: {
    kicker: { es: 'Consultas y visitas', en: 'Inquiries & visits' },
    title: { es: 'Contacto', en: 'Contact' },
    subtitle: {
      es: 'Escribinos para planificar tu recorrido, consultar sobre servicios locales o acercar una propuesta artística.',
      en: 'Write to us to plan your visit, ask about local services, or share an artistic proposal.',
    },
    nameLabel: { es: 'Nombre', en: 'Name' },
    namePlaceholder: { es: 'Tu nombre', en: 'Your name' },
    emailLabel: { es: 'Correo electrónico', en: 'Email address' },
    emailPlaceholder: { es: 'nombre@ejemplo.com', en: 'name@example.com' },
    msgLabel: { es: 'Comentario', en: 'Message' },
    msgPlaceholderDefault: {
      es: 'Escribí tu consulta o comentario...',
      en: 'Write your inquiry or message...',
    },
    msgPlaceholderServices: {
      es: 'Consultá sobre cualquier servicio...',
      en: 'Ask about any tourist service...',
    },
    msgPlaceholderGrilla: {
      es: 'Contanos sobre tu propuesta artística o consulta...',
      en: 'Tell us about your artistic proposal or inquiry...',
    },
    submit: { es: 'Enviar', en: 'Send message' },
    successTitle: { es: 'Mensaje recibido', en: 'Message received' },
    successBody: {
      es: 'Gracias por escribir a Turismo en Gualeguay. Esta es una vista previa estática, por lo que tu consulta no fue enviada a un servidor.',
      en: 'Thank you for writing to Tourism in Gualeguay. This is a static frontend showcase, so your message was not sent to a server.',
    },
    sendAnother: { es: 'Enviar otro mensaje', en: 'Send another message' },
  },
  underConstruction: {
    title: {
      es: 'Espacio en construcción',
      en: 'Section under construction',
    },
    body: {
      es: 'Próximamente vamos a sumar más información y perfiles locales. Las referencias actuales se muestran de forma preliminar.',
      en: 'We will soon be adding more information and local profiles. Current listings are shown as preliminary references.',
    },
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'plaza',
    kicker: { es: 'Entre Ríos · Argentina', en: 'Entre Ríos · Argentina' },
    title: { es: 'Descubrí Gualeguay', en: 'Discover Gualeguay' },
    description: {
      es: 'Parque Intendente Quintana, un espacio verde emblemático junto al río para disfrutar la naturaleza en Gualeguay.',
      en: 'Parque Intendente Quintana, an iconic riverside green space to enjoy nature in Gualeguay.',
    },
    image: 'https://i.ytimg.com/vi/DdPB5wXNkr0/maxresdefault.jpg',
    alt: {
      es: 'Parque Intendente Quintana de Gualeguay',
      en: 'Parque Intendente Quintana in Gualeguay',
    },
    ctaLabel: { es: 'Explorar la guía', en: 'Explore the guide' },
    ctaHref: '#bienvenida',
    coordinates: '33°08′30″S 59°19′05″W',
    indexLabel: '01 / 03',
  },
  {
    id: 'carnaval',
    kicker: { es: 'Temporada de verano', en: 'Summer season' },
    title: { es: 'Eventos y festividades', en: 'Events & festivities' },
    description: {
      es: 'Los carnavales más vibrantes de Entre Ríos, con música, color y una energía que se siente en cada noche.',
      en: 'The most vibrant carnivals in Entre Ríos, filled with music, color, and an energy felt across every night.',
    },
    image: 'https://elonce-media.elonce.com/fotos-nuevo/2022/02/17/o_1645125433.jpg',
    alt: { es: 'Carnavales de Gualeguay', en: 'Gualeguay Carnivals' },
    ctaLabel: { es: 'Ver eventos', en: 'View events' },
    ctaHref: '/eventos',
    coordinates: '33°09′12″S 59°18′44″W',
    indexLabel: '02 / 03',
  },
  {
    id: 'costanera',
    kicker: { es: 'Ribera del río', en: 'River waterfront' },
    title: { es: 'Naturaleza entrerriana', en: 'Entre Ríos nature' },
    description: {
      es: 'La costanera del río Gualeguay, ideal para caminar despacio, mirar el paisaje y disfrutar la calma.',
      en: 'The Gualeguay River waterfront, ideal for slow walks, open horizons, and unhurried calm.',
    },
    image: 'https://image.shutterstock.com/image-photo/fishermen-outlines-against-evening-sky-260nw-64287232.jpg',
    alt: { es: 'Costanera de Gualeguay', en: 'Gualeguay Waterfront' },
    ctaLabel: { es: 'Ver naturaleza', en: 'View nature' },
    ctaHref: '/naturaleza',
    coordinates: '33°08′54″S 59°20′18″W',
    indexLabel: '03 / 03',
  },
];

export const HOME_CONTENT = {
  welcomeTitle: {
    es: 'Turismo Gualeguay te da la bienvenida.',
    en: 'Turismo Gualeguay welcomes you.',
  },
  welcomeBody: {
    es: 'Recorré la ciudad con calma y descubrí rincones, sabores y experiencias pensadas para que te sientas a gusto desde el primer momento.',
    en: 'Explore the city at an easy pace and uncover places, flavors, and experiences designed to make you feel at home from the very first moment.',
  },
  marquee: {
    es: 'Plaza San Martín · Río Gualeguay · Carnavales · Asado Entrerriano · Museo Quirós · Chamarrita & Chamamé · La Perla del Entre Ríos · ',
    en: 'Plaza San Martín · Gualeguay River · Carnivals · Entre Ríos Asado · Quirós Museum · Chamarrita & Chamamé · The Pearl of Entre Ríos · ',
  },
  chapters: [
    {
      index: '01',
      kicker: { es: 'Paisaje y río', en: 'Landscape & river' },
      title: { es: 'Naturaleza en Gualeguay', en: 'Nature in Gualeguay' },
      text: {
        es: 'Ríos, parques y reservas naturales que invitan al descanso, a las caminatas tranquilas y a una escapada sin apuro.',
        en: 'Rivers, parks, and nature reserves inviting rest, quiet walks, and an unhurried getaway.',
      },
      cta: { es: 'Ver más', en: 'Explore nature' },
      href: '/naturaleza',
      image: 'https://turismoentrerios.com/gualeguay/img/ini-region-turistica.jpg',
      caption: { es: 'Costanera y río Gualeguay', en: 'Gualeguay Waterfront & River' },
      alt: { es: 'Costanera del río Gualeguay', en: 'Gualeguay River waterfront' },
    },
    {
      index: '02',
      kicker: { es: 'Sabores de la mesa', en: 'Culinary heritage' },
      title: { es: 'Gastronomía local', en: 'Local gastronomy' },
      text: {
        es: 'Sabores típicos entrerrianos para disfrutar la mesa con el sabor de lo hecho en casa y la calidez de una comida compartida.',
        en: 'Traditional Entre Ríos flavors celebrating homemade cooking and the warmth of a shared table.',
      },
      cta: { es: 'Ver más', en: 'Explore gastronomy' },
      href: '/gastronomia',
      image: IMAGES.asado,
      caption: { es: 'Asado entrerriano', en: 'Entre Ríos asado' },
      alt: { es: 'Asado entrerriano a las brasas', en: 'Traditional Entre Ríos asado over embers' },
    },
    {
      index: '03',
      kicker: { es: 'Celebración popular', en: 'Popular celebrations' },
      title: { es: 'Eventos y festividades', en: 'Events & festivities' },
      text: {
        es: 'Carnavales, ferias y celebraciones que llenan de alegría cada encuentro y le dan ritmo a la vida de la ciudad.',
        en: 'Carnivals, craft fairs, and celebrations filling every gathering with joy and rhythm.',
      },
      cta: { es: 'Ver más', en: 'Explore events' },
      href: '/eventos',
      image: IMAGES.carnaval,
      caption: { es: 'Carnavales de Gualeguay', en: 'Gualeguay Carnivals' },
      alt: { es: 'Carnavales de Gualeguay', en: 'Gualeguay Carnivals' },
    },
  ],
  galleryTitle: { es: 'Galería', en: 'Gallery' },
  gallery: [
    {
      id: 'home-plaza',
      src: 'https://www.daleconcepcion.com.ar/wp-content/uploads/2021/03/asilo-menores.jpg',
      alt: { es: 'Plaza San Martín', en: 'Plaza San Martín' },
      caption: { es: 'Plaza San Martín', en: 'Plaza San Martín' },
      meta: { es: 'Centro histórico', en: 'Historic center' },
      fig: 'FIG. 01',
    },
    {
      id: 'home-carnaval',
      src: IMAGES.carnaval,
      alt: { es: 'Carnavales', en: 'Carnivals' },
      caption: { es: 'Carnavales', en: 'Carnivals' },
      meta: { es: 'Interés provincial', en: 'Provincial interest' },
      fig: 'FIG. 02',
    },
    {
      id: 'home-costanera',
      src: 'https://www.argentinaviajera.com.ar/2023/img/entrerios/gualeguay/parque.jpg',
      alt: { es: 'Costanera', en: 'Waterfront' },
      caption: { es: 'Costanera', en: 'Waterfront' },
      meta: { es: 'Río Gualeguay', en: 'Gualeguay River' },
      fig: 'FIG. 03',
    },
  ] as GalleryItem[],
  servicesTitle: { es: 'Servicios turísticos', en: 'Tourist services' },
  servicesText: {
    es: 'Alojamiento, transporte, guías y todo lo que necesitás para moverte cómodo y sentirte acompañado durante tu visita.',
    en: 'Accommodation, transport, local guides, and everything you need to travel comfortably and feel supported throughout your stay.',
  },
  curiousTitle: { es: 'Datos curiosos', en: 'Curiosities' },
  curiousCards: [
    {
      index: '01',
      title: { es: 'Una ciudad con nombre de río', en: 'A city named after its river' },
      text: {
        es: 'Gualeguay toma su nombre del río que la acompaña y que forma parte de su identidad paisajística y cultural.',
        en: 'Gualeguay takes its name from the river flowing alongside it, shaping both its landscape and cultural identity.',
      },
    },
    {
      index: '02',
      title: { es: 'Carnaval con tradición', en: 'Carnival rooted in tradition' },
      text: {
        es: 'Los carnavales locales forman parte de la memoria colectiva y son uno de los grandes orgullos de la ciudad.',
        en: 'Local carnivals live in collective memory and stand among the city’s proudest traditions.',
      },
    },
    {
      index: '03',
      title: { es: 'Ritmo tranquilo', en: 'An unhurried rhythm' },
      text: {
        es: 'La mejor manera de disfrutar Gualeguay es sin apuro, dejando espacio para caminar, mirar y descubrir detalles.',
        en: 'The best way to experience Gualeguay is slowly, leaving room to walk, observe, and notice the small details.',
      },
    },
  ] as InfoCard[],
};

export const NATURALEZA_CONTENT = {
  heroTitle: { es: 'Naturaleza en Gualeguay', en: 'Nature in Gualeguay' },
  heroDesc: {
    es: 'Ríos, parques y paisajes serenos para disfrutar la ciudad a tu ritmo, con tiempo para respirar y mirar alrededor.',
    en: 'Rivers, parks, and serene landscapes to experience the city at your own pace, with time to breathe and look around.',
  },
  costaneraTitle: { es: 'La Costanera', en: 'The Waterfront' },
  costaneraP1: {
    es: 'La costanera de Gualeguay es uno de los espacios más concurridos de la ciudad, donde familias y amigos se reúnen para disfrutar de atardeceres únicos junto al río y una vista abierta que invita a quedarse un rato más.',
    en: 'The Gualeguay waterfront is one of the city’s favorite gathering places, where families and friends meet to watch unforgettable sunsets beside the river.',
  },
  costaneraP2: {
    es: 'Durante los fines de semana, es común ver ferias artesanales y espectáculos al aire libre que le dan un encanto especial a este lugar, con un clima muy cercano y relajado.',
    en: 'On weekends, artisan fairs and open-air performances bring special charm to the promenade in a relaxed, welcoming atmosphere.',
  },
  rioTitle: { es: 'Río Gualeguay', en: 'Gualeguay River' },
  rioText: {
    es: 'El río Gualeguay es ideal para caminatas, pesca y paseos en bote, mientras que los espacios verdes cercanos ofrecen actividades al aire libre y contacto directo con la biodiversidad entrerriana.',
    en: 'The Gualeguay River is ideal for walking, sport fishing, and boat trips, while nearby green spaces invite direct contact with Entre Ríos biodiversity.',
  },
  rioCaption: {
    es: 'Río Gualeguay — naturaleza entrerriana',
    en: 'Gualeguay River — Entre Ríos nature',
  },
  galleryTitle: { es: 'Galería', en: 'Gallery' },
  gallery: [
    {
      id: 'nat-costanera',
      src: 'https://www.turismoentrerios.com/gualeguay/img/plaza-constitucion.jpg',
      alt: { es: 'Plaza Constitución de Gualeguay', en: 'Plaza Constitución in Gualeguay' },
      caption: { es: 'Plaza Constitución', en: 'Plaza Constitución' },
      meta: { es: 'Espacio histórico y monumento central', en: 'Historic square and central monument' },
      fig: 'FIG. 01',
    },
    {
      id: 'nat-plaza',
      src: 'https://www.turismoentrerios.com/gualeguay/img/galeria/city-tour.jpg',
      alt: { es: 'Plaza de Gualeguay', en: 'Gualeguay square' },
      caption: { es: 'Plaza San Martín', en: 'Plaza San Martín' },
      meta: { es: 'Espacio verde central', en: 'Central green square' },
      fig: 'FIG. 02',
    },
    {
      id: 'nat-vista',
      src: 'https://3.bp.blogspot.com/-ROZwVovN2lA/W4MvIWCKeoI/AAAAAAAAKOw/vbHtq8WghW8EFwwhYGxzl-TArbgcGTC1gCLcBGAs/s1600/20180826_154958.jpg',
      alt: { es: 'Paseo Rocamora en Gualeguay', en: 'Paseo Rocamora in Gualeguay' },
      caption: { es: 'Paseo Rocamora', en: 'Paseo Rocamora' },
      meta: { es: 'Arquitectura y arboleda', en: 'Architecture & tree-lined streets' },
      fig: 'FIG. 03',
    },
  ] as GalleryItem[],
  enjoyTitle: { es: 'Para disfrutar la visita', en: 'Make the most of your visit' },
  enjoyCards: [
    {
      index: '01',
      title: { es: 'Costanera al atardecer', en: 'Waterfront at dusk' },
      text: {
        es: 'La costanera es uno de los lugares más lindos para cerrar el día con una caminata tranquila y una vista abierta al río.',
        en: 'The waterfront is one of the finest places to end the day with a calm walk and wide-open river views.',
      },
    },
    {
      index: '02',
      title: { es: 'Río y actividades al aire libre', en: 'River & outdoor activities' },
      text: {
        es: 'El río Gualeguay invita a caminar, pescar o simplemente detenerse a mirar el paisaje con calma.',
        en: 'The Gualeguay River invites you to walk, fish, or simply pause and watch the landscape drift by.',
      },
    },
    {
      index: '03',
      title: { es: 'Un ritmo sereno', en: 'A serene pace' },
      text: {
        es: 'La naturaleza local se disfruta mejor sin apuro, con tiempo para escuchar, observar y descansar.',
        en: 'Local nature is best experienced unhurriedly, with time to listen, observe, and unwind.',
      },
    },
  ] as InfoCard[],
  curiousTitle: { es: 'Datos curiosos', en: 'Curiosities' },
  curiousCards: [
    {
      index: '01',
      title: { es: 'Atardeceres muy buscados', en: 'Sought-after sunsets' },
      text: {
        es: 'La costanera suele ser uno de los lugares preferidos para mirar cómo cae el sol sobre el río y cerrar el día con calma.',
        en: 'The waterfront is a favorite vantage point to watch the sun dip over the river at the close of the day.',
      },
    },
    {
      index: '02',
      title: { es: 'Paisaje entrerriano', en: 'Entre Ríos landscape' },
      text: {
        es: 'La zona combina agua, vegetación y llanura, una mezcla que le da a Gualeguay una identidad natural muy propia.',
        en: 'Water, foliage, and open plains blend here to give Gualeguay its unmistakable natural identity.',
      },
    },
    {
      index: '03',
      title: { es: 'Espacio para bajar el ritmo', en: 'Space to slow down' },
      text: {
        es: 'Muchos visitantes eligen esta parte de la ciudad para caminar sin apuro y reconectar con un entorno más tranquilo.',
        en: 'Many visitors choose this part of town to walk peacefully and reconnect with quieter surroundings.',
      },
    },
  ] as InfoCard[],
};

export const GASTRONOMIA_CONTENT = {
  heroTitle: { es: 'Gastronomía de Gualeguay', en: 'Gastronomy of Gualeguay' },
  heroDesc: {
    es: 'Sabores entrerrianos para compartir una mesa cálida, simple y muy nuestra, con recetas que invitan a quedarse conversando.',
    en: 'Entre Ríos flavors for a warm, honest, shared table — recipes that invite you to linger in conversation.',
  },
  mainTitle: { es: 'Gastronomía en Gualeguay', en: 'Gastronomy in Gualeguay' },
  mainText: {
    es: 'La ciudad de Gualeguay ofrece una rica tradición culinaria que combina recetas criollas con influencias modernas y costumbres que se transmiten en familia. Entre sus platos típicos se destacan el asado entrerriano, las empanadas caseras y los pescados de río.',
    en: 'Gualeguay boasts a rich culinary tradition uniting criollo recipes, contemporary touches, and customs passed down across generations: Entre Ríos asado, homemade empanadas, and grilled river fish.',
  },
  mainFig: {
    es: 'Galletas entrerrianas, tradición de la panificación local.',
    en: 'Galleta entrerriana, a hallmark of local artisanal baking.',
  },
  listTitle: { es: 'Platos típicos', en: 'Signature dishes' },
  dishes: [
    { es: 'Galleta entrerriana', en: 'Galleta entrerriana bread' },
    { es: 'Empanadas de carne cortada a cuchillo', en: 'Hand-cut beef empanadas' },
    { es: 'Pacú y dorado a la parrilla', en: 'Grilled pacú & dorado river fish' },
    { es: 'Chipa entrerriano', en: 'Entre Ríos chipa cheese bread' },
    { es: 'Milanesas', en: 'Traditional milanesas' },
  ] as LocalizedText[],
  galleryTitle: { es: 'Galería', en: 'Gallery' },
  gallery: [
    {
      id: 'gast-asado',
      src: IMAGES.asado,
      alt: { es: 'Asado entrerriano', en: 'Entre Ríos asado' },
      caption: { es: 'Asado entrerriano', en: 'Entre Ríos asado' },
      meta: { es: 'Fuego lento a las brasas', en: 'Slow-roasted over wood embers' },
      fig: 'FIG. 01',
    },
    {
      id: 'gast-empanadas',
      src: IMAGES.empanadas,
      alt: { es: 'Empanadas caseras al horno y fritas', en: 'Baked and fried homemade empanadas' },
      caption: { es: 'Empanadas caseras', en: 'Homemade empanadas' },
      meta: { es: 'Al horno y fritas', en: 'Baked & fried' },
      fig: 'FIG. 02',
    },
    {
      id: 'gast-dorado',
      src: IMAGES.gastronomia,
      alt: { es: 'Pescado de río a la parrilla', en: 'Grilled river fish' },
      caption: { es: 'Pescado de río a la parrilla', en: 'Grilled river fish' },
      meta: { es: 'Dorado y pacú', en: 'Dorado & pacú' },
      fig: 'FIG. 03',
    },
    {
      id: 'gast-chipa',
      src: IMAGES.chipa,
      alt: { es: 'Chipa entrerriano', en: 'Entre Ríos chipa' },
      caption: { es: 'Chipa entrerriano', en: 'Entre Ríos chipa' },
      meta: { es: 'Panificación tradicional', en: 'Traditional baking' },
      fig: 'FIG. 04',
    },
    {
      id: 'gast-milanesas',
      src: IMAGES.milanesas,
      alt: { es: 'Milanesas', en: 'Milanesas' },
      caption: { es: 'Milanesas', en: 'Milanesas' },
      meta: { es: 'Clásico de mesa familiar', en: 'Family table classic' },
      fig: 'FIG. 05',
    },
  ] as GalleryItem[],
  appetiteTitle: { es: 'Para abrir el apetito', en: 'To whet your appetite' },
  appetiteCards: [
    {
      index: '01',
      title: { es: 'Sabores del río', en: 'Flavors of the river' },
      text: {
        es: 'El pescado de río forma parte de la cocina local y le da a la mesa un sello bien entrerriano, fresco y cercano.',
        en: 'River fish anchors the local kitchen, lending every table an unmistakable fresh Entre Ríos signature.',
      },
    },
    {
      index: '02',
      title: { es: 'Cocina casera', en: 'Homemade kitchen' },
      text: {
        es: 'Empanadas, galletas y platos sencillos siguen presentes en reuniones familiares y encuentros de todos los días.',
        en: 'Empanadas, galleta bread, and honest dishes remain at the center of daily meals and family gatherings.',
      },
    },
    {
      index: '03',
      title: { es: 'Mesa compartida', en: 'Shared table' },
      text: {
        es: 'La gastronomía de Gualeguay invita a sentarse, conversar y disfrutar sin prisa, como en una comida entre amigos.',
        en: 'Gualeguay’s cuisine invites you to sit down, talk, and savor every moment as if dining among old friends.',
      },
    },
  ] as InfoCard[],
  curiousTitle: { es: 'Datos curiosos', en: 'Curiosities' },
  curiousCards: [
    {
      index: '01',
      title: { es: 'Sabores del río', en: 'River heritage' },
      text: {
        es: 'El pescado de río forma parte de la cocina local y le da a la mesa un sello bien entrerriano, fresco y cercano.',
        en: 'Fresh river catches connect local dining directly to the waterways surrounding Gualeguay.',
      },
    },
    {
      index: '02',
      title: { es: 'Recetas de familia', en: 'Family recipes' },
      text: {
        es: 'Empanadas, galletas y platos sencillos siguen presentes en reuniones familiares y encuentros de todos los días.',
        en: 'Empanadas, rustic bread, and home cooking preserve stories shared from kitchen to kitchen.',
      },
    },
    {
      index: '03',
      title: { es: 'Mesa compartida', en: 'Unhurried hospitality' },
      text: {
        es: 'La gastronomía de Gualeguay invita a sentarse, conversar y disfrutar sin prisa, como en una comida entre amigos.',
        en: 'Meals here are designed to stretch into the afternoon with conversation and easy hospitality.',
      },
    },
  ] as InfoCard[],
};

export const CULTURA_CONTENT = {
  heroTitle: { es: 'Cultura de Gualeguay', en: 'Culture of Gualeguay' },
  heroDesc: {
    es: 'Tradiciones, historia y expresiones artísticas para acercarte con calma a la identidad entrerriana.',
    en: 'Traditions, history, and artistic expressions bringing you closer to Entre Ríos identity.',
  },
  identidadTitle: { es: 'Identidad cultural', en: 'Cultural identity' },
  identidadP1: {
    es: 'En Gualeguay, el mate es mucho más que una infusión: es el corazón de nuestra identidad y el símbolo del encuentro cotidiano. Presente en la costanera, en cada charla de vereda y en las sobremesas familiares, resume la hospitalidad entrerriana transmitida de generación en generación.',
    en: 'In Gualeguay, mate is far more than an infusion: it is the heart of our identity and a symbol of everyday gathering. Present along the waterfront, on neighborhood sidewalks, and at family tables, it embodies Entre Ríos hospitality passed down across generations.',
  },
  identidadP2: {
    es: 'Compartir un mate acompaña nuestras fiestas populares, la música local y el saber hacer artesanal en cuero, madera y tejidos, dando forma a una costumbre cercana y bien nuestra.',
    en: 'Sharing mate accompanies our popular festivals, local music, and artisanal craft in leather, wood, and textiles, shaping an intimate tradition deeply our own.',
  },
  identidadFig: {
    es: 'El ritual del mate, símbolo del encuentro y la hospitalidad entrerriana.',
    en: 'The ritual of mate, symbol of gathering and Entre Ríos hospitality.',
  },
  manifestTitle: { es: 'Manifestaciones culturales destacadas', en: 'Featured cultural highlights' },
  manifestCards: [
    {
      index: '01',
      kicker: { es: 'Patrimonio', en: 'Heritage' },
      title: { es: 'Arquitectura y patrimonio', en: 'Architecture & heritage' },
      text: {
        es: 'La sede del Rotary Club y otras edificaciones históricas conservan la identidad arquitectónica de Gualeguay, destacándose por sus construcciones de fines del siglo XIX y principios del siglo XX con detalles italianizantes.',
        en: 'The Rotary Club headquarters and other historic buildings preserve Gualeguay’s architectural identity, standing out for their late 19th- and early 20th-century structures with Italianate details.',
      },
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOV2GMsHsKIN-e-SGi5R6PdZ4VziY86aPyqh31fTIVUlECwH9qBr0q54ns&s=10',
      imageAlt: {
        es: 'Arquitectura de Gualeguay de fines del siglo XIX y principios del siglo XX, con detalles italianizantes.',
        en: 'Late 19th- and early 20th-century Gualeguay architecture with Italianate details.',
      },
    },
    {
      index: '02',
      kicker: { es: 'Oficios', en: 'Craft' },
      title: { es: 'Artesanías locales', en: 'Local crafts' },
      text: {
        es: 'El trabajo en cuero, madera y tejidos es parte de la identidad artesanal de Gualeguay, con piezas únicas que reflejan el saber hacer de sus artesanos.',
        en: 'Leather, wood, and textile crafts showcase one-of-a-kind pieces shaped by dedicated local artisans.',
      },
    },
    {
      index: '03',
      kicker: { es: 'Folclore', en: 'Folklore' },
      title: { es: 'Música entrerriana', en: 'Entre Ríos music' },
      text: {
        es: 'La chamarrita, el chamamé y la milonga suenan en peñas y festivales que mantienen viva la música popular de la región y acompañan las reuniones más sentidas.',
        en: 'Chamarrita, chamamé, and milonga echo through peñas and festivals, keeping regional folk music alive.',
      },
    },
  ] as InfoCard[],
  connectTitle: { es: 'Para conectar con la identidad local', en: 'Connect with local identity' },
  connectCards: [
    {
      index: '01',
      title: { es: 'Patrimonio vivo', en: 'Living heritage' },
      text: {
        es: 'Museos y espacios culturales conservan la memoria artística e histórica de Gualeguay con una mirada cercana y muy humana.',
        en: 'Museums and galleries preserve Gualeguay’s history with an intimate, human perspective.',
      },
    },
    {
      index: '02',
      title: { es: 'Música y peñas', en: 'Music & peñas' },
      text: {
        es: 'La chamarrita, el chamamé y la milonga siguen presentes en encuentros que reúnen a vecinos y visitantes alrededor de la música popular.',
        en: 'Traditional rhythms bring locals and visitors together in warm community gatherings.',
      },
    },
    {
      index: '03',
      title: { es: 'Artesanías con identidad', en: 'Identity through craft' },
      text: {
        es: 'El trabajo en cuero, madera y tejidos refleja un oficio que se transmite con orgullo de generación en generación y sigue muy presente en la vida local.',
        en: 'Traditional craft passes proudly from one generation to the next inside everyday local life.',
      },
    },
  ] as InfoCard[],
  curiousTitle: { es: 'Datos curiosos', en: 'Curiosities' },
  curiousCards: [
    {
      index: '01',
      title: { es: 'Tradiciones que siguen vivas', en: 'Living traditions' },
      text: {
        es: 'Muchas costumbres culturales de Gualeguay se mantienen activas porque forman parte del día a día de la comunidad.',
        en: 'Cultural customs stay vibrant here because they remain part of daily community life.',
      },
    },
    {
      index: '02',
      title: { es: 'Arte cercano', en: 'Approachable art' },
      text: {
        es: 'Los espacios culturales de la ciudad suelen acercar el arte de un modo simple, sin perder valor ni historia.',
        en: 'Local cultural spaces present art with warmth and clarity without losing depth or history.',
      },
    },
    {
      index: '03',
      title: { es: 'Música con raíz', en: 'Rooted music' },
      text: {
        es: 'La música entrerriana acompaña peñas y celebraciones, y ayuda a contar quiénes somos sin necesidad de muchas palabras.',
        en: 'Entre Ríos music fills peñas and celebrations, telling the story of who we are without many words.',
      },
    },
  ] as InfoCard[],
};

export const EVENTOS_CONTENT = {
  heroTitle: { es: 'Eventos y festividades en Gualeguay', en: 'Events & festivities in Gualeguay' },
  heroDesc: {
    es: 'Carnavales, ferias y celebraciones para vivir la ciudad con alegría y cercanía, siempre con un clima muy participativo.',
    en: 'Carnivals, craft fairs, and celebrations bringing the city together with joy and open participation.',
  },
  fiestasTitle: { es: 'Fiestas y celebraciones', en: 'Festivals & celebrations' },
  fiestasText: {
    es: 'Gualeguay se destaca por sus carnavales, ferias artesanales y celebraciones religiosas que atraen visitantes de toda la región. Cada evento es una oportunidad para compartir la alegría, la identidad entrerriana y el espíritu amable de la ciudad.',
    en: 'Gualeguay shines for its carnivals, artisan fairs, and religious celebrations drawing visitors from across the region. Each event offers a chance to share Entre Ríos identity and warm hospitality.',
  },
  fiestasFig: {
    es: 'Los carnavales de Gualeguay, una de las fiestas más reconocidas de Entre Ríos.',
    en: 'Gualeguay carnivals, one of the most celebrated festivals in Entre Ríos.',
  },
  destacadosTitle: { es: 'Eventos destacados', en: 'Featured events' },
  destacadosCards: [
    {
      index: '01',
      kicker: { es: 'Enero / Febrero', en: 'January / February' },
      title: { es: 'Carnavales de Gualeguay', en: 'Gualeguay Carnivals' },
      text: {
        es: 'Con carrozas, comparsas y música, los carnavales son el evento más esperado del año y una experiencia que llena la ciudad de color.',
        en: 'With floats, comparsas, and live percussion, the carnivals are the most anticipated event of the year.',
      },
      image: IMAGES.carnaval,
      imageAlt: { es: 'Desfile de carnaval en Gualeguay', en: 'Carnival parade in Gualeguay' },
      videoUrl: CARNAVAL_EXTERNAL_URL,
      videoLabel: { es: 'Ver video del carnaval', en: 'Watch carnival video' },
    },
    {
      index: '02',
      kicker: { es: 'Fines de semana', en: 'Weekends' },
      title: { es: 'Ferias artesanales', en: 'Artisan fairs' },
      text: {
        es: 'Espacios donde artesanos locales exhiben y venden sus creaciones en cuero, madera y tejidos, con ese trato cercano que hace la diferencia.',
        en: 'Gatherings where local makers present leather, wood, and woven pieces with personal warmth.',
      },
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrA2Jtb_hykonjFUAZFIfnWMFnm_CUN74USqwZ8OAh0w&s',
      imageAlt: { es: 'Feria de las artesanías en Gualeguay', en: 'Artisan fair in Gualeguay' },
    },
    {
      index: '03',
      kicker: { es: 'Comunidad', en: 'Community' },
      title: { es: 'Fiestas patronales', en: 'Patron saint festivities' },
      text: {
        es: 'Celebraciones religiosas que reúnen a la comunidad en torno a la fe, las tradiciones y el encuentro entre vecinos.',
        en: 'Religious celebrations uniting neighbors around faith, heritage, and shared tradition.',
      },
      image: 'https://static.wixstatic.com/media/220fa6_b1a4571ffdba4422923cc114f5e85f8f~mv2.jpeg/v1/fill/w_1000,h_666,al_c,q_85,usm_0.66_1.00_0.01/220fa6_b1a4571ffdba4422923cc114f5e85f8f~mv2.jpeg',
      imageAlt: { es: 'Fiesta patronal de San Antonio en Gualeguay', en: 'San Antonio patron saint festivity in Gualeguay' },
    },
    {
      index: '04',
      kicker: { es: 'Deporte y río', en: 'Sport & river' },
      title: { es: 'Fiesta del Patí Gualeyo', en: 'Fiesta del Patí Gualeyo' },
      text: {
        es: 'Una tradicional celebración de la pesca en el río Gualeguay que reúne a pescadores y familias en torno al patí, con competencia embarcada, gastronomía ribereña y encuentros al aire libre.',
        en: 'A traditional fishing celebration on the Gualeguay River bringing anglers and families together around the patí, with boat competitions, riverside food, and outdoor gatherings.',
      },
      image: 'https://tse3.mm.bing.net/th/id/OIP.m2OKZ0eq5O05AEP9k3GrZAHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
      imageAlt: { es: 'Fiesta del Patí Gualeyo', en: 'Fiesta del Patí Gualeyo' },
    },
  ] as InfoCard[],
  cercaTitle: { es: 'Para vivirlo de cerca', en: 'Experience it up close' },
  cercaCards: [
    {
      index: '01',
      title: { es: 'Carnavales de Gualeguay', en: 'Gualeguay Carnivals' },
      text: {
        es: 'Una de las celebraciones más reconocidas de Entre Ríos, con color, música y mucho movimiento en cada noche de desfile.',
        en: 'One of Entre Ríos’ signature festivals, alive with color, rhythm, and movement every parade night.',
      },
    },
    {
      index: '02',
      title: { es: 'Ferias artesanales', en: 'Artisan fairs' },
      text: {
        es: 'Un espacio para encontrar piezas locales, conversar con artesanos y llevarse un recuerdo con identidad y valor humano.',
        en: 'Meet local craftspeople and bring home pieces carrying authentic identity and human craft.',
      },
    },
    {
      index: '03',
      title: { es: 'Fiestas y encuentros', en: 'Gatherings & traditions' },
      text: {
        es: 'Las celebraciones patronales y comunitarias mantienen vivo el espíritu de encuentro de la ciudad y fortalecen el sentido de comunidad.',
        en: 'Community and patron celebrations keep the spirit of togetherness alive throughout the year.',
      },
    },
  ] as InfoCard[],
  curiousTitle: { es: 'Datos curiosos', en: 'Curiosities' },
  curiousCards: [
    {
      index: '01',
      title: { es: 'Fiestas con historia', en: 'Storied festivities' },
      text: {
        es: 'Los carnavales y celebraciones locales forman parte de una tradición que se fue consolidando con el tiempo y sigue creciendo cada año.',
        en: 'Local festivals belong to a tradition refined over decades and growing stronger every season.',
      },
    },
    {
      index: '02',
      title: { es: 'Encuentro de la comunidad', en: 'Community meeting point' },
      text: {
        es: 'Muchas actividades se organizan pensando en que vecinos y visitantes compartan el mismo espacio de manera natural y cercana.',
        en: 'Many events are thoughtfully arranged so locals and travelers naturally share the same space.',
      },
    },
    {
      index: '03',
      title: { es: 'La ciudad se mueve', en: 'A city in motion' },
      text: {
        es: 'En temporada alta, las calles, ferias y escenarios se llenan de vida y ayudan a que Gualeguay tenga un ritmo especial.',
        en: 'During peak season, streets, fairs, and stages burst with energy and give Gualeguay its unmistakable pulse.',
      },
    },
  ] as InfoCard[],
};

export const SERVICIOS_CONTENT = {
  heroTitle: { es: 'Servicios en Gualeguay', en: 'Services in Gualeguay' },
  heroDesc: {
    es: 'Todo lo que necesitás para sentirte acompañado durante tu estadía, con opciones pensadas para viajar cómodo y tranquilo.',
    en: 'Everything you need to feel supported throughout your stay, tailored for comfortable and relaxed travel.',
  },
  sections: [
    {
      index: '01',
      title: { es: 'Alojamiento', en: 'Accommodation' },
      cards: [
        {
          index: '01',
          kicker: { es: 'Centro', en: 'Downtown' },
          title: { es: 'Hoteles y apart-hoteles', en: 'Hotels & apart-hotels' },
          text: {
            es: 'Gualeguay cuenta con opciones de alojamiento céntrico con todas las comodidades, ideales para estadías cortas o largas y para descansar con buena ubicación.',
            en: 'Central lodging options with full amenities, ideal for short or extended stays in a prime location.',
          },
        },
        {
          index: '02',
          kicker: { es: 'Ribera', en: 'Riverside' },
          title: { es: 'Campings y cabañas', en: 'Campgrounds & cabins' },
          text: {
            es: 'Para quienes prefieren el contacto con la naturaleza, hay campings equipados y cabañas cerca del río con servicios básicos incluidos y un entorno más silencioso.',
            en: 'Equipped campgrounds and riverside cabins with essential services set in peaceful natural surroundings.',
          },
        },
        {
          index: '03',
          kicker: { es: 'Hospitalidad', en: 'Hospitality' },
          title: { es: 'Hospedajes familiares', en: 'Family guesthouses' },
          text: {
            es: 'Una opción más íntima y económica, con atención personalizada y ambiente hogareño en el corazón de la ciudad, para sentirse como en casa.',
            en: 'An intimate, approachable option with personal attention and a welcoming atmosphere right in town.',
          },
        },
      ] as InfoCard[],
    },
    {
      index: '02',
      title: { es: 'Transporte', en: 'Transport' },
      cards: [
        {
          index: '01',
          kicker: { es: 'Larga distancia', en: 'Regional' },
          title: { es: 'Combis y micros', en: 'Shuttles & buses' },
          text: {
            es: 'Servicios de larga distancia que conectan Gualeguay con Paraná, Buenos Aires y principales ciudades de Entre Ríos, facilitando la llegada y salida de visitantes.',
            en: 'Intercity routes linking Gualeguay with Paraná, Buenos Aires, and major cities across Entre Ríos.',
          },
        },
        {
          index: '02',
          kicker: { es: '24 horas', en: '24 hours' },
          title: { es: 'Remises', en: 'Private car service' },
          text: {
            es: 'Servicio de remises disponible las 24 horas para traslados dentro de la ciudad y hacia localidades cercanas, con una alternativa práctica y segura.',
            en: 'Round-the-clock private car transfers inside the city and to neighboring towns.',
          },
        },
        {
          index: '03',
          kicker: { es: 'Independiente', en: 'Self-guided' },
          title: { es: 'Bicicletas y motos', en: 'Bicycles & scooters' },
          text: {
            es: 'Alquiler de bicicletas y motos para recorrer la ciudad y sus alrededores de manera independiente, económica y con libertad de horarios.',
            en: 'Bike and scooter rentals to explore the city and surrounding trails freely at your own pace.',
          },
        },
      ] as InfoCard[],
    },
    {
      index: '03',
      title: { es: 'Servicios profesionales y técnicos', en: 'Professional & technical services' },
      cards: [
        {
          index: '01',
          kicker: { es: 'Recorridos', en: 'Guided tours' },
          title: { es: 'Guías turísticos', en: 'Local tour guides' },
          text: {
            es: 'Guías locales certificados que organizan recorridos históricos, naturales y culturales adaptados a cada visitante, con un trato cercano y atento.',
            en: 'Certified local guides crafting tailored historical, natural, and cultural itineraries.',
          },
        },
        {
          index: '02',
          kicker: { es: 'Registro', en: 'Media' },
          title: { es: 'Fotografía y video', en: 'Photography & video' },
          text: {
            es: 'Profesionales de fotografía y video disponibles para registrar tu visita, eventos o actividades en la ciudad y conservar buenos recuerdos.',
            en: 'Local photo and video professionals available to capture visits, events, and activities.',
          },
        },
        {
          index: '03',
          kicker: { es: 'Asistencia', en: 'Support' },
          title: { es: 'Servicios técnicos', en: 'Technical services' },
          text: {
            es: 'Mecánicas, estaciones de servicio y talleres técnicos disponibles para asistencia vehicular durante tu estadía, por si necesitás resolver algo sobre la marcha.',
            en: 'Auto repair shops, service stations, and technical workshops ready to assist on the road.',
          },
        },
      ] as InfoCard[],
    },
  ],
  orgTitle: { es: 'Para organizar tu visita', en: 'Plan your stay' },
  orgCards: [
    {
      index: '01',
      title: { es: 'Dónde dormir', en: 'Where to stay' },
      text: {
        es: 'Hay opciones para descansar en el centro o acercarte a propuestas más tranquilas junto a la naturaleza, según el tipo de viaje que quieras hacer.',
        en: 'Choose downtown convenience or serene riverside stays depending on the trip you envision.',
      },
    },
    {
      index: '02',
      title: { es: 'Cómo moverte', en: 'Getting around' },
      text: {
        es: 'Remises, combis y bicicletas te ayudan a recorrer la ciudad con comodidad y a tu propio ritmo, sin complicarte con los traslados.',
        en: 'Shuttles, car services, and bicycles keep movement around town simple and stress-free.',
      },
    },
    {
      index: '03',
      title: { es: 'Acompañamiento local', en: 'Local support' },
      text: {
        es: 'Guías y servicios técnicos están disponibles para que disfrutes la visita con tranquilidad y tengas una experiencia más completa.',
        en: 'Guides and everyday services are close at hand so you can explore with complete peace of mind.',
      },
    },
  ] as InfoCard[],
  curiousTitle: { es: 'Datos curiosos', en: 'Curiosities' },
  curiousCards: [
    {
      index: '01',
      title: { es: 'Servicios pensados para acompañar', en: 'Built to welcome' },
      text: {
        es: 'La oferta local combina comodidad, cercanía y practicidad para que moverte por Gualeguay sea simple y agradable.',
        en: 'Local offerings blend comfort, proximity, and simplicity to make your visit effortless.',
      },
    },
    {
      index: '02',
      title: { es: 'Opciones para cada estilo', en: 'For every travel style' },
      text: {
        es: 'Hay alternativas para quienes buscan descansar en calma, explorar la ciudad o viajar con más independencia.',
        en: 'Options suit calm retreats, city exploration, and independent travelers alike.',
      },
    },
    {
      index: '03',
      title: { es: 'A mano, si hace falta', en: 'Close when needed' },
      text: {
        es: 'Muchos servicios están pensados para resolver lo cotidiano sin alejarte demasiado de lo que querés visitar.',
        en: 'Everyday services sit within easy reach of the main landmarks and waterfront.',
      },
    },
  ] as InfoCard[],
};

export const GRILLA_CONTENT = {
  heroTitle: { es: 'Cartelera de Artistas', en: 'Artist Lineup' },
  heroDesc: {
    es: 'Espacio dedicado a quienes comparten su arte y cultura en nuestra ciudad.',
    en: 'A stage dedicated to those who share their art and culture across our city.',
  },
  mainTitle: { es: 'El Alma de Gualeguay', en: 'The Soul of Gualeguay' },
  mainDesc: {
    es: 'Bienvenidos a nuestra cartelera cultural. Un espacio donde celebramos nuestra identidad entrerriana: desde el sentir del folclore hasta la energía inigualable de nuestras batucadas y el ritmo de la cumbia, motores esenciales de la alegría y el carnaval que nos define.',
    en: 'Welcome to our cultural lineup — a space celebrating Entre Ríos identity from heartfelt folklore to the unmistakable energy of batucadas and cumbia rhythms driving our carnival.',
  },
  filters: [
    { id: 'all', label: { es: 'Todos', en: 'All' } },
    { id: 'rock', label: { es: 'Rock', en: 'Rock' } },
    { id: 'reggae', label: { es: 'Reggae', en: 'Reggae' } },
    { id: 'folclore', label: { es: 'Folclore', en: 'Folklore' } },
    { id: 'electronica', label: { es: 'Electrónica', en: 'Electronic' } },
    { id: 'cumbia', label: { es: 'Cumbia', en: 'Cumbia' } },
    { id: 'batucada', label: { es: 'Batucada', en: 'Batucada' } },
  ] as { id: GenreId; label: LocalizedText }[],
  genres: [
    {
      id: 'rock',
      index: '01',
      title: { es: 'Rock & Pop', en: 'Rock & Pop' },
      artists: [
        {
          id: 'rock-1',
          genre: 'rock',
          name: { es: 'Banda de Rock', en: 'Rock Band' },
          category: { es: 'Show en Vivo', en: 'Live Show' },
          date: { es: 'Próximamente', en: 'Coming soon' },
          location: { es: 'Plaza de Mayo · 21:00hs', en: 'Plaza de Mayo · 21:00' },
        },
        {
          id: 'rock-2',
          genre: 'rock',
          name: { es: 'Solista Pop', en: 'Pop Soloist' },
          category: { es: 'Acústico', en: 'Acoustic' },
          date: { es: 'A confirmar', en: 'To be confirmed' },
          location: { es: 'Teatro Gualeguay', en: 'Teatro Gualeguay' },
        },
      ],
    },
    {
      id: 'reggae',
      index: '02',
      title: { es: 'Reggae & Ska', en: 'Reggae & Ska' },
      artists: [
        {
          id: 'reggae-1',
          genre: 'reggae',
          name: { es: 'Grupo Invitado', en: 'Guest Band' },
          category: { es: 'Reggae Roots', en: 'Reggae Roots' },
          date: { es: 'Enero 2025', en: 'January 2025' },
          location: { es: 'Costanera Sur', en: 'South Waterfront' },
        },
        {
          id: 'reggae-ad',
          genre: 'reggae',
          isAd: true,
          name: { es: 'Publicidad', en: 'Sponsorship' },
          category: { es: 'Tu marca en la cultura', en: 'Your brand in culture' },
          date: { es: 'Disponible', en: 'Available' },
          location: { es: 'Espacio disponible', en: 'Open slot' },
        },
      ],
    },
    {
      id: 'folclore',
      index: '03',
      title: { es: 'Folclore & Tradición', en: 'Folklore & Tradition' },
      artists: [
        {
          id: 'folc-1',
          genre: 'folclore',
          name: { es: 'Agrupación Tradicional', en: 'Traditional Ensemble' },
          category: { es: 'Danza Folclórica', en: 'Folk Dance' },
          date: { es: 'Próximamente', en: 'Coming soon' },
          location: { es: 'Peña del Río', en: 'Peña del Río' },
        },
        {
          id: 'folc-2',
          genre: 'folclore',
          name: { es: 'Conjunto Local', en: 'Local Group' },
          category: { es: 'Chamameceros', en: 'Chamamé' },
          date: { es: 'Febrero 2025', en: 'February 2025' },
          location: { es: 'Plaza San Martín', en: 'Plaza San Martín' },
        },
      ],
    },
    {
      id: 'electronica',
      index: '04',
      title: { es: 'Electrónica & Beats', en: 'Electronic & Beats' },
      artists: [
        {
          id: 'elec-1',
          genre: 'electronica',
          name: { es: 'DJ Set Local', en: 'Local DJ Set' },
          category: { es: 'Electronic Music', en: 'Electronic Music' },
          date: { es: 'Marzo 2025', en: 'March 2025' },
          location: { es: 'Sunset Costanera', en: 'Sunset Waterfront' },
        },
        {
          id: 'elec-2',
          genre: 'electronica',
          name: { es: 'Live Session', en: 'Live Session' },
          category: { es: 'Techno & House', en: 'Techno & House' },
          date: { es: 'Próximamente', en: 'Coming soon' },
          location: { es: 'Espacio Joven', en: 'Espacio Joven' },
        },
        {
          id: 'elec-ad',
          genre: 'electronica',
          isAd: true,
          name: { es: 'Publicidad', en: 'Sponsorship' },
          category: { es: 'Sponsor Oficial', en: 'Official Sponsor' },
          date: { es: 'Disponible', en: 'Available' },
          location: { es: 'Contacto aquí', en: 'Inquire below' },
        },
      ],
    },
    {
      id: 'cumbia',
      index: '05',
      title: { es: 'Cumbia & Ritmos Tropicales', en: 'Cumbia & Tropical' },
      artists: [
        {
          id: 'cumbia-1',
          genre: 'cumbia',
          name: { es: 'Grupo Tropical', en: 'Tropical Group' },
          category: { es: 'Cumbia Entrerriana', en: 'Entre Ríos Cumbia' },
          date: { es: 'Próximamente', en: 'Coming soon' },
          location: { es: '¡Para bailar sin parar!', en: 'Dance all night!' },
        },
      ],
    },
    {
      id: 'batucada',
      index: '06',
      title: { es: 'Batucadas & Carnaval', en: 'Batucadas & Carnival' },
      artists: [
        {
          id: 'batu-1',
          genre: 'batucada',
          name: { es: 'Batucada del Puerto', en: 'Batucada del Puerto' },
          category: { es: 'Ritmo de Carnaval', en: 'Carnival Rhythm' },
          date: { es: 'Enero / Febrero', en: 'Jan / Feb' },
          location: { es: 'El latido de nuestra ciudad', en: 'The heartbeat of our city' },
        },
        {
          id: 'batu-ad',
          genre: 'batucada',
          isAd: true,
          name: { es: 'Publicidad', en: 'Sponsorship' },
          category: { es: 'Sponsor Oficial', en: 'Official Sponsor' },
          date: { es: 'Disponible', en: 'Available' },
          location: { es: 'Contacto aquí', en: 'Inquire below' },
        },
      ],
    },
  ] as GenreGroup[],
  storiesTitle: { es: 'Historias de Nuestra Música', en: 'Stories of Our Music' },
  storiesDesc: {
    es: 'Relatos, anécdotas y trayectorias de quienes dan vida a los escenarios de Gualeguay.',
    en: 'Tales, memories, and journeys of the musicians who bring Gualeguay’s stages to life.',
  },
  stories: [
    {
      index: '01',
      title: { es: 'Relatos del Escenario', en: 'Stage Chronicles' },
      text: { es: 'Historia próximamente...', en: 'Story coming soon...' },
      meta: { es: 'Archivo cultural', en: 'Cultural archive' },
    },
    {
      index: '02',
      title: { es: 'Ecos de la Perla', en: 'Echoes of the Pearl' },
      text: { es: 'Historia próximamente...', en: 'Story coming soon...' },
      meta: { es: 'Tradición oral', en: 'Oral history' },
    },
    {
      index: '03',
      title: { es: 'Trayectoria Invitada', en: 'Guest Portrait' },
      text: { es: 'Historia próximamente...', en: 'Story coming soon...' },
      meta: { es: 'Entrevista editorial', en: 'Editorial profile' },
    },
  ] as StoryItem[],
};
