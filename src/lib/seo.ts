import type { Metadata } from "next";
import {
  enabledPracticeAreas,
  localePath,
  siteConfig,
  type Locale,
} from "@/config/siteConfig";
import { allFaqItems } from "@/content/faqs";
import { withBasePath } from "@/lib/basePath";

export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const canonical = localePath(locale, path);
  const en = localePath("en", path);
  const zh = localePath("zh", path);
  const es = localePath("es", path);
  const origin = siteConfig.brand.siteUrl.replace(/\/$/, "");
  const abs = (p: string) => (origin ? `${origin}${p}` : withBasePath(p));

  return {
    title,
    description,
    alternates: {
      canonical: abs(canonical),
      languages: {
        en: abs(en),
        "zh-Hans": abs(zh),
        es: abs(es),
        "x-default": abs(en),
      },
    },
    openGraph: {
      title,
      description,
      locale: locale === "zh" ? "zh_CN" : locale === "es" ? "es_US" : "en_US",
      type: "website",
      siteName:
        locale === "zh"
          ? "章诚律师事务所 Pomona 办公室"
          : locale === "es"
            ? "TEZ Law Firm — Oficina de Pomona"
            : "TEZ Law Firm — Pomona Office",
    },
  };
}

export function legalServiceJsonLd(locale: Locale) {
  const office = siteConfig.pomonaOffice;
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: siteConfig.brand.googleBusinessName,
    legalName: siteConfig.brand.legalName,
    url: siteConfig.brand.siteUrl || undefined,
    email: siteConfig.contact.emailPrimary,
    address: {
      "@type": "PostalAddress",
      streetAddress: office.addressLine,
      addressLocality: office.city,
      addressRegion: office.state,
      postalCode: office.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: office.latitude,
      longitude: office.longitude,
    },
    hasMap: office.mapsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "17:00",
      },
    ],
    areaServed: "Pomona, California",
    availableLanguage: ["English", "Mandarin"],
    knowsLanguage: ["en", "zh"],
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "staffLanguageAssistance",
        value:
          "Spanish and Vietnamese assistance is provided by office staff, not by an attorney. Vietnamese is by appointment.",
      },
    ],
    description:
      locale === "zh"
        ? "章诚律师事务所 Pomona 办公室。律师以英语和普通话执业。西班牙语与越南语协助由办公室工作人员提供，并非律师。电话：待添加。"
        : locale === "es"
          ? "Oficina de Pomona de TEZ Law Firm. Los abogados ejercen en inglés y mandarín. Asistencia en español y vietnamita proporcionada por personal de la oficina (no por un abogado); vietnamita con cita previa. Teléfono: Por agregar."
          : "TEZ Law Firm Pomona Office. Attorneys practice in English and Mandarin. Spanish and Vietnamese assistance is provided by office staff, not an attorney. Phone: To be added.",
    knowsAbout: enabledPracticeAreas().map((area) => area.title[locale]),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: locale === "zh" ? "业务范围" : locale === "es" ? "Áreas de práctica" : "Practice areas",
      itemListElement: enabledPracticeAreas().map((area) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: area.title[locale],
        },
      })),
    },
  };
}

export function attorneyJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Attorney",
    name: siteConfig.attorney.name,
    jobTitle: "Managing Attorney",
    worksFor: {
      "@type": "LegalService",
      name: siteConfig.brand.legalName,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.pomonaOffice.addressLine,
      addressLocality: siteConfig.pomonaOffice.city,
      addressRegion: siteConfig.pomonaOffice.state,
      postalCode: siteConfig.pomonaOffice.zip,
      addressCountry: "US",
    },
    alumniOf: [
      "University of California, Irvine",
      "Western State College of Law",
    ],
    knowsLanguage: ["English", "Mandarin"],
  };
}

export function faqJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqItems().map((item) => ({
      "@type": "Question",
      name: item.question[locale],
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer[locale],
      },
    })),
  };
}
