import { useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { getPrimaryImage, SparePart } from '../data/catalog';
import { useI18n } from '../i18n/I18nContext';
import { useRouter } from '../router';

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function upsertJsonLd(payload: Record<string, unknown>): void {
  let script = document.getElementById('carmagic-ld-json') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'carmagic-ld-json';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

export function SeoHead() {
  const { lang, t } = useI18n();
  const { pathname } = useRouter();
  const { products } = useStore();

  useEffect(() => {
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${pathname || '/'}`;
    const isAdminRoute = pathname.startsWith('/admin');

    let title = t.meta.title;
    let description = t.meta.description;
    let ogImage = `${origin}/src/assets/images/hero_carmagic_parts_1795612904852.jpg`;
    let activePart: SparePart | undefined;

    if (pathname === '/catalog') {
      title = `${t.catalog.sectionTitle} | CarMagic`;
      description = t.catalog.sectionSub;
    } else if (pathname === '/brands') {
      title = `${t.brandsPage.title} | CarMagic`;
      description = t.brandsPage.subtitle;
    } else if (pathname === '/categories') {
      title = `${t.categoriesPage.title} | CarMagic`;
      description = t.categoriesPage.subtitle;
    } else if (pathname === '/vin-search') {
      title = `${t.vinPage.title} | CarMagic`;
      description = t.vinPage.subtitle;
    } else if (pathname === '/about') {
      title = `${t.aboutPage.title} | CarMagic`;
      description = t.aboutPage.subtitle;
    } else if (pathname === '/contact') {
      title = `${t.contactPage.title} | CarMagic`;
      description = t.contactPage.subtitle;
    } else if (pathname === '/privacy') {
      title = `${t.privacyPage.title} | CarMagic`;
      description = t.privacyPage.intro;
    } else if (isAdminRoute) {
      title = `${t.admin.dashboardTitle} | CarMagic`;
      description = t.admin.dashboardSub;
    } else if (pathname.startsWith('/parts/')) {
      const partId = decodeURIComponent(pathname.slice('/parts/'.length));
      activePart = products.find((p) => p.id === partId);
      if (activePart) {
        const partName = activePart.name[lang] || activePart.name.hy;
        title = `${partName} (${activePart.sku}) | CarMagic`;
        description =
          activePart.shortDescription?.[lang] ||
          `${activePart.manufacturer} · SKU: ${activePart.sku} · OEM: ${activePart.oemNumber}`;
        const rawImg = getPrimaryImage(activePart);
        ogImage = rawImg.startsWith('http') || rawImg.startsWith('data:') ? rawImg : `${origin}${rawImg}`;
      }
    }

    document.documentElement.lang = lang;
    document.title = title;

    upsertCanonical(canonicalUrl);
    upsertMeta('name', 'description', description.slice(0, 160));
    upsertMeta('name', 'robots', isAdminRoute ? 'noindex, nofollow' : 'index, follow');

    upsertMeta('property', 'og:type', activePart ? 'product' : 'website');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description.slice(0, 200));
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', 'CarMagic');
    upsertMeta('property', 'og:locale', lang === 'hy' ? 'hy_AM' : lang === 'ru' ? 'ru_RU' : 'en_US');
    upsertMeta('property', 'og:image', ogImage);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description.slice(0, 200));
    upsertMeta('name', 'twitter:image', ogImage);

    if (activePart) {
      // Zero-price Schema.org Product metadata
      upsertJsonLd({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: activePart.name[lang] || activePart.name.hy,
        description:
          activePart.fullDescription?.[lang] || activePart.shortDescription?.[lang] || description,
        sku: activePart.sku,
        mpn: activePart.oemNumber,
        category: t.categories[activePart.category],
        brand: {
          '@type': 'Brand',
          name: activePart.manufacturer,
        },
        image: ogImage,
        url: canonicalUrl,
      });
    } else {
      upsertJsonLd({
        '@context': 'https://schema.org',
        '@type': 'AutoPartsStore',
        name: 'CarMagic',
        description: t.meta.description,
        url: origin,
        areaServed: {
          '@type': 'Country',
          name: 'Armenia',
        },
        availableLanguage: ['hy', 'ru', 'en'],
      });
    }
  }, [lang, pathname, products, t]);

  return null;
}
