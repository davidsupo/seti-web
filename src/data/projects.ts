/**
 * Proyectos ejecutados por SETI TECHNOLOGY.
 * Fuente: Proyectos.txt (información real de la empresa).
 *
 * No se incluyen ciudad, año ni métricas que no estén en el documento original.
 */

export interface Project {
  slug: string;
  title: string;
  sector: string;
  /** Párrafos descriptivos del proyecto, tal como figuran en la fuente. */
  summary: string[];
  /** Lista de soluciones o actividades realizadas. */
  solutions: string[];
  /** Título de la lista: "Soluciones implementadas" o "Actividades realizadas". */
  solutionsLabel?: string;
  /** Alcance destacado, cuando la fuente lo indica. */
  scope?: string;
  /** Imagen ilustrativa (no es una fotografía del proyecto real). */
  image?: string;
  imageAlt?: string;
  /** Icono para proyectos sin imagen. */
  icon?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'videovigilancia-ip-y-alarmas-en-establecimientos-comerciales',
    title: 'Videovigilancia IP y alarmas de intrusión en establecimientos comerciales',
    sector: 'Retail',
    summary: [
      'Implementación de sistemas integrados de videovigilancia IP y alarmas de intrusión en más de 10 establecimientos comerciales.',
      'Los trabajos comprendieron la instalación de cámaras IP y dispositivos de detección de intrusión, incluyendo sensores de movimiento de diferentes coberturas, contactos magnéticos, sensores de impacto, pulsadores de pánico y dispositivos antisabotaje para gabinetes.',
      'Los sistemas de alarma fueron interconectados con centrales de monitoreo de seguridad.',
    ],
    solutions: [
      'Videovigilancia mediante cámaras IP.',
      'Sensores de movimiento de 90° y 360°.',
      'Contactos magnéticos para puertas.',
      'Sensores de impacto.',
      'Pulsadores de pánico.',
      'Sensores antisabotaje (Tamper).',
      'Integración con centrales de monitoreo.',
    ],
    scope: 'Más de 10 establecimientos comerciales atendidos.',
    image: '/images/caso-retail.webp',
    imageAlt: 'Ilustración de cámara de videovigilancia IP',
    icon: 'camera',
    featured: true,
  },
  {
    slug: 'sistemas-de-seguridad-para-ambientes-de-resguardo-de-valores',
    title: 'Sistemas de seguridad para ambientes de resguardo de valores',
    sector: 'Corporativo',
    summary: [
      'Implementación de sistemas de videovigilancia y alarmas de intrusión para ambientes de alta seguridad destinados al resguardo de valores.',
      'Los trabajos comprendieron la instalación de cámaras de seguridad y dispositivos de detección de intrusión, con integración de los sistemas de alarma a centrales de monitoreo para la supervisión y atención de eventos.',
    ],
    solutions: [
      'Instalación de cámaras de seguridad.',
      'Sistemas de alarmas de intrusión.',
      'Dispositivos de detección y protección.',
      'Interconexión con centrales de monitoreo.',
      'Supervisión remota de eventos.',
    ],
    image: '/images/alarmas-intrusion.webp',
    imageAlt: 'Ilustración de protección perimetral con panel de alarma',
    icon: 'shield-check',
  },
  {
    slug: 'instalacion-de-sistemas-de-deteccion-y-alarma-contra-incendios',
    title: 'Instalación de sistemas de detección y alarma contra incendios',
    sector: 'Comercial e industrial',
    summary: [
      'Implementación de sistemas de detección y alarma contra incendios mediante dispositivos de detección automática y activación manual.',
      'Los trabajos incluyeron la instalación de detectores de humo y estaciones manuales de alarma, de acuerdo con los requerimientos de las instalaciones intervenidas.',
    ],
    solutions: [
      'Detectores de humo.',
      'Estaciones manuales de alarma.',
      'Instalación de dispositivos de detección.',
      'Integración de componentes del sistema de alarma contra incendios.',
    ],
    image: '/images/caso-pesquera.webp',
    imageAlt: 'Ilustración de sistema de detección y alarma contra incendios',
    icon: 'flame',
  },
  {
    slug: 'videovigilancia-ip-con-analitica-de-video-inteligente',
    title: 'Videovigilancia IP con analítica de video inteligente',
    sector: 'Comercial y residencial',
    summary: [
      'Implementación de sistemas de videovigilancia IP con funciones avanzadas de analítica de video para mejorar la supervisión y detección de eventos de seguridad.',
      'Los proyectos incorporaron tecnologías de análisis inteligente para la identificación de personas y vehículos, monitoreo de perímetros y seguimiento automatizado de objetivos.',
    ],
    solutions: [
      'Reconocimiento facial.',
      'Detección de personas y vehículos.',
      'Reconocimiento de placas vehiculares (LPR).',
      'Cruce de línea virtual.',
      'Detección de intrusión perimetral.',
      'Autoseguimiento mediante cámaras PTZ.',
    ],
    image: '/images/ia-projects.webp',
    imageAlt: 'Ilustración de analítica de video con inteligencia artificial',
    icon: 'sparkles',
    featured: true,
  },
  {
    slug: 'sistemas-de-alarma-con-videoverificacion-remota-para-fundos',
    title: 'Sistemas de alarma con videoverificación remota para fundos',
    sector: 'Agroindustria',
    summary: [
      'Implementación de más de 15 sistemas de alarmas de intrusión para instalaciones agrícolas y fundos, incorporando soluciones de videoverificación remota mediante cámaras de doble lente.',
      'La integración permite complementar la detección de eventos de alarma con verificación visual remota, facilitando la evaluación de alertas de seguridad.',
    ],
    solutions: [
      'Sistemas de alarma de intrusión.',
      'Cámaras de doble lente.',
      'Videoverificación remota.',
      'Configuración de eventos de alarma.',
      'Supervisión remota de instalaciones.',
    ],
    scope: 'Más de 15 sistemas implementados.',
    image: '/images/tecnico-instalacion.webp',
    imageAlt: 'Ilustración de instalación de sistemas de seguridad electrónica',
    icon: 'router',
    featured: true,
  },
  {
    slug: 'mantenimiento-preventivo-y-correctivo-de-sistemas-de-alarmas',
    title: 'Mantenimiento preventivo y correctivo de sistemas de alarmas',
    sector: 'Agroindustria',
    summary: [
      'Ejecución de servicios de mantenimiento preventivo y correctivo de sistemas de alarmas de intrusión en instalaciones agroindustriales.',
      'Los trabajos estuvieron orientados a verificar el estado operativo de los equipos, identificar incidencias y realizar intervenciones técnicas para mantener la funcionalidad de los sistemas de seguridad.',
    ],
    solutionsLabel: 'Actividades realizadas',
    solutions: [
      'Inspección de paneles de alarma.',
      'Revisión de sensores y dispositivos.',
      'Verificación de comunicaciones.',
      'Diagnóstico de fallas.',
      'Atención de incidencias.',
      'Pruebas de funcionamiento.',
    ],
    image: '/images/herramientas-seti.webp',
    imageAlt: 'Herramientas de trabajo para el mantenimiento de sistemas de seguridad',
    icon: 'wrench',
  },
  {
    slug: 'infraestructura-de-comunicaciones-para-videovigilancia-ip',
    title: 'Infraestructura de comunicaciones para videovigilancia IP',
    sector: 'Infraestructura tecnológica',
    summary: [
      'Implementación de infraestructura de comunicaciones para sistemas de videovigilancia IP, utilizando tecnologías de transmisión mediante fibra óptica y radioenlaces.',
      'Los trabajos permitieron interconectar diferentes puntos de vigilancia y facilitar el transporte de señales de video hacia los puntos de concentración y monitoreo.',
    ],
    solutions: [
      'Enlaces de fibra óptica.',
      'Radioenlaces inalámbricos.',
      'Interconexión de cámaras IP.',
      'Infraestructura de comunicaciones.',
      'Integración de puntos de videovigilancia.',
    ],
    image: '/images/caso-redes.webp',
    imageAlt: 'Ilustración de rack de comunicaciones y red de fibra óptica',
    icon: 'network',
  },
  {
    slug: 'sistemas-de-videovigilancia-y-alarmas-para-viviendas',
    title: 'Sistemas de videovigilancia y alarmas para viviendas',
    sector: 'Residencial',
    summary: [
      'Implementación de soluciones de seguridad electrónica para viviendas, integrando cámaras IP con analítica inteligente y sistemas de alarma de intrusión.',
      'Las instalaciones incorporaron tecnologías de detección de personas y vehículos, así como dispositivos de protección para reforzar la seguridad de los inmuebles.',
    ],
    solutions: [
      'Cámaras IP.',
      'Analítica inteligente de video.',
      'Detección de personas y vehículos.',
      'Sensores de movimiento.',
      'Sistemas de alarma de intrusión.',
      'Supervisión remota.',
    ],
    icon: 'home',
  },
  {
    slug: 'implementacion-de-cercos-electricos-de-seguridad-perimetral',
    title: 'Implementación de cercos eléctricos de seguridad perimetral',
    sector: 'Residencial e institucional',
    summary: [
      'Implementación de sistemas de protección perimetral mediante cercos eléctricos de seguridad para viviendas e instalaciones educativas.',
      'Los trabajos comprendieron la instalación de infraestructura de protección perimetral y componentes del sistema de electrificación, orientados a reforzar la seguridad y prevenir intentos de intrusión.',
    ],
    solutions: [
      'Instalación de cercos eléctricos.',
      'Montaje de soportes y aisladores.',
      'Instalación de energizadores.',
      'Implementación de componentes de protección perimetral.',
      'Verificación del funcionamiento del sistema.',
    ],
    icon: 'fence',
  },
];

