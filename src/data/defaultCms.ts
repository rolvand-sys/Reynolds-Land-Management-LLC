import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'rlm-v1',
  updatedAt: '2026-12-22T17:40:00.000Z',
  theme: {
    primaryColor: '#D6281C',
    primaryDarkColor: '#B71F15',
    accentColor: '#9BC0E8',
    lightGreenColor: '#A7CBEF',
    darkSurfaceColor: '#002D64',
    darkCardColor: '#093973',
  },
  business: {
    businessName: 'Reynolds Land Management, LLC',
    shortName: 'Reynolds Land Management',
    brandMonogram: 'RLM',
    ownerName: 'John Reynolds',
    assistantName: 'Nicole',
    primaryKeyword: {
      en: 'Land Clearing & Site Prep',
      es: 'Limpieza de Terrenos y Nivelación',
    },
    cityState: 'Lake City, FL',
    serviceArea:
      'Suwannee, Columbia, Alachua, Hamilton, Baker, Taylor, Dixie, Marion, Duval, Clay & Leon Counties — Lake City, Live Oak, Branford, Ft. White, High Springs, Jasper, Mayo, Macclenny, Newberry, O’Brien & surrounding North Florida areas',
    serviceCities: [
      'Lake City, FL',
      'Live Oak, FL',
      'High Springs, FL',
      'Branford, FL',
      'Alachua, FL',
      'O’Brien, FL',
    ],
    phone: '(386) 623-4060',
    phoneHref: 'tel:+13866234060',
    email: 'callus@reynoldslandmanagement.com',
    operatingHours: {
      en: 'Mon – Fri: 7:00 AM – 7:00 PM · Sat – Sun: By Appt',
      es: 'Lun – Vie: 7:00 AM – 7:00 PM · Sáb – Dom: Con Cita',
    },
    googleRating: 5.0,
    googleReviewCount: 55,
    googleRatingLabel: {
      en: '5.0 ★ · 55 Google Reviews · A+ BBB Accredited',
      es: '5.0 ★ · 55 Reseñas en Google · A+ BBB Acreditada',
    },
    logoUrl: '/assets/rlm/logo.png',
    heroImageUrl: '/assets/rlm/hero-work.jpg',
    assistantAvatarUrl: '/assets/rlm/nicole-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential lot, driveway or pad prep',
        subtitleEs: 'Lote residencial, entrada o plataforma',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Half-acre clearing, mulching or grading',
        subtitleEs: 'Limpieza, triturado o nivelación (1/2 acre)',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre clearing, site prep or mulching',
        subtitleEs: 'Limpieza completa, preparación o triturado (1 acre)',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Homesite, pasture or fence-line clearing',
        subtitleEs: 'Terreno residencial, potrero o cercas',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Multi-acre discount · Farms, hunting & tracts',
        subtitleEs: 'Descuento multi-acre · Fincas y lotes extensos',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush & Tall Weeds',
        labelEs: 'Maleza Ligera y Hierba Alta',
        descriptionEn: 'Overgrown grass, briars, small saplings & fence-line regrowth',
        descriptionEs: 'Pasto crecido, zarzas, brotes pequeños y cercas cubiertas',
        fixedRates: {
          '0.25': [1100, 1300],
          '0.50': [1250, 1550],
          '1.00': [1650, 2100],
          '2.00': [3000, 3800],
        },
        perAcreRange: [1450, 1850],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Medium Scrub & Underbrush',
        labelEs: 'Matorral y Maleza Media',
        descriptionEn: 'Dense brush, saw palmetto, vines & saplings up to 4"–5" trunk',
        descriptionEs: 'Matorral espeso, palmetto, enredaderas y árboles hasta 4"–5"',
        fixedRates: {
          '0.25': [1200, 1450],
          '0.50': [1450, 1850],
          '1.00': [2100, 2650],
          '2.00': [3900, 4900],
        },
        perAcreRange: [1850, 2350],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber & Storm Debris',
        labelEs: 'Arboleda Densa y Escombros',
        descriptionEn: 'Thick pine & oak understory, fallen trees, logging or storm cleanup',
        descriptionEs: 'Pinos y robles densos, árboles caídos y limpieza pesada',
        fixedRates: {
          '0.25': [1350, 1650],
          '0.50': [1750, 2250],
          '1.00': [2650, 3400],
          '2.00': [5000, 6400],
        },
        perAcreRange: [2400, 3100],
      },
    ],
    addons: [
      {
        id: 'grading',
        icon: 'shovel',
        price: 650,
        labelEn: 'Precision GPS Grading & House Pad Prep',
        labelEs: 'Nivelación GPS y Plataforma para Casa',
        descriptionEn: 'Level foundations, dirt pads, retention ponds & drainage slopes',
        descriptionEs: 'Cimientos nivelados, plataformas de tierra, estanques y drenaje',
      },
      {
        id: 'driveway',
        icon: 'truck',
        price: 550,
        labelEn: 'Driveway Installation & Culvert Prep',
        labelEs: 'Instalación de Entrada y Alcantarilla',
        descriptionEn: 'Limerock, gravel or millings driveways plus culvert & apron prep',
        descriptionEs: 'Entradas en piedra caliza, grava o fresado y preparación de alcantarillas',
      },
      {
        id: 'stumps',
        icon: 'disc',
        price: 450,
        labelEn: 'Tree, Stump & Storm Debris Removal',
        labelEs: 'Retiro de Árboles, Tocones y Tormentas',
        descriptionEn: 'Remove hazardous trees, stumps, logging debris & hurricane windfall',
        descriptionEs: 'Retiro de árboles, tocones, restos forestales y daños de tormenta',
      },
      {
        id: 'fence',
        icon: 'wrench',
        price: 400,
        labelEn: 'Fence Line, Survey & Wildlife Thinning',
        labelEs: 'Líneas de Cerca, Deslindes y Caza',
        descriptionEn: 'Clear boundary corridors, shooting lanes & wildfire fuel reduction',
        descriptionEs: 'Despeje de linderos, carriles de caza y reducción de combustible forestal',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Suwannee County’s Trusted Land Development Specialists',
        es: 'Especialistas de Confianza en Desarrollo de Terrenos en el Norte de Florida',
      },
      licensedLabel: {
        en: 'Licensed & Insured · A+ BBB',
        es: 'Licenciados y Asegurados · A+ BBB',
      },
      spanishBadge: {
        en: 'Military & First Responder Discounts',
        es: 'Descuento Militar y Socorristas',
      },
      subheadline: {
        en: 'Your one-stop shop for complete land prep in North Florida. Family-owned and locally operated by John & Dana Reynolds since 2020—delivering land clearing, forestry mulching, precision GPS grading, driveways, concrete culverts, drainage, demolition, and storm cleanup.',
        es: 'Tu solución integral para preparación de terrenos en el Norte de Florida. Empresa familiar y local de John y Dana Reynolds desde 2020: limpieza de lotes, triturado forestal, nivelación GPS, entradas, alcantarillas de concreto, drenaje, demolición y limpieza de tormentas.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call',
        es: 'Llamar',
      },
      serviceAreaPrefix: {
        en: 'Serving Lake City, Live Oak & North Florida',
        es: 'Sirviendo Lake City, Live Oak y el Norte de Florida',
      },
      formTitle: {
        en: 'Request Your Free On-Site Estimate',
        es: 'Solicita Tu Estimado Gratis en Sitio',
      },
      formSubtitle: {
        en: 'Tell John Reynolds about your North Florida property and schedule a free on-site walkthrough and customized plan.',
        es: 'Cuéntale a John Reynolds sobre tu propiedad en el Norte de Florida y agenda una visita gratuita para un plan a medida.',
      },
    },
    estimator: {
      kicker: {
        en: 'Transparent Budgeting · Free Site Consultations',
        es: 'Presupuesto Transparente · Visitas Gratis',
      },
      title: {
        en: 'Reynolds Land Management Lot Estimator',
        es: 'Calculadora de Limpieza y Nivelación',
      },
      subtitle: {
        en: 'Get a preliminary ballpark range for land clearing, forestry mulching, GPS grading, driveways, or storm cleanup across North Florida.',
        es: 'Obtén un estimado preliminar para limpieza de terrenos, triturado forestal, nivelación GPS, entradas o limpieza de tormentas en el Norte de Florida.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre Discount (5+ Acres)',
        es: 'Descuento Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Final pricing is confirmed by John Reynolds after visiting your job site. Ask about our active/retired Military, Law Enforcement, Fire & EMT discounts.',
        es: 'Valores preliminares de referencia. El precio final lo confirma John Reynolds tras visitar tu propiedad. Pregunta por nuestros descuentos para Militares, Policía, Bomberos y EMT (activos o retirados).',
      },
      lockFormTitle: {
        en: 'Save Your Estimate',
        es: 'Guarda Tu Estimado',
      },
      lockFormSubtitle: {
        en: 'Send this preliminary range directly to John Reynolds to schedule your free on-site consultation.',
        es: 'Envía este rango preliminar a John Reynolds para coordinar tu consulta gratuita en sitio.',
      },
    },
    calendar: {
      kicker: {
        en: 'Free Job-Site Consultations',
        es: 'Consultas Gratuitas en Sitio',
      },
      title: {
        en: 'Schedule a Free On-Site Evaluation',
        es: 'Agenda Tu Evaluación Gratuita en Sitio',
      },
      subtitle: {
        en: 'Mon–Fri 7:00 AM – 7:00 PM (Sat–Sun by appointment). Pick a window to walk your parcel with John Reynolds and map out your clearing, grading, or driveway plan.',
        es: 'Lun–Vie 7:00 AM – 7:00 PM (Sáb–Dom con cita). Elige un horario para recorrer tu terreno con John Reynolds y definir tu plan de obra.',
      },
    },
    services: {
      kicker: {
        en: 'Licensed, Insured & A+ BBB Accredited',
        es: 'Licenciados, Asegurados y A+ BBB',
      },
      title: {
        en: 'Complete Land Prep & Site Development',
        es: 'Preparación Integral de Terrenos y Obras',
      },
      subtitle: {
        en: 'From raw timberland to ready-to-build pads, driveways, culverts, and hunting corridors—Reynolds Land Management has the heavy equipment and expertise for jobs of every size.',
        es: 'Desde terrenos vírgenes hasta plataformas listas para construir, entradas, alcantarillas y corredores de caza: contamos con equipo pesado y experiencia para proyectos de todo tamaño.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Real North Florida Field Work · 9 Photos',
        es: 'Trabajos Reales en el Norte de Florida · 9 Fotos',
      },
      title: {
        en: 'Reynolds Land Management in Action',
        es: 'Reynolds Land Management en Acción',
      },
      subtitle: {
        en: 'Real project photos from Lake City, Live Oak, and across Suwannee & Columbia Counties—featuring our Volvo wheel loader & excavator, Takeuchi TL12R2, John Deere dozer, and forestry mulching results.',
        es: 'Fotos reales de proyectos en Lake City, Live Oak y los condados de Suwannee y Columbia con nuestro cargador y excavadora Volvo, Takeuchi TL12R2, dozer John Deere y triturado forestal.',
      },
    },
    reviews: {
      kicker: {
        en: '5.0 ★ on Google (55 Reviews) & Facebook (12 Reviews)',
        es: '5.0 ★ en Google (55 Reseñas) y Facebook (12 Reseñas)',
      },
      title: {
        en: 'What North Florida Clients Say',
        es: 'Lo Que Dicen Nuestros Clientes',
      },
      subtitle: {
        en: 'Verified 5-star Google reviews from homeowners, builders, and landowners across Lake City, Live Oak, O’Brien, and North Florida praising John Reynolds for honesty, communication, fair pricing, and top-tier craftsmanship.',
        es: 'Reseñas verificadas de 5 estrellas en Google de propietarios y constructores en Lake City, Live Oak, O’Brien y el Norte de Florida destacando la honestidad, comunicación, precios justos y calidad de John Reynolds.',
      },
      leaveReviewNote: {
        en: 'Family-owned & locally operated since 2020 · Active FL LLC #L20000042099 · A+ BBB Accredited · Military & First Responder Discounts.',
        es: 'Empresa familiar y local desde 2020 · FL LLC Activa #L20000042099 · A+ BBB Acreditada · Descuentos Militar y Socorristas.',
      },
    },
    faq: {
      kicker: {
        en: 'Common Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Land Clearing, Grading & Site Prep FAQ',
        es: 'Preguntas Frecuentes Sobre Nuestros Servicios',
      },
      subtitle: {
        en: 'Helpful answers about our service counties, BBB accreditation, GPS precision grading, discounts for Military & First Responders, and free on-site estimates.',
        es: 'Respuestas sobre los condados que atendemos, acreditación BBB, nivelación GPS, descuentos para militares y socorristas, y estimados gratuitos en sitio.',
      },
    },
    footer: {
      tagline: {
        en: 'Reynolds Land Management, LLC — Family-owned, licensed, insured & A+ BBB Accredited land clearing, forestry mulching, GPS grading, driveways & storm cleanup in North Florida.',
        es: 'Reynolds Land Management, LLC — Empresa familiar, licenciada, asegurada y acreditada A+ BBB en limpieza de terrenos, triturado forestal, nivelación GPS, entradas y limpieza de tormentas en el Norte de Florida.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Nicole with Reynolds Land Management, LLC in Lake City, FL. Ask me about land clearing, forestry mulching, GPS grading, driveways, or book a free on-site estimate with John!",
      welcomeEs:
        '¡Hola! Soy Nicole de Reynolds Land Management, LLC en Lake City, FL. Pregúntame por limpieza de terrenos, triturado forestal, nivelación GPS, entradas o agenda tu visita gratis con John.',
      extraInstructions:
        'You are Nicole, the friendly bilingual virtual assistant for Reynolds Land Management, LLC — a family-owned, licensed, insured, and A+ BBB Accredited Florida LLC (#L20000042099, founded 2020) based at 22858 25th Rd, Lake City, FL 32024. Owners: John & Dana Reynolds (Live Oak native). Direct Phone: (386) 623-4060. Email: callus@reynoldslandmanagement.com. Website: https://reynoldslandmanagement.com/. Operating Hours: Monday–Friday 7:00 AM – 7:00 PM; Saturday–Sunday by appointment only. Google Rating: 5.0 stars across 55 verified Google reviews + 12 five-star Facebook reviews. Google Maps: https://maps.app.goo.gl/UJnibCVEKYM6wNc68. Facebook: https://www.facebook.com/ReynoldsLandManagement/. Special Discounts: Active or retired Military, Law Enforcement, Fire, and EMT! Services: Land Clearing & Site Prep, Forestry Mulching, Precision Grading with GPS, House Pads & Dirt Pads, Driveway Installation & Clearing (limerock, gravel, asphalt millings, etc.), Concrete Culverts & Aprons, Storm Drainage & Retention Ponds, Hurricane & Storm Cleanup, Logging Clean-Up, Demolition Services, Tree & Stump Removal, Property & Fence Line Thinning, Right-of-Way Clearing (Residential & Commercial), Survey Thinning, Tractor Work, Vegetation Control, plus Agricultural/Recreational services (Hunting Projects, Shooting Lanes, Wildlife Corridors, Wild Fire Fuel Reduction). Service Areas: Suwannee, Columbia, Alachua, Hamilton, Baker, Taylor, Dixie, Marion, Duval, Clay & Leon Counties including Lake City, Live Oak, Alachua, Archer, Bell, Branford, Bronson, Brooker, Chiefland, Cross City, Ft. White, Glen Saint Mary, Hawthorne, High Springs, Horseshoe Beach, Inglis, Jasper, Jennings, La Crosse, Lake Butler, Lee, Lulu, Macclenny, Madison, Mayo, McAlpin, Micanopy, Newberry, O’Brien, Old Town, Olustee, Sanderson, Steinhatchee, Trenton, Union, Waldo, White Springs, and Williston. Preliminary estimator ballpark figures: Minimum mobilization is $1,100; 1/4 acre ~$1,100–$1,650, 1/2 acre ~$1,250–$2,250, 1 acre ~$1,650–$3,400, 2 acres ~$3,000–$6,400, 5+ acres get a 12% bulk discount ($1,450–$3,100/acre before discount). Always remind visitors that final pricing is confirmed after a free on-site visit by John Reynolds. IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of sending one long block of text.',
    },
  },
  services: [
    {
      id: 'land-clearing-mulching',
      number: '01',
      icon: 'trees',
      titleEn: 'Land Clearing & Forestry Mulching',
      titleEs: 'Limpieza de Terrenos y Triturado Forestal',
      summaryEn:
        'Transform raw, overgrown acreage into clean, walkable property with selective land clearing and sustainable forestry mulching that turns brush into nutrient-rich erosion-control mulch.',
      summaryEs:
        'Transformamos terrenos vírgenes o con maleza densa en propiedades limpias y transitables mediante desmonte selectivo y triturado forestal sostenible que controla la erosión.',
      highlightsEn: [
        'Residential & commercial right-of-way clearing',
        'Selective clearing preserving mature live oaks',
        'Utility access, survey & fence line thinning',
      ],
      highlightsEs: [
        'Despeje residencial y comercial de servidumbres',
        'Conserva robles maduros y árboles sanos',
        'Acceso a servicios, deslindes y cercas',
      ],
    },
    {
      id: 'precision-gps-grading',
      number: '02',
      icon: 'layers',
      titleEn: 'Precision GPS Grading & House Pads',
      titleEs: 'Nivelación GPS de Precisión y Plataformas',
      summaryEn:
        'Exact GPS-guided grading for rock-solid house pads, dirt pads, shop foundations, and site development so your new construction starts perfectly level and properly drained.',
      summaryEs:
        'Nivelación guiada por GPS para plataformas de casas, rellenos, cimientos de galpones y desarrollo de sitios con drenaje preciso desde el primer día.',
      highlightsEn: [
        'GPS-accurate elevation & slope control',
        'House pads, barn pads & new developments',
        'Complete dirt work & retention ponds',
      ],
      highlightsEs: [
        'Control exacto de elevación y pendiente con GPS',
        'Plataformas para casas, galpones y obras nuevas',
        'Movimiento de tierra y estanques de retención',
      ],
    },
    {
      id: 'driveways-culverts',
      number: '03',
      icon: 'shovel',
      titleEn: 'Driveways, Culverts & Aprons',
      titleEs: 'Entradas, Alcantarillas y Accesos',
      summaryEn:
        'Full driveway clearing and construction using limerock, gravel, millings, or custom aggregates—complete with concrete culverts, aprons, and storm drainage systems.',
      summaryEs:
        'Apertura y construcción completa de entradas con piedra caliza, grava o fresado, incluyendo alcantarillas de concreto, accesos y drenaje pluvial.',
      highlightsEn: [
        'Limerock, gravel & asphalt millings options',
        'Concrete culverts & flared aprons',
        'Storm drainage installation for new builds',
      ],
      highlightsEs: [
        'Piedra caliza, grava y fresado asfáltico',
        'Alcantarillas de concreto y delantales',
        'Drenaje pluvial para construcciones nuevas',
      ],
    },
    {
      id: 'storm-logging-cleanup',
      number: '04',
      icon: 'cloud-lightning',
      titleEn: 'Storm, Hurricane & Logging Cleanup',
      titleEs: 'Limpieza de Tormentas, Huracanes y Tala',
      summaryEn:
        'Rapid, safe recovery after Florida storms and post-logging debris removal—clearing massive fallen oaks, uprooted stumps, slash piles, and wind-damaged timber.',
      summaryEs:
        'Respuesta rápida y segura tras tormentas y limpieza posterior a tala forestal: retiramos robles caídos, tocones arrancados, ramas y restos de madera.',
      highlightsEn: [
        'Downed oak & pine emergency clearing',
        'Post-logging debris & burn pile management',
        'Complete tree & stump removal',
      ],
      highlightsEs: [
        'Retiro de emergencia de robles y pinos caídos',
        'Limpieza post-tala y manejo de pilas',
        'Extracción completa de árboles y tocones',
      ],
    },
    {
      id: 'demolition-tractor',
      number: '05',
      icon: 'wrench',
      titleEn: 'Demolition & Tractor Work',
      titleEs: 'Demolición y Trabajos con Tractor',
      summaryEn:
        'Safe structural demolition, debris haul-off, tractor work, and ongoing vegetation control to keep large residential, agricultural, and commercial parcels ready for use.',
      summaryEs:
        'Demolición segura de estructuras, retiro de escombros, trabajos con tractor y control continuo de vegetación para propiedades residenciales, agrícolas y comerciales.',
      highlightsEn: [
        'Old structures, barns & shed demolition',
        'Heavy loader, dozer & excavator fleet',
        'Ongoing vegetation & brush control',
      ],
      highlightsEs: [
        'Demolición de estructuras antiguas y galpones',
        'Flota propia de cargador, dozer y excavadora',
        'Control periódico de maleza y vegetación',
      ],
    },
    {
      id: 'agricultural-hunting',
      number: '06',
      icon: 'wheat',
      titleEn: 'Ag, Hunting & Fire Fuel Reduction',
      titleEs: 'Proyectos Agrícolas, Caza y Cortafuegos',
      summaryEn:
        'Dedicated agricultural and recreational land management across North Florida: hunting projects, shooting lanes, wildlife corridors, and wildfire fuel reduction.',
      summaryEs:
        'Manejo especializado de fincas y terrenos recreativos en el Norte de Florida: proyectos de caza, carriles de tiro, corredores de fauna y reducción de riesgo de incendios.',
      highlightsEn: [
        'Wildfire fuel reduction & fire breaks',
        'Shooting lanes & food-plot openings',
        'Wildlife corridors & pasture reclamation',
      ],
      highlightsEs: [
        'Cortafuegos y reducción de combustible vegetal',
        'Carriles de tiro y apertura de parcelas',
        'Corredores de fauna y recuperación de potreros',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'rlm-work-01',
      url: '/assets/rlm/work-01.jpg',
      titleEn: 'Heavy Equipment Fleet on Cleared Site',
      titleEs: 'Flota de Equipo Pesado en Terreno Despejado',
      locationEn: 'Lake City / North Florida',
      locationEs: 'Lake City / Norte de Florida',
      captionEn:
        'Our Volvo wheel loader and Takeuchi TL12R2 compact track loader staged on a freshly cleared North Florida development site.',
      captionEs:
        'Nuestro cargador Volvo y cargador compacto Takeuchi TL12R2 sobre un terreno recién despejado en el Norte de Florida.',
    },
    {
      id: 'rlm-work-02',
      url: '/assets/rlm/work-02.jpg',
      titleEn: 'Selective Forestry Mulching Under Oaks',
      titleEs: 'Triturado Forestal Selectivo Bajo Robles',
      locationEn: 'Suwannee County, FL',
      locationEs: 'Condado de Suwannee, FL',
      captionEn:
        'Dense underbrush mulched down to an even, walkable organic carpet while leaving every mature shade tree standing strong.',
      captionEs:
        'Maleza densa triturada hasta formar una capa orgánica uniforme y transitable conservando intactos todos los árboles maduros.',
    },
    {
      id: 'rlm-work-09',
      url: '/assets/rlm/work-09.jpg',
      titleEn: 'Before & After: Underbrush Reclamation',
      titleEs: 'Antes y Después: Recuperación de Maleza',
      locationEn: 'North Florida · Before / After',
      locationEs: 'Norte de Florida · Antes / Después',
      captionEn:
        'Impenetrable Florida scrub opened into a clean, park-like wooded lot with our Takeuchi TL12R2 forestry mulcher.',
      captionEs:
        'Matorral impenetrable convertido en un bosque limpio tipo parque con nuestra trituradora forestal Takeuchi TL12R2.',
    },
    {
      id: 'rlm-work-04',
      url: '/assets/rlm/work-04.jpg',
      titleEn: 'Precision Dozer Grading & Fill Work',
      titleEs: 'Nivelación de Precisión con Dozer',
      locationEn: 'Columbia County, FL',
      locationEs: 'Condado de Columbia, FL',
      captionEn:
        'John Deere dozer spreading and leveling fill sand for a rock-solid homesite pad and positive drainage contour.',
      captionEs:
        'Bulldozer John Deere esparciendo y nivelando arena de relleno para una plataforma firme con drenaje correcto.',
    },
    {
      id: 'rlm-work-10',
      url: '/assets/rlm/work-10.jpg',
      titleEn: 'Excavation & Full-Acreage Clearing',
      titleEs: 'Excavación y Desmonte Completo de Lote',
      locationEn: 'Lake City, FL',
      locationEs: 'Lake City, FL',
      captionEn:
        'Our Volvo excavator clearing stumps and opening a wide, ready-to-build homesite surrounded by North Florida pines.',
      captionEs:
        'Nuestra excavadora Volvo retirando tocones y abriendo una amplia plataforma lista para construir rodeada de pinos.',
    },
    {
      id: 'rlm-work-13',
      url: '/assets/rlm/work-13.jpg',
      titleEn: 'Curving Limerock Driveway Build',
      titleEs: 'Construcción de Entrada en Piedra Caliza',
      locationEn: 'Live Oak / Suwannee County, FL',
      locationEs: 'Live Oak / Condado de Suwannee, FL',
      captionEn:
        'Smoothly graded and compacted limerock driveway built to handle daily trucks, trailers, and heavy Florida rain.',
      captionEs:
        'Entrada en piedra caliza nivelada y compactada, construida para soportar camiones, remolques y lluvias fuertes.',
    },
    {
      id: 'rlm-work-14',
      url: '/assets/rlm/work-14.jpg',
      titleEn: 'Custom Rural Driveway & Access Finish',
      titleEs: 'Entrada Rural Personalizada Terminada',
      locationEn: 'North Florida',
      locationEs: 'Norte de Florida',
      captionEn:
        'Finished driveway winding cleanly around preserved live oaks right up to the homeowner’s new residence.',
      captionEs:
        'Entrada terminada bordeando robles maduros preservados hasta el acceso principal de la residencia.',
    },
    {
      id: 'rlm-work-05',
      url: '/assets/rlm/work-05.jpg',
      titleEn: 'Hurricane & Storm-Downed Oak Cleanup',
      titleEs: 'Limpieza de Roble Caído por Tormenta',
      locationEn: 'Suwannee & Columbia Counties, FL',
      locationEs: 'Condados de Suwannee y Columbia, FL',
      captionEn:
        'Emergency storm cleanup safely lifting, bucking, and clearing a massive storm-felled oak with our Takeuchi grapple loader.',
      captionEs:
        'Limpieza de emergencia levantando y cortando un enorme roble derribado por tormenta con garra Takeuchi.',
    },
    {
      id: 'rlm-work-12',
      url: '/assets/rlm/work-12.jpg',
      titleEn: 'Large-Scale Land & Logging Cleanup',
      titleEs: 'Limpieza de Gran Escala y Post-Tala',
      locationEn: 'North Florida',
      locationEs: 'Norte de Florida',
      captionEn:
        'Volvo wheel loader with heavy-duty grapple managing large clearing debris piles across open North Florida acreage.',
      captionEs:
        'Cargador frontal Volvo con garra pesada gestionando grandes montones de escombros en un terreno amplio.',
    },
  ],
  reviews: [
    {
      id: 'rev-george-smith',
      author: 'George Smith',
      location: 'Google Review · Verified Client',
      rating: 5,
      dateEn: 'Nov 2026',
      dateEs: 'Nov 2026',
      textEn:
        'I have had several contractors perform work on my project. John Reynolds is without a doubt the most adroit, consummate and professional company I have worked with. His attention to detail is reflected by the exceptional finished product of his work. His extraordinary communication skills and management of our project were exemplary. He is honest, reliable, professional and an excellent craftsman.',
      textEs:
        'He contratado varios contratistas en mi proyecto. John Reynolds es sin duda la empresa más hábil, completa y profesional con la que he trabajado. Su atención al detalle se refleja en un acabado excepcional y su comunicación fue ejemplar. Es honesto, confiable, profesional y un excelente maestro de obra.',
    },
    {
      id: 'rev-m-torres',
      author: 'M Torres',
      location: 'Google Review · Verified Client',
      rating: 5,
      dateEn: 'Apr 2026',
      dateEs: 'Abr 2026',
      textEn:
        'A+ gentleman and worker. He was straightforward, understanding and executing our dreams. Highly recommend.',
      textEs:
        'Un caballero y trabajador de 10. Fue directo, comprensivo y ejecutó exactamente lo que soñábamos. Muy recomendado.',
    },
    {
      id: 'rev-richard-amsler',
      author: 'Richard Amsler',
      location: 'Google Review · Verified Client',
      rating: 5,
      dateEn: 'Feb 2026',
      dateEs: 'Feb 2026',
      textEn:
        'John and his crew did an excellent job clearing our land, just the way we wanted it. Great communication the whole time. Highly recommend!',
      textEs:
        'John y su equipo hicieron un trabajo excelente limpiando nuestro terreno, tal como lo queríamos. Excelente comunicación todo el tiempo. ¡Muy recomendados!',
    },
    {
      id: 'rev-kevin-parnell',
      author: 'Kevin Parnell',
      location: 'Google Review · Verified Client',
      rating: 5,
      dateEn: 'Jun 2025',
      dateEs: 'Jun 2025',
      textEn:
        'John and his crew came out to my property and gave me an excellent price for digging a retention pond on my property. Did a very efficient job and worked diligently. Kept me informed on the progress on a day-to-day basis. Also was able to utilize the dirt dug from the pond to level a different area on the property. Job well done and will use Reynolds Land Management again in the near future. Highly Recommend.',
      textEs:
        'John y su equipo vinieron a mi propiedad y me dieron un excelente precio para excavar un estanque de retención. Trabajaron con gran eficiencia, me mantuvieron informado día a día y aprovecharon la tierra excavada para nivelar otra área. ¡Trabajo excelente, muy recomendados!',
    },
    {
      id: 'rev-retired-rollin',
      author: "Retired and ROLLIN'",
      location: 'Google Review · Verified Client',
      rating: 5,
      dateEn: 'Jun 2025',
      dateEs: 'Jun 2025',
      textEn:
        "I dealt directly with John, the owner, and the very first day he stepped on my property he realized it was going to require much more than Forestry Mulching. I hired John for two days and he could have easily stretched the job out for the two days, instead he worked one day, charged me for one day, and gave me sound advice. Honest, loyal and professional—hiring Reynolds Land Management is a no brainer.",
      textEs:
        'Traté directamente con John, el dueño, y desde el primer día fue completamente honesto. Lo contraté por dos días, pero hizo el trabajo en uno, me cobró solo un día y me dio excelentes consejos para mi proyecto. Honesto, leal y profesional.',
    },
    {
      id: 'rev-brunzell-lawrence',
      author: 'Brunzell Lawrence',
      location: 'Google Review · Verified Client',
      rating: 5,
      dateEn: 'Mar 2025',
      dateEs: 'Mar 2025',
      textEn:
        "There aren't enough kind words to say about John and Reynolds Land Management. The only regret I have is not meeting John prior to starting my project. John stepped up and completed my project. Reynolds Land Management had the right equipment to complete the job. If you want the job done right, call John.",
      textEs:
        'No hay palabras suficientes para agradecer a John y a Reynolds Land Management. Mi único arrepentimiento es no haberlos conocido antes de empezar mi proyecto. Tenían el equipo adecuado y lo terminaron perfecto. Si quieres el trabajo bien hecho, llama a John.',
    },
    {
      id: 'rev-david-gagne',
      author: 'david gagne',
      location: 'Google Review · Verified Client',
      rating: 5,
      dateEn: 'Feb 2025',
      dateEs: 'Feb 2025',
      textEn:
        "John is awesome!! Just purchased some property with 2 acres I called rattlesnake territory. It’s now walkable and ready for the next step. John will also be installing a limerock entrance to my property. We can’t wait. Excellent work!",
      textEs:
        '¡John es increíble! Compramos 2 acres completamente invadidos y ahora se puede caminar por todo el terreno y está listo para el siguiente paso. También nos instalará la entrada de piedra caliza. ¡Excelente trabajo!',
    },
    {
      id: 'rev-mike-allen',
      author: 'Mike Allen',
      location: 'Google Review · Verified Client',
      rating: 5,
      dateEn: 'Jul 2024',
      dateEs: 'Jul 2024',
      textEn:
        'My wife and I are very pleased with the services that John and his company Reynolds Land Management has provided. The quote was priced fair, and the quality of work was exceptional. A very dependable company. They showed up and got it done and did everything that we asked him to do.',
      textEs:
        'Mi esposa y yo estamos muy satisfechos con los servicios de John y Reynolds Land Management. La cotización fue justa y la calidad del trabajo fue excepcional. Una empresa muy confiable que cumplió todo lo que pedimos.',
    },
    {
      id: 'rev-paul-sweeney',
      author: 'Paul Sweeney',
      location: 'Google Review · Verified Client',
      rating: 5,
      dateEn: 'Mar 2024',
      dateEs: 'Mar 2024',
      textEn:
        "Excellent work. Clear communication. Honest word. Reasonable prices. Reynolds is a great choice for any kind of work you need on your property. Can't recommend John enough.",
      textEs:
        'Excelente trabajo. Comunicación clara. Palabra honesta. Precios razonables. Reynolds es una gran opción para cualquier trabajo en tu propiedad. Recomiendo a John sin dudarlo.',
    },
    {
      id: 'rev-joseph-sabba',
      author: 'Joseph Sabba',
      location: 'Google Review · Verified Client',
      rating: 5,
      dateEn: 'Jun 2023',
      dateEs: 'Jun 2023',
      textEn:
        'If you want a fair and reasonable quote call John! He is courteous, on time and hard working. He will definitely be on speed dial for all future work!',
      textEs:
        'Si quieres un presupuesto justo y razonable, llama a John. Es cortés, puntual y muy trabajador. ¡Definitivamente quedará en marcación rápida para todos nuestros futuros trabajos!',
    },
  ],
  faqs: [
    {
      id: 'faq-areas',
      questionEn: 'What areas does Reynolds Land Management, LLC serve?',
      questionEs: '¿Qué zonas atiende Reynolds Land Management, LLC?',
      answerEn:
        'We are based at 22858 25th Rd, Lake City, FL 32024 and serve Suwannee, Columbia, Alachua, Hamilton, Baker, Taylor, Dixie, Marion, Duval, Clay, and Leon Counties—including Lake City, Live Oak, High Springs, Branford, Ft. White, Alachua, Jasper, Mayo, Newberry, O’Brien, and surrounding North Florida communities.',
      answerEs:
        'Estamos ubicados en 22858 25th Rd, Lake City, FL 32024 y atendemos los condados de Suwannee, Columbia, Alachua, Hamilton, Baker, Taylor, Dixie, Marion, Duval, Clay y Leon — incluyendo Lake City, Live Oak, High Springs, Branford, Ft. White, Alachua, Jasper, Mayo, Newberry, O’Brien y todo el Norte de Florida.',
    },
    {
      id: 'faq-licensed',
      questionEn: 'Are you licensed, insured, and BBB accredited?',
      questionEs: '¿Están licenciados, asegurados y acreditados por el BBB?',
      answerEn:
        'Yes! Reynolds Land Management, LLC is a family-owned, licensed and insured active Florida LLC (#L20000042099, founded in 2020) and holds an A+ Rating with the Better Business Bureau (BBB Accredited since June 2024 with zero complaints).',
      answerEs:
        '¡Sí! Reynolds Land Management, LLC es una empresa familiar licenciada y asegurada en Florida (#L20000042099, fundada en 2020) con calificación A+ del Better Business Bureau (BBB) desde junio de 2024 sin quejas.',
    },
    {
      id: 'faq-discounts',
      questionEn: 'Do you offer Military or First Responder discounts?',
      questionEs: '¿Ofrecen descuentos para Militares o Socorristas?',
      answerEn:
        'Yes! We proudly offer discounts to all active or retired Military, Law Enforcement, Fire, and EMT personnel. Just mention it during your free on-site consultation with John Reynolds.',
      answerEs:
        '¡Sí! Con orgullo ofrecemos descuentos a todo el personal Militar, Policía, Bomberos y EMT (activos o retirados). Solo menciónalo durante tu consulta gratuita en sitio con John Reynolds.',
    },
    {
      id: 'faq-services',
      questionEn: 'Do you handle GPS grading, house pads, driveways, and storm cleanup?',
      questionEs: '¿Realizan nivelación GPS, plataformas, entradas y limpieza de tormentas?',
      answerEn:
        'Yes! We are your one-stop shop for complete North Florida land prep—including land clearing, forestry mulching, precision grading with GPS, house & dirt pads, driveways (limerock, gravel, millings), concrete culverts & aprons, storm drainage, retention ponds, demolition, hurricane/storm cleanup, logging cleanup, and hunting/fire-fuel projects.',
      answerEs:
        '¡Sí! Somos tu solución integral en el Norte de Florida: limpieza de lotes, triturado forestal, nivelación GPS de precisión, plataformas de tierra y para casas, entradas (piedra caliza, grava, fresado), alcantarillas de concreto, drenaje pluvial, estanques de retención, demolición, limpieza de tormentas y tala, y proyectos de caza/cortafuegos.',
    },
    {
      id: 'faq-contact',
      questionEn: 'What are your hours and how do I get a free estimate?',
      questionEs: '¿Cuál es su horario y cómo pido un estimado gratis?',
      answerEn:
        'Our hours are Monday – Friday from 7:00 AM to 7:00 PM, and Saturday – Sunday by appointment only. Call John at (386) 623-4060, email callus@reynoldslandmanagement.com, use the booking calendar on this page, or message us on Facebook.',
      answerEs:
        'Atendemos de lunes a viernes de 7:00 AM a 7:00 PM, y sábados y domingos con cita previa. Llama a John al (386) 623-4060, escribe a callus@reynoldslandmanagement.com, agenda en el calendario de esta página o escríbenos por Facebook.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 1100;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
