// Vercel Edge Middleware (Web Standard APIs) — localized SEO meta injection for crawlers & ?lang=fr|es|ar|en
export const config = {
  matcher: ['/((?!assets/|brand/|team/|og/|api/|.*\\..*).*)'],
};

type SupportedLang = 'ar' | 'en' | 'fr' | 'es';

interface SeoMetaEntry {
  title: string;
  description: string;
}

interface RouteSeoTable {
  ogImage: string;
  locales: Record<SupportedLang, SeoMetaEntry>;
}

const SITE_ORIGIN = 'https://zeky-workspace-by-viaara-tech.vercel.app';

const OG_LOCALE_BY_LANG: Record<SupportedLang, string> = {
  ar: 'ar_EG',
  en: 'en_US',
  fr: 'fr_FR',
  es: 'es_ES',
};

const ROUTE_SEO: Record<string, RouteSeoTable> = {
  '/': {
    ogImage: '/og/home.svg',
    locales: {
      en: {
        title: 'Viaara Tech — Field Teams & Operations Management Platform for All Sectors',
        description:
          'An all-in-one operations platform for managing tasks, approvals, team communication, and live performance metrics across 10 sectors.',
      },
      ar: {
        title: 'Viaara Tech — منصة إدارة فرق العمل والعمليات الميدانية لجميع القطاعات',
        description:
          'جرّب منصة فيارا تك تفاعلياً عبر 10 قطاعات أعمال في مصر: العقارات، الكافيهات، العيادات، الصالونات، المطاعم، المدارس، الفنادق، الصيانة، شركات التأمين، والبنوك.',
      },
      fr: {
        title:
          'Viaara Tech — Plateforme de gestion des équipes terrain et des opérations pour tous les secteurs',
        description:
          "Découvrez des démos interactives en direct de notre application d'espace de travail dans 10 secteurs : immobilier, cafés, cliniques, salons, restaurants, écoles, hôtels, maintenance, compagnies d'assurance et banques.",
      },
      es: {
        title:
          'Viaara Tech — Plataforma de gestión de equipos de campo y operaciones para todos los sectores',
        description:
          'Explora demos interactivas en vivo de nuestra aplicación de espacio de trabajo en 10 sectores: inmobiliaria, cafeterías, clínicas, salones, restaurantes, escuelas, hoteles, mantenimiento, compañías de seguros y bancos.',
      },
    },
  },
  '/real-estate': {
    ogImage: '/og/real-estate.svg',
    locales: {
      en: {
        title: 'Viaara Tech — Real Estate Sales & Handover Operations Demo',
        description:
          'Interactive operations workspace for real estate sales, villa handovers, site inspections, and client follow-up.',
      },
      ar: {
        title: 'فيارا تك — منصة إدارة المبيعات والتسليمات العقارية',
        description:
          'تجربة تفاعلية لمنصة تشغيل فرق المبيعات العقارية، تسليم الفيلات، معاينة المواقع، ومتابعة العملاء لحظياً.',
      },
      fr: {
        title: 'Viaara Tech — Démo Gestion des Ventes & Livraisons Immobilières',
        description:
          'Espace de travail interactif pour les ventes immobilières, livraisons de villas, inspections de chantier et suivi client.',
      },
      es: {
        title: 'Viaara Tech — Demo de Ventas Inmobiliarias y Entregas',
        description:
          'Espacio operativo interactivo para ventas inmobiliarias, entrega de villas, inspecciones de obra y atención al cliente.',
      },
    },
  },
  '/cafes': {
    ogImage: '/og/cafes.svg',
    locales: {
      en: {
        title: 'Viaara Tech — Cafés & Coffee Chains Operations Demo',
        description:
          'Daily operations workspace for coffee chains: HACCP & FIFO audits, espresso calibration, e-store fulfillment, and corporate orders.',
      },
      ar: {
        title: 'فيارا تك — منصة تشغيل المقاهي وسلاسل القهوة',
        description:
          'نظام تشغيل يومي لفروع القهوة: قوائم HACCP وFIFO، معايرة ماكينات الإسبريسو، طلبات المتجر الإلكتروني، وتوريدات الشركات.',
      },
      fr: {
        title: 'Viaara Tech — Démo Opérations Cafés & Chaînes de Café',
        description:
          'Espace opérationnel quotidien pour chaînes de café : audits HACCP et FIFO, calibrage espresso, boutique en ligne et commandes B2B.',
      },
      es: {
        title: 'Viaara Tech — Demo de Operaciones para Cafeterías y Cadenas',
        description:
          'Operación diaria para cadenas de café: auditorías HACCP y FIFO, calibración de espresso, tienda en línea y pedidos B2B.',
      },
    },
  },
  '/clinics': {
    ogImage: '/og/clinics.svg',
    locales: {
      en: {
        title: 'Viaara Tech — Hospitals & Clinic Chains Operations Demo',
        description:
          'Daily clinical operations for sterilization, infection control, lab turnaround, and patient follow-up across branches.',
      },
      ar: {
        title: 'فيارا تك — منصة تشغيل المستشفيات وسلاسل العيادات',
        description:
          'إدارة يومية لفرق التمريض ومكافحة العدوى والمعامل ومتابعة المرضى عبر فروع العيادات في مصر.',
      },
      fr: {
        title: 'Viaara Tech — Démo Opérations Hôpitaux & Cliniques',
        description:
          'Opérations cliniques quotidiennes pour stérilisation, prévention des infections, délais de laboratoire et suivi patient multi-sites.',
      },
      es: {
        title: 'Viaara Tech — Demo de Operaciones para Hospitales y Clínicas',
        description:
          'Operación clínica diaria para esterilización, control de infecciones, tiempos de laboratorio y seguimiento por sucursal.',
      },
    },
  },
  '/salons': {
    ogImage: '/og/salons.svg',
    locales: {
      en: {
        title: 'Viaara Tech — Women’s Salons & Beauty Centers Operations Demo',
        description:
          'Streamline client confirmations, hair & skincare stock, tool sanitization, and stylist schedules across salon branches.',
      },
      ar: {
        title: 'فيارا تك — منصة إدارة الصالونات النسائية ومراكز التجميل',
        description:
          'نظم حجوزات العميلات، جرد صبغات ومنتجات العناية، تعقيم الأدوات، وجداول خبيرات التجميل عبر فروعك.',
      },
      fr: {
        title: 'Viaara Tech — Démo Gestion des Salons de Beauté & Spas',
        description:
          'Organisez les confirmations clients, stocks de soins capillaires, désinfection des outils et plannings de spécialistes.',
      },
      es: {
        title: 'Viaara Tech — Demo de Operaciones para Salones de Belleza y Spas',
        description:
          'Organiza confirmaciones de clientas, inventario capilar y facial, desinfección de herramientas y horarios de especialistas.',
      },
    },
  },
  '/restaurants': {
    ogImage: '/og/restaurants.svg',
    locales: {
      en: {
        title: 'Viaara Tech — Restaurants & Cloud Kitchens Operations Demo',
        description:
          'Run kitchen hygiene checks, prep stations, supplier receiving, and food waste tracking across dine-in & cloud kitchens.',
      },
      ar: {
        title: 'فيارا تك — منصة تشغيل المطاعم والمطابخ السحابية',
        description:
          'نظم خطوط تحضير المطبخ، فحص سلامة الغذاء، استلام الموردين، ومراقبة الهدر عبر فروعك والمطابخ السحابية.',
      },
      fr: {
        title: 'Viaara Tech — Démo Opérations Restaurants & Cuisines Cloud',
        description:
          "Pilotez l'hygiène cuisine, la mise en place, la réception fournisseurs et le suivi du gaspillage en salle et dark kitchens.",
      },
      es: {
        title: 'Viaara Tech — Demo para Restaurantes y Cocinas Ocultas',
        description:
          'Controla higiene en cocina, estaciones de preparación, recepción de proveedores y merma en salón y dark kitchens.',
      },
    },
  },
  '/schools': {
    ogImage: '/og/schools.svg',
    locales: {
      en: {
        title: 'Viaara Tech — Schools & Training Centers Operations Demo',
        description:
          'Coordinate student admissions, attendance alerts, parent follow-up, exam prep, and campus facility requests.',
      },
      ar: {
        title: 'فيارا تك — منصة تشغيل المدارس ومراكز التدريب',
        description:
          'تنسيق ملفات القبول، غياب الطلاب، تواصل أولياء الأمور، لجان الامتحانات، وطلبات الصيانة المدرسية.',
      },
      fr: {
        title: 'Viaara Tech — Démo Gestion Écoles & Centres de Formation',
        description:
          "Coordonnez inscriptions, alertes d'assiduité, échanges avec les parents, préparation d'examens et maintenance du campus.",
      },
      es: {
        title: 'Viaara Tech — Demo para Escuelas y Centros de Formación',
        description:
          'Coordina admisiones, asistencia, contacto con padres, exámenes y solicitudes de mantenimiento escolar.',
      },
    },
  },
  '/hotels': {
    ogImage: '/og/hotels.svg',
    locales: {
      en: {
        title: 'Viaara Tech — Hotels & Resorts Operations Demo',
        description:
          'Instant sync between Front Desk, Housekeeping, Engineering, and Guest Services across Egyptian resorts.',
      },
      ar: {
        title: 'فيارا تك — منصة تشغيل الفنادق والمنتجعات السياحية',
        description:
          'تنسيق فوري بين الاستقبال والإشراف الداخلي Housekeeping والصيانة وتنفيذ طلبات النزلاء في فنادق مصر.',
      },
      fr: {
        title: 'Viaara Tech — Démo Opérations Hôtels & Complexes Touristiques',
        description:
          'Synchronisation instantanée entre Réception, Housekeeping, Maintenance et Conciergerie dans vos hôtels.',
      },
      es: {
        title: 'Viaara Tech — Demo de Operaciones para Hoteles y Resorts',
        description:
          'Sincronización instantánea entre Recepción, Housekeeping, Ingeniería y Atención al Huésped en resorts y hoteles.',
      },
    },
  },
  '/facility-management': {
    ogImage: '/og/facility-management.svg',
    locales: {
      en: {
        title: 'Viaara Tech — Facility & Maintenance Companies Operations Demo',
        description:
          'Dispatch work orders, track field visits, manage spare parts, and enforce SLA compliance across commercial sites.',
      },
      ar: {
        title: 'فيارا تك — منصة إدارة المرافق والصيانة الميدانية SLA',
        description:
          'توزيع أوامر الشغل للمهندسين والفنيين، تتبع الزيارات الميدانية، صرف قطع الغيار، وضمان الالتزام بعقود الصيانة SLA.',
      },
      fr: {
        title: 'Viaara Tech — Démo Facility Management & Maintenance SLA',
        description:
          "Répartissez les bons d'intervention, suivez les visites terrain, gérez les pièces et garantissez le respect des SLA.",
      },
      es: {
        title: 'Viaara Tech — Demo de Mantenimiento y Gestión de Instalaciones SLA',
        description:
          'Asigna órdenes de trabajo, sigue visitas en campo, gestiona repuestos y asegura el cumplimiento de contratos SLA.',
      },
    },
  },
  '/insurance': {
    ogImage: '/og/insurance.svg',
    locales: {
      en: {
        title: 'Viaara Tech — Insurance Companies Operations Demo',
        description:
          'Streamline insurance claims processing, field loss inspections, policy renewals, and policyholder complaint resolution across branches.',
      },
      ar: {
        title: 'فيارا تك — منصة تشغيل شركات التأمين وإدارة المطالبات',
        description:
          'تنظيم معالجة المطالبات، المعاينات الميدانية، تجديد الوثائق الجماعية والفردية، ومتابعة شكاوى العملاء عبر فروع التأمين.',
      },
      fr: {
        title: "Viaara Tech — Démo Opérations Compagnies d'assurance",
        description:
          'Fluidifiez gestion des sinistres, expertises sur site, renouvellements de polices et traitement des réclamations assurés.',
      },
      es: {
        title: 'Viaara Tech — Demo de Operaciones para Compañías de Seguros',
        description:
          'Agiliza siniestros, peritajes en campo, renovaciones de pólizas y resolución de quejas de asegurados por sucursal.',
      },
    },
  },
  '/banks': {
    ogImage: '/og/banks.svg',
    locales: {
      en: {
        title: 'Viaara Tech — Banks Operations Demo',
        description:
          'Coordinate branch account onboarding, loan document review, ATM field maintenance, customer complaints, and daily branch checklists.',
      },
      ar: {
        title: 'فيارا تك — منصة تشغيل البنوك وإدارة الفروع',
        description:
          'تنظيم فتح حسابات العملاء، مراجعة مستندات التمويل، صيانة أجهزة ATM، إغلاق الشكاوى، ومهام الامتثال اليومية عبر الفروع.',
      },
      fr: {
        title: 'Viaara Tech — Démo Opérations Banques & Agences',
        description:
          "Coordonnez ouvertures de comptes, revue de dossiers de crédit, maintenance des DAB, réclamations et contrôles d'agence.",
      },
      es: {
        title: 'Viaara Tech — Demo de Operaciones para Bancos y Sucursales',
        description:
          'Coordina apertura de cuentas, revisión de expedientes de crédito, mantenimiento de cajeros ATM, quejas y rutinas de sucursal.',
      },
    },
  },
};