/** Sectores con experiencia, según Proyectos.txt */
export const sectorExperience: { name: string; description: string; icon: string }[] = [
  {
    name: 'Agroindustria',
    description:
      'Videovigilancia, alarmas de intrusión, videoverificación y mantenimiento de sistemas de seguridad.',
    icon: 'leaf',
  },
  {
    name: 'Retail',
    description:
      'Cámaras IP, sistemas de alarmas y detección de incendios para establecimientos comerciales.',
    icon: 'store',
  },
  {
    name: 'Corporativo',
    description:
      'Sistemas de videovigilancia, alarmas de intrusión y soluciones de seguridad para ambientes empresariales.',
    icon: 'building',
  },
  {
    name: 'Residencial',
    description:
      'Cámaras inteligentes, sistemas de alarma y protección perimetral mediante cercos eléctricos.',
    icon: 'home',
  },
  {
    name: 'Educación',
    description:
      'Soluciones de videovigilancia y protección perimetral para instalaciones educativas.',
    icon: 'graduation',
  },
  {
    name: 'Infraestructura tecnológica',
    description:
      'Interconexión de sistemas de seguridad mediante fibra óptica y radioenlaces.',
    icon: 'network',
  },
];

export const sectors = [...new Set(projects.map((project) => project.sector))];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
