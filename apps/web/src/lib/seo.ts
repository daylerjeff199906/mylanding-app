import { professionalIdentity as identity, editorialEntries, getEditorialEntries, getEditorialPath, servicesCopy } from "@platform/content";
import type { EditorialKind } from "@platform/content";
import type { SupportedLocale } from "@platform/types";

type PageRoute = {
  key: "home" | "projects" | "contact" | "manifesto" | "services" | "initiatives" | "articles" | "detail";
  es: string; en?: string; schemaType: string; ogType: string;
  labels?: { es: string; en: string }; kind?: EditorialKind;
};

// Canonical routes are generated from the same bilingual content as the static pages.
export const pageRoutes: readonly PageRoute[] = [
  { key: "home", es: "/", en: "/en", schemaType: "ProfilePage", ogType: "profile" },
  { key: "projects", es: "/proyectos", en: "/en/work", schemaType: "CollectionPage", ogType: "website", kind: "professional" },
  { key: "services", es: "/servicios", en: "/en/services", schemaType: "WebPage", ogType: "website" },
  { key: "initiatives", es: "/iniciativas", en: "/en/initiatives", schemaType: "CollectionPage", ogType: "website", kind: "initiative" },
  { key: "articles", es: "/articulos", en: "/en/articles", schemaType: "CollectionPage", ogType: "website", kind: "article" },
  { key: "contact", es: "/contacto", en: "/en/contact", schemaType: "ContactPage", ogType: "website" },
  { key: "manifesto", es: "/manifiesto", schemaType: "WebPage", ogType: "article" },
  ...editorialEntries.map((entry): PageRoute => ({
    key: "detail",
    es: getEditorialPath(entry.kind, entry.es.slug, "es"),
    en: getEditorialPath(entry.kind, entry.en.slug, "en"),
    schemaType: "WebPage", ogType: "article", kind: entry.kind,
    labels: { es: entry.es.title, en: entry.en.title },
  })),
];

export const legacyRoutes: Record<string, string> = {
  "/en/contacto": "/en/contact",
  "/en/proyectos": "/en/work"
};

export const normalizePath = (path: string) => path.replace(/\/+$/, "") || "/";
export const absoluteUrl = (path: string) => new URL(path, identity.origin).href;

export function getPageSeo(pathname: string) {
  const normalized = normalizePath(pathname);
  const path = legacyRoutes[normalized] ?? normalized;
  const route = pageRoutes.find((page) => page.es === path || page.en === path);
  const alternates = route?.en
    ? [{ lang: "es", path: route.es }, { lang: "en", path: route.en }, { lang: "x-default", path: route.es }]
    : [];

  return { path, canonical: absoluteUrl(path), route, alternates };
}

export function getLanguageOptions(pathname: string): { code: SupportedLocale; url: string }[] {
  const { route } = getPageSeo(pathname);
  if (!route) return [{ code: "es", url: "/" }, { code: "en", url: "/en" }];
  return route.en
    ? [{ code: "es", url: route.es }, { code: "en", url: route.en }]
    : [{ code: "es", url: route.es }];
}

interface SchemaOptions {
  pathname: string;
  locale: SupportedLocale;
  title: string;
  description: string;
}