function isSupportedLang(value: string | null | undefined): value is SupportedLang {
  return value === 'ar' || value === 'en' || value === 'fr' || value === 'es';
}

function resolveLangFromRequest(url: URL, acceptLanguageHeader: string | null): SupportedLang {
  const queryLang = url.searchParams.get('lang')?.toLowerCase();
  if (isSupportedLang(queryLang)) {
    return queryLang;
  }

  if (acceptLanguageHeader) {
    const candidates = acceptLanguageHeader.split(',');
    for (const part of candidates) {
      const code = part.trim().split(';')[0]?.toLowerCase().split('-')[0];
      if (isSupportedLang(code)) {
        return code;
      }
    }
  }

  return 'en';
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceMetaContent(
  html: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
): string {
  const escapedContent = escapeHtmlAttr(content);
  const pattern = new RegExp(
    `(<meta\\b[^>]*\\b${attrName}=["']${attrValue}["'][^>]*\\bcontent=["'])[^"']*(["'][^>]*>)`,
    'i'
  );
  if (pattern.test(html)) {
    return html.replace(pattern, `$1${escapedContent}$2`);
  }
  const reversePattern = new RegExp(
    `(<meta\\b[^>]*\\bcontent=["'])[^"']*(["'][^>]*\\b${attrName}=["']${attrValue}["'][^>]*>)`,
    'i'
  );
  if (reversePattern.test(html)) {
    return html.replace(reversePattern, `$1${escapedContent}$2`);
  }
  return html.replace(
    /<\/head>/i,
    `    <meta ${attrName}="${attrValue}" content="${escapedContent}" />\n  </head>`
  );
}

export default async function middleware(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const normalizedPath =
    url.pathname.length > 1 && url.pathname.endsWith('/')
      ? url.pathname.slice(0, -1)
      : url.pathname;

  if (normalizedPath === '/insurance-banking') {
    return Response.redirect(`${url.origin}/insurance${url.search}`, 301);
  }

  const lang = resolveLangFromRequest(url, request.headers.get('accept-language'));
  const routeEntry = ROUTE_SEO[normalizedPath] || ROUTE_SEO['/'];
  const seo = routeEntry.locales[lang];
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const ogLocale = OG_LOCALE_BY_LANG[lang];
  const canonicalPath = ROUTE_SEO[normalizedPath] ? normalizedPath : '/';
  const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}?lang=${lang}`;
  const fullImageUrl = `${SITE_ORIGIN}${routeEntry.ogImage}`;

  const upstream = await fetch(request);
  const contentType = upstream.headers.get('content-type') || '';
  if (!upstream.ok || !contentType.includes('text/html')) {
    return upstream;
  }

  let html = await upstream.text();

  // Set <html lang="..." dir="...">
  html = html.replace(/<html\b([^>]*)>/i, (_match, attrs: string) => {
    let updated = attrs
      .replace(/\s+lang=["'][^"']*["']/i, '')
      .replace(/\s+dir=["'][^"']*["']/i, '');
    return `<html lang="${lang}" dir="${dir}"${updated}>`;
  });

  // Update <title> and OG/Twitter tags
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(seo.title)}</title>`);
  html = replaceMetaContent(html, 'name', 'description', seo.description);
  html = replaceMetaContent(html, 'property', 'og:title', seo.title);
  html = replaceMetaContent(html, 'property', 'og:description', seo.description);
  html = replaceMetaContent(html, 'property', 'og:locale', ogLocale);
  html = replaceMetaContent(html, 'property', 'og:url', canonicalUrl);
  html = replaceMetaContent(html, 'property', 'og:image', fullImageUrl);
  html = replaceMetaContent(html, 'name', 'twitter:title', seo.title);
  html = replaceMetaContent(html, 'name', 'twitter:description', seo.description);
  html = replaceMetaContent(html, 'name', 'twitter:image', fullImageUrl);

  // Replace canonical + hreflang alternate links
  html = html
    .replace(/\s*<link\b[^>]*rel=["']canonical["'][^>]*>\s*/gi, '\n')
    .replace(/\s*<link\b[^>]*rel=["']alternate["'][^>]*hreflang=["'][^"']*["'][^>]*>\s*/gi, '\n');

  const alternateTags = [
    `    <link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `    <link rel="alternate" hreflang="ar" href="${escapeHtmlAttr(`${SITE_ORIGIN}${canonicalPath}?lang=ar`)}" />`,
    `    <link rel="alternate" hreflang="en" href="${escapeHtmlAttr(`${SITE_ORIGIN}${canonicalPath}?lang=en`)}" />`,
    `    <link rel="alternate" hreflang="fr" href="${escapeHtmlAttr(`${SITE_ORIGIN}${canonicalPath}?lang=fr`)}" />`,
    `    <link rel="alternate" hreflang="es" href="${escapeHtmlAttr(`${SITE_ORIGIN}${canonicalPath}?lang=es`)}" />`,
    `    <link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(`${SITE_ORIGIN}${canonicalPath}?lang=en`)}" />`,
  ].join('\n');

  html = html.replace(/<\/head>/i, `${alternateTags}\n  </head>`);

  const headers = new Headers(upstream.headers);
  headers.delete('content-length');
  headers.set('content-type', 'text/html; charset=utf-8');
  const existingVary = headers.get('vary');
  if (!existingVary) {
    headers.set('vary', 'Accept-Language');
  } else if (!existingVary.toLowerCase().includes('accept-language')) {
    headers.set('vary', `${existingVary}, Accept-Language`);
  }

  return new Response(html, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers,
  });
}
