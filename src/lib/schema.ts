// Dados estruturados (schema.org, JSON-LD) do site. Não mexem no aspeto das páginas.
import type { Language } from "./i18n";
import { homeData } from "../data/home";
import { houseData } from "../data/houses";

export const SITE = "https://vigias.pt";
export const LOGO = "https://criealgo.pro/vigias/vigiaslogo1.png";
export const HREFLANG: Record<Language, string> = { pt: "pt-PT", es: "es-ES", en: "en" };
export const OG_LOCALE: Record<Language, string> = { pt: "pt_PT", es: "es_ES", en: "en_GB" };
export const DEFAULT_IMAGE = "https://www.vigias.pt/fotos/CASA_GAIO/Vigias-LCQ_164.jpg";

const HOUSE_IDS = ["casa-sol", "casa-gaio", "casa-cal", "casa-feto", "casa-ocre"];
const housesPath: Record<Language, string> = { pt: "/pt/casas/", es: "/es/casas/", en: "/en/houses/" };

const orgDescription: Record<Language, string> = {
  pt: "Cinco casas privadas, cada uma com piscina própria, no Parque Natural da Serra de São Mamede, Alto Alentejo, perto de Marvão e Castelo de Vide.",
  es: "Cinco casas privadas, cada una con piscina propia, en el Parque Natural de la Sierra de São Mamede, Alto Alentejo, cerca de Marvão y Castelo de Vide.",
  en: "Five private houses, each with its own pool, in the Serra de São Mamede Natural Park, Northern Alentejo, close to Marvão and Castelo de Vide.",
};

export function organization(lang: Language) {
  return {
    "@type": ["Organization", "LodgingBusiness"],
    "@id": `${SITE}/#organization`,
    name: "Vigias",
    alternateName: "As Vigias | Eternal Landscapes",
    url: `${SITE}/`,
    logo: LOGO,
    image: [DEFAULT_IMAGE, "https://www.vigias.pt/fotos/CASA_OCRE/CASA_OCRE00_MilkyWay_photography.jpg"],
    description: orgDescription[lang],
    email: "info@vigias.pt",
    address: { "@type": "PostalAddress", addressRegion: "Portalegre", addressCountry: "PT" },
    geo: { "@type": "GeoCoordinates", latitude: 39.3657722, longitude: -7.4238882 },
    hasMap: "https://maps.google.com/maps?q=39.3657722,-7.4238882",
    checkinTime: "16:00",
    checkoutTime: "11:00",
    numberOfRooms: 5,
    petsAllowed: false,
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: lang === "en" ? "Private pool in every house" : lang === "es" ? "Piscina privada en cada casa" : "Piscina privada em cada casa", value: true },
      { "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: lang === "en" ? "Fully equipped kitchen" : lang === "es" ? "Cocina equipada" : "Cozinha equipada", value: true },
      { "@type": "LocationFeatureSpecification", name: lang === "en" ? "Natural park setting" : lang === "es" ? "Dentro de un parque natural" : "Dentro de um parque natural", value: true },
    ],
    containsPlace: HOUSE_IDS.map((id) => ({ "@id": `${SITE}${housesPath[lang]}${id}/#house` })),
    potentialAction: {
      "@type": "ReserveAction",
      target: `${SITE}${lang === "en" ? "/en/book/" : `/${lang}/reservas/`}`,
    },
    sameAs: [
      "https://www.instagram.com/_vigias_/",
      "https://www.youtube.com/@vigias_pt",
      "https://pt.pinterest.com/vigias_pt/",
    ],
    knowsLanguage: ["pt", "es", "en"],
  };
}

export function website(lang: Language) {
  return {
    "@type": "WebSite",
    "@id": `${SITE}/#website`,
    url: `${SITE}/`,
    name: "Vigias",
    inLanguage: ["pt-PT", "es-ES", "en"],
    publisher: { "@id": `${SITE}/#organization` },
  };
}

export function faqPage(items: { q: string; a: string }[], url: string, lang: Language) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    inLanguage: HREFLANG[lang],
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

function firstNumber(s: string) {
  const m = String(s || "").match(/\d+/);
  return m ? Number(m[0]) : undefined;
}

export function houseSchema(lang: Language, id: string) {
  const house = (houseData as any)[lang]?.[id] || (houseData as any).pt?.[id];
  if (!house) return null;
  const url = `${SITE}${housesPath[lang]}${id}/`;
  const ficha: { label: string; value: string }[] = house.fichaTecnica || [];
  const capacity = firstNumber(ficha[0]?.value || house.capacity);
  return {
    "@type": ["House", "Accommodation"],
    "@id": `${url}#house`,
    name: house.h1,
    description: [house.h2, ...(house.paragraphs || [])].filter(Boolean).join(" "),
    url,
    image: [...(house.images || []), ...(house.galleryImages || [])].slice(0, 8),
    occupancy: capacity ? { "@type": "QuantitativeValue", maxValue: capacity, unitText: "guests" } : undefined,
    amenityFeature: ficha.map((f) => ({ "@type": "LocationFeatureSpecification", name: f.label, value: f.value })),
    containedInPlace: { "@id": `${SITE}/#organization` },
    geo: { "@type": "GeoCoordinates", latitude: 39.3657722, longitude: -7.4238882 },
    petsAllowed: false,
  };
}

export function housesList(lang: Language) {
  return {
    "@type": "ItemList",
    "@id": `${SITE}${housesPath[lang]}#list`,
    itemListElement: HOUSE_IDS.map((id, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE}${housesPath[lang]}${id}/`,
      name: (houseData as any)[lang]?.[id]?.h1 || id,
    })),
  };
}

export function homeFaq(lang: Language) {
  const items = (homeData as any)[lang]?.faq?.items || [];
  return items.length ? faqPage(items, `${SITE}/${lang}/`, lang) : null;
}

const crumbNames: Record<string, Record<Language, string>> = {
  casas: { pt: "Casas", es: "Casas", en: "Houses" },
  houses: { pt: "Casas", es: "Casas", en: "Houses" },
  envolvente: { pt: "Envolvente", es: "Entorno", en: "Surroundings" },
  entorno: { pt: "Envolvente", es: "Entorno", en: "Surroundings" },
  surroundings: { pt: "Envolvente", es: "Entorno", en: "Surroundings" },
  vigias: { pt: "Vigias", es: "Vigias", en: "About" },
  about: { pt: "Vigias", es: "Vigias", en: "About" },
  experiencias: { pt: "Experiências", es: "Experiencias", en: "Experiences" },
  experiences: { pt: "Experiências", es: "Experiencias", en: "Experiences" },
  reservas: { pt: "Reservas", es: "Reservas", en: "Book" },
  book: { pt: "Reservas", es: "Reservas", en: "Book" },
  contacto: { pt: "Contacto", es: "Contacto", en: "Contact" },
  contact: { pt: "Contacto", es: "Contacto", en: "Contact" },
  blog: { pt: "Blog", es: "Blog", en: "Blog" },
};

export function breadcrumbs(lang: Language, pathname: string, lastName: string) {
  const parts = pathname.split("/").filter(Boolean).slice(1);
  const home = { pt: "Início", es: "Inicio", en: "Home" }[lang];
  const items: { name: string; item: string }[] = [{ name: home, item: `${SITE}/${lang}/` }];
  let acc = `/${lang}/`;
  parts.forEach((p, i) => {
    acc += `${p}/`;
    const last = i === parts.length - 1;
    items.push({ name: last ? lastName : crumbNames[p]?.[lang] || p, item: `${SITE}${acc}` });
  });
  if (items.length < 2) return null;
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: x.item })),
  };
}