export function getStructuredData({ pathname, locale, title, description }: SchemaOptions) {
  const { canonical, route } = getPageSeo(pathname);
  const en = locale === "en";
  const personId = `${identity.origin}/#person`;
  const websiteId = `${identity.origin}/#website`;
  const pageId = `${canonical}#webpage`;
  const schema: Record<string, unknown>[] = [
    {
      "@type": "Person",
      "@id": personId,
      name: identity.name,
      givenName: identity.givenName,
      familyName: identity.familyName,
      alternateName: identity.aliases,
      url: absoluteUrl("/"),
      image: absoluteUrl(identity.portrait),
      jobTitle: en ? "Software Developer & Frontend Architect" : "Desarrollador de software y arquitecto frontend",
      description: en
        ? "Software developer based in Iquitos, Peru, focused on web applications, frontend architecture and digital products."
        : "Desarrollador de software en Iquitos, Loreto, Perú, especializado en aplicaciones web, arquitectura frontend y productos digitales.",
      email: identity.email,
      telephone: identity.phone,
      workLocation: {
        "@type": "Place",
        name: identity.location[locale],
        address: {
          "@type": "PostalAddress",
          addressLocality: identity.city,
          addressRegion: identity.region,
          addressCountry: identity.countryCode
        }
      },
      sameAs: Object.values(identity.profiles),
      memberOf: { "@type": "Organization", name: "Selva Stack", url: "https://www.selvastack.org.pe/es" },
      affiliation: { "@type": "Organization", name: "MedMind", url: "https://medmind.com.pe/" },
      knowsAbout: [
        "Software Development", "Frontend Architecture", "TypeScript", "React",
        "Next.js", "Astro", "UX/UI Design", "Healthcare Informatics", "Amazonian Biodiversity Informatics", "Technical Leadership", "Civic Technology"
      ],
      alumniOf: {
        "@type": "EducationalOrganization",
        name: identity.education.name,
        url: identity.education.url
      }
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: absoluteUrl("/"),
      name: identity.brandName,
      alternateName: ["JEFF Santos", "josesantos.site"],
      publisher: { "@id": personId },
      inLanguage: ["es", "en"]
    },
    {
      "@type": route?.schemaType ?? "WebPage",
      "@id": pageId,
      url: canonical,
      name: title,
      description,
      inLanguage: locale,
      isPartOf: { "@id": websiteId },
      ...(route?.key === "home" ? { mainEntity: { "@id": personId } } : { about: { "@id": personId } }),
      ...(route && route.key !== "home" ? { breadcrumb: { "@id": `${canonical}#breadcrumb` } } : {})
    }
  ];

  if (route && route.key !== "home") {
    const pageNames: Record<string, string> = {
      projects: en ? "Professional experience" : "Experiencia profesional",
      services: en ? "Services" : "Servicios",
      initiatives: en ? "Initiatives" : "Iniciativas",
      articles: en ? "Articles" : "Artículos",
      contact: en ? "Contact" : "Contacto",
      manifesto: "Manifiesto"
    };
    const breadcrumbItems = [
      { "@type": "ListItem", position: 1, name: en ? "Home" : "Inicio", item: absoluteUrl(en ? "/en" : "/") }
    ];
    if (route.key === "detail" && route.kind) {
      const archiveKey = route.kind === "professional" ? "projects" : route.kind === "initiative" ? "initiatives" : "articles";
      breadcrumbItems.push({ "@type": "ListItem", position: 2, name: pageNames[archiveKey], item: absoluteUrl(getEditorialPath(route.kind, "", locale)) });
    }
    breadcrumbItems.push({ "@type": "ListItem", position: breadcrumbItems.length + 1, name: route.labels?.[locale] ?? pageNames[route.key] ?? title, item: canonical });
    schema.push({ "@type": "BreadcrumbList", "@id": `${canonical}#breadcrumb`, itemListElement: breadcrumbItems });
  }
  if (route?.key === "manifesto" || route?.key === "detail") {
    schema.push({
      "@type": "Article",
      "@id": `${canonical}#article`,
      headline: route.labels?.[locale] ?? "Antes de hacer, hay que entender.",
      description,
      author: { "@id": personId },
      publisher: { "@id": personId },
      mainEntityOfPage: { "@id": pageId },
      inLanguage: locale
    });
  }
  if (route?.key === "services") {
    for (const service of servicesCopy[locale].services) {
      schema.push({
        "@type": "Service", "@id": canonical + "#" + service.id,
        name: service.title, description: service.description,
        serviceType: service.title, provider: { "@id": personId },
        areaServed: [
          { "@type": "City", name: "Iquitos", containedInPlace: { "@type": "AdministrativeArea", name: "Loreto" } },
          { "@type": "Country", name: "Perú" }
        ],
        url: canonical + "#" + service.id
      });
    }
  }
  if (route?.schemaType === "CollectionPage" && route.kind) {
    schema.push({
      "@type": "ItemList", "@id": canonical + "#items",
      itemListElement: getEditorialEntries(locale, route.kind).map((entry, index) => ({
        "@type": "ListItem", position: index + 1, name: entry.title,
        url: absoluteUrl(getEditorialPath(entry.kind, entry.slug, locale))
      }))
    });
  }

  return { "@context": "https://schema.org", "@graph": schema };
}

export function getSitemapUrls() {
  return pageRoutes.flatMap((route) => route.en ? [route.es, route.en] : [route.es]).map(absoluteUrl);
}
