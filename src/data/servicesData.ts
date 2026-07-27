import { ServiceItem } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'desarrollo-web',
    title: 'Desarrollo Web & Landing Pages',
    shortDesc: 'Sitios web modernos, ultrarrápidos y optimizados para convertir visitantes en clientes reales.',
    fullDesc: 'Diseñamos y desarrollamos sitios corporativos y páginas de aterrizaje (Landing Pages) con arquitectura moderna en React/Vite, garantizando tiempos de carga inferiores a 1 segundo, diseño responsive y máximo rendimiento SEO.',
    iconName: 'Layout',
    badge: 'MÁS SOLICITADO',
    category: 'web',
    priceStart: '$180 USD / $180.000 ARS',
    deliveryTime: '5 a 10 días',
    features: [
      'Diseño 100% exclusivo adaptado a tu marca',
      'Optimización de carga ultrarrápida (Core Web Vitals)',
      'Formulario integrado directo a tu WhatsApp y Email',
      'Integración con Redes Sociales y Google Maps',
      'Certificado de Seguridad SSL e Instalación de Dominio'
    ],
    deliverables: [
      'Página Web completa en producción',
      'Panel autoadministrable opcional',
      'Documentación y guía de uso',
      '30 días de soporte técnico post-lanzamiento'
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Framer Motion']
  },
  {
    id: 'tiendas-online',
    title: 'Tiendas Online & E-Commerce',
    shortDesc: 'Vende tus productos 24/7 con pasarelas de pago integradas y carrito interactivo.',
    fullDesc: 'Construimos tiendas virtuales de alta conversión con catálogos dinámicos, pasarelas de pago automatizadas (Mercado Pago, Stripe, Transferencia bancaria), gestión de envíos y cálculo de stock.',
    iconName: 'ShoppingBag',
    badge: 'ALTA CONVERSIÓN',
    category: 'ecommerce',
    priceStart: '$320 USD / $320.000 ARS',
    deliveryTime: '10 a 20 días',
    features: [
      'Catálogo ilimitado de productos con variantes (talle, color)',
      'Carrito de compras fluido con checkout simplificado',
      'Integración directa con Mercado Pago y WhatsApp Business',
      'Buscador instantáneo y filtros avanzados',
      'Optimización para compras desde teléfonos móviles'
    ],
    deliverables: [
      'E-Commerce totalmente operativo con pasarela de pagos',
      'Carga inicial de catálogo de productos',
      'Capacitación para gestionar pedidos y stock',
      'Soporte post-lanzamiento'
    ],
    techStack: ['React', 'Node.js', 'MercadoPago API', 'Tailwind', 'Database Sync']
  },
  {
    id: 'diseno-uiux',
    title: 'Diseño UI/UX & Rediseño Web',
    shortDesc: 'Transformamos sitios anticuados en experiencias visuales de clase mundial.',
    fullDesc: 'Elevamos la imagen de tu empresa mediante un rediseño UI/UX completo. Evaluamos la navegación, arquitectura de información y jerarquía visual para maximizar el engagement de los usuarios.',
    iconName: 'Palette',
    badge: 'PROTOTIPADO 3D/2D',
    category: 'design',
    priceStart: '$150 USD / $150.000 ARS',
    deliveryTime: '4 a 8 días',
    features: [
      'Auditoría y análisis de usabilidad del sitio actual',
      'Wireframes e interfaz gráfica moderna en Figma',
      'Sistema de diseño unificado (tipografías, paleta, botones)',
      'Animaciones y transiciones de microinteracción',
      'Exportación lista para código'
    ],
    deliverables: [
      'Archivos de diseño Figma interactivos',
      'Prototipo navegable',
      'Guía de estilos de marca'
    ],
    techStack: ['Figma', 'Adobe Creative Cloud', 'Design Systems', 'Prototyping']
  },
  {
    id: 'seo-speed',
    title: 'Optimización SEO & Velocidad',
    shortDesc: 'Posiciona en los primeros lugares de Google y acelera el tiempo de respuesta de tu web.',
    fullDesc: 'Mejoramos el SEO On-Page y la velocidad técnica de tu sitio para que aparezcas cuando tus clientes buscan tus servicios en Google. Minimizamos el tiempo de carga a menos de 1 segundo.',
    iconName: 'Zap',
    badge: 'SCORE 95+ GOOGLE',
    category: 'seo',
    priceStart: '$120 USD / $120.000 ARS',
    deliveryTime: '3 a 6 días',
    features: [
      'Auditoría completa de Google PageSpeed e Insights',
      'Optimización de imágenes WebP, compresión y lazy loading',
      'Sitemap XML, Robots.txt y Google Search Console',
      'Meta etiquetas OpenGraph para compartir en WhatsApp/redes',
      'Optimización de código JS/CSS y minificación'
    ],
    deliverables: [
      'Informe detallado de antes y después con puntuación PageSpeed',
      'Indexación verificada en Google',
      'Configuración de Google Analytics 4'
    ],
    techStack: ['Google Search Console', 'Lighthouse', 'GA4', 'Schema.org']
  },
  {
    id: 'sistemas-custom',
    title: 'Sistemas & Web Apps a Medida',
    shortDesc: 'Plataformas web personalizadas, paneles de administración, CRM y turneros online.',
    fullDesc: 'Desarrollamos aplicaciones web complejas adaptadas a la operativa interna de tu negocio: sistemas de reservas de turnos, paneles de control, portales de clientes y automatización de procesos.',
    iconName: 'Code2',
    badge: 'A MEDIDA',
    category: 'app',
    priceStart: '$450 USD / $450.000 ARS',
    deliveryTime: '15 a 30 días',
    features: [
      'Autenticación de usuarios segura (Email, Google)',
      'Base de datos en la nube de alta disponibilidad',
      'Paneles con métricas y gráficos interactivos',
      'Notificaciones por correo y WhatsApp automatizadas',
      'API RESTful para integración con otros sistemas'
    ],
    deliverables: [
      'Aplicación Web a medida desplegada en servidor en la nube',
      'Documentación técnica y manual de usuario',
      'Soporte técnico y mantenimiento continuo'
    ],
    techStack: ['React', 'Express.js', 'PostgreSQL / Firebase', 'Tailwind', 'Recharts']
  },
  {
    id: 'mantenimiento-soporte',
    title: 'Mantenimiento & Soporte Prioritario',
    shortDesc: 'Manten tu web siempre segura, actualizada y funcionando sin interrupciones.',
    fullDesc: 'Tranquilidad total para tu presencia digital. Nos encargamos del hosting, copias de seguridad periódicas, renovación de certificados SSL y actualizaciones continuas de contenido.',
    iconName: 'ShieldCheck',
    badge: '24/7 MONITORING',
    category: 'maintenance',
    priceStart: '$40 USD/mes / $40.000 ARS',
    deliveryTime: 'Planes Mensuales',
    features: [
      'Copias de seguridad semanales automáticas',
      'Monitoreo de uptime y seguridad contra caídas',
      'Actualización mensual de textos, imágenes y noticias',
      'Soporte directo vía WhatsApp prioritario en minutos',
      'Gestión de renovaciones de dominio y hosting'
    ],
    deliverables: [
      'Reporte mensual de rendimiento y visitas',
      'Actualizaciones solicitadas aplicadas en menos de 24hs'
    ],
    techStack: ['Cloudflare', 'SSL', 'Uptime Monitor', 'Backup Systems']
  }
];
