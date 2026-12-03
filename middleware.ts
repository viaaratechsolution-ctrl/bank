// Vercel Routing Middleware: localized link-preview meta for /?lang=ar|en|fr|es
export const config = {
  matcher: ['/'],
};

type Lang = 'ar' | 'en' | 'fr' | 'es';

const OG_IMAGE_PATH = '/og/banks.png'; // 1200x630 PNG or JPG (see notes)

const OG_LOCALE: Record<Lang, string> = {
  ar: 'ar_EG',
  en: 'en_US',
  fr: 'fr_FR',
  es: 'es_ES',
};

const SEO: Record<Lang, { title: string; description: string }> = {
  en: {
    title: 'Viaara Tech | Banking Operations Workspace: Live Guided Demo',
    description:
      'Watch a live guided tour of our workspace app in a bank: branch tasks, account opening, ATM maintenance, team chat, and performance, step by step.',
  },
  ar: {
    title: 'Viaara Tech | مساحة عمل عمليات البنوك: جولة تفاعلية موجهة',
    description:
      'شاهد جولة تفاعلية حية لتطبيق مساحة العمل داخل بنك: مهام الفروع، فتح الحسابات، صيانة الـ ATM، محادثة الفريق، ومتابعة الأداء خطوة بخطوة.',
  },
  fr: {
    title: 'Viaara Tech | Espace de travail pour les opérations bancaires : démo guidée en direct',
    description:
      "Suivez une visite guidée en direct de notre application d'espace de travail dans une banque : tâches d'agence, ouverture de comptes, maintenance des DAB, messagerie d'équipe et performance, étape par étape.",
  },
  es: {
    title: 'Viaara Tech | Espacio de trabajo para operaciones bancarias: demo guiada en vivo',
    description:
      'Sigue un recorrido guiado en vivo de nuestra aplicación de espacio de trabajo en un banco: tareas de sucursal, apertura de cuentas, mantenimiento de cajeros, chat de equipo y rendimiento, paso a paso.',
  },
};

function isLang(v: string | null): v is Lang {
  return v === 'ar' || v === 'en' || v === 'fr' || v === 'es';
}

function esc(v: string): string {
  return v
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function setMeta(
  html: string,
  attr: 'name' | 'property',
  key: string,
  content: string
): string {
  const value = esc(content);
  const tag = `<meta ${attr}="${key}" content="${value}" />`;
  const pattern = new RegExp(`<meta\\b[^>]*\\b${attr}=["']${key}["'][^>]*>`, 'i');
  if (pattern.test(html)) {
    return html.replace(pattern, () => tag);
  }
  return html.replace(/<\/head>/i, () => `    ${tag}\n  </head>`);
}

export default async function middleware(request: Request): Promise<Response> {
  const url = new URL(request.url);
  // Always fetch the static file directly. Paths with a dot never match this
  // middleware, so this request cannot loop back into it.
  const indexUrl = new URL('/index.html', url.origin);

  try {
    const langParam = url.searchParams.get('lang')?.toLowerCase() ?? null;
    const upstream = await fetch(indexUrl);

    // No ?lang= (or unsupported): serve the page exactly as it is.
    if (!isLang(langParam) || !upstream.ok) {
      return upstream;
    }

    const lang = langParam;
    const seo = SEO[lang];
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    const pageUrl = `${url.origin}/?lang=${lang}`;
    const imageUrl = `${url.origin}${OG_IMAGE_PATH}`;

    let html = await upstream.text();

    html = html.replace(/<html\b([^>]*)>/i, (_m, attrs: string) => {
      const rest = attrs
        .replace(/\s+lang=["'][^"']*["']/i, '')
        .replace(/\s+dir=["'][^"']*["']/i, '');
      return `<html lang="${lang}" dir="${dir}"${rest}>`;
    });

    html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${esc(seo.title)}</title>`);
    html = setMeta(html, 'name', 'description', seo.description);
    html = setMeta(html, 'property', 'og:type', 'website');
    html = setMeta(html, 'property', 'og:title', seo.title);
    html = setMeta(html, 'property', 'og:description', seo.description);
    html = setMeta(html, 'property', 'og:locale', OG_LOCALE[lang]);
    html = setMeta(html, 'property', 'og:url', pageUrl);
    html = setMeta(html, 'property', 'og:image', imageUrl);
    html = setMeta(html, 'name', 'twitter:card', 'summary_large_image');
    html = setMeta(html, 'name', 'twitter:title', seo.title);
    html = setMeta(html, 'name', 'twitter:description', seo.description);
    html = setMeta(html, 'name', 'twitter:image', imageUrl);

    html = html
      .replace(/\s*<link\b[^>]*rel=["']canonical["'][^>]*>\s*/gi, '\n')
      .replace(/\s*<link\b[^>]*rel=["']alternate["'][^>]*hreflang=[^>]*>\s*/gi, '\n');

    const links = [
      `    <link rel="canonical" href="${esc(pageUrl)}" />`,
      ...(['ar', 'en', 'fr', 'es'] as Lang[]).map(
        (l) => `    <link rel="alternate" hreflang="${l}" href="${esc(`${url.origin}/?lang=${l}`)}" />`
      ),
      `    <link rel="alternate" hreflang="x-default" href="${esc(`${url.origin}/?lang=en`)}" />`,
    ].join('\n');
    html = html.replace(/<\/head>/i, () => `${links}\n  </head>`);

    const headers = new Headers(upstream.headers);
    headers.delete('content-length');
    headers.delete('content-encoding');
    headers.set('content-type', 'text/html; charset=utf-8');
    headers.set('cache-control', 'public, max-age=0, must-revalidate');

    return new Response(html, { status: 200, headers });
  } catch {
    // Never take the site down because of a meta problem.
    return fetch(indexUrl);
  }
}
