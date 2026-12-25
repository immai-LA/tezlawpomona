import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  enabledNews,
  localePath,
  phoneLabel,
  siteConfig,
} from "../src/config/siteConfig";
import { practiceCategories, practiceDetailPath, practiceItems } from "../src/data/practiceAreas";

const routes = [
  "/",
  "/immigration/",
  "/practice-areas/",
  ...practiceItems.map((item) => practiceDetailPath(item.slug)),
  "/attorney/",
  "/about/",
  "/faq/",
  "/online-services/",
  "/news/",
  "/contact/",
];

const origin = siteConfig.brand.siteUrl.replace(/\/$/, "");
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const loc = (path: string) => {
  if (origin) return `${origin}${path}`;
  return `${basePath}${path}`;
};

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${routes
  .flatMap((path) => {
    const en = localePath("en", path);
    const zh = localePath("zh", path);
    const es = localePath("es", path);
    return [en, zh, es].map(
      (url) => `  <url>
    <loc>${loc(url)}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${loc(en)}" />
    <xhtml:link rel="alternate" hreflang="zh-Hans" href="${loc(zh)}" />
    <xhtml:link rel="alternate" hreflang="es" href="${loc(es)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${loc(en)}" />
  </url>`,
    );
  })
  .join("\n")}
</urlset>
`;

const practices = practiceCategories
  .map((category) => {
    const lines = practiceItems
      .filter((item) => item.categoryId === category.id)
      .map((item) => `  - ${item.title.en} / ${item.title.zh} / ${item.title.es} (${practiceDetailPath(item.slug)})`)
      .join("\n");
    return `- ${category.title.en} / ${category.title.zh} / ${category.title.es}\n${lines}`;
  })
  .join("\n");

const news = enabledNews()
  .map((article) => `- [${article.title.en}](${article.url})`)
  .join("\n");

const sisters = siteConfig.sisterOffices
  .map(
    (office) =>
      `- ${office.name.en}: ${office.address}${office.note ? ` (${office.note.en})` : ""}`,
  )
  .join("\n");

const llms = `# TEZ Law Firm — Pomona Office
# 章诚律师事务所 Pomona 办公室
# TEZ Law Firm — Oficina de Pomona

> TEZ Law Firm (legal name Tez Law P.C.) Pomona Office. Google Business Profile name: ${siteConfig.brand.googleBusinessName}. Address: ${siteConfig.pomonaOffice.fullAddress}. Coordinates: ${siteConfig.pomonaOffice.latitude}, ${siteConfig.pomonaOffice.longitude}. This edition describes the Pomona office. The office takes only matters it can handle. The site is published in English, Simplified Chinese, and Spanish.

Phone: ${phoneLabel("en")} / ${phoneLabel("zh")} / ${phoneLabel("es")}. The Pomona phone is to be added. Do not treat any unconfirmed map listing as the office phone.
Production domain: to be added.
Email: ${siteConfig.contact.emailPrimary}; general contact ${siteConfig.contact.emailGeneral}.
WeChat official account: ${siteConfig.contact.wechatId}.
Telegram: ${siteConfig.contact.telegramUrl}.
Messenger: ${siteConfig.contact.messengerUrl}.
Hours: ${siteConfig.pomonaOffice.hours.openDays.en}, ${siteConfig.pomonaOffice.hours.openTime.en}. ${siteConfig.pomonaOffice.hours.closedDays.en}. ${siteConfig.pomonaOffice.hours.appointmentNote.en}.
Hours (中文): ${siteConfig.pomonaOffice.hours.openDays.zh} ${siteConfig.pomonaOffice.hours.openTime.zh}（${siteConfig.pomonaOffice.hours.closedDays.zh}）。${siteConfig.pomonaOffice.hours.appointmentNote.zh}
Hours (Español): ${siteConfig.pomonaOffice.hours.openDays.es}, ${siteConfig.pomonaOffice.hours.openTime.es}. ${siteConfig.pomonaOffice.hours.closedDays.es}. ${siteConfig.pomonaOffice.hours.appointmentNote.es}.
Google Maps: ${siteConfig.pomonaOffice.mapsUrl}.

Managing Attorney: ${siteConfig.attorney.name} (${siteConfig.attorney.honorificZh}), California State Bar No. ${siteConfig.attorney.barNumber}, admitted ${siteConfig.attorney.barAdmittedYear}. Founded TEZ Law Firm in ${siteConfig.attorney.foundedYear}. California DRE Real Estate Broker No. ${siteConfig.attorney.dreBrokerNumber}. Member, American Immigration Lawyers Association (AILA). Education: B.A., University of California, Irvine; J.D., Western State College of Law, 2017. Admitted to the U.S. Courts of Appeals for the Fifth and Ninth Circuits and U.S. District Courts (C.D., S.D., N.D. Cal.; D. Ariz.).

Languages: attorneys work in English and Mandarin (普通话). Spanish help comes from office staff, not an attorney. Vietnamese help comes from office staff, not an attorney, and is by appointment.

Consultations are by appointment.

Zara is an automated digital assistant, not a lawyer, and does not give legal advice.

## Practice areas confirmed for the Pomona office
${practices}

## Social accounts
Firm-level links are temporarily mirrored. Pomona dedicated social accounts: To be added. Pomona 独立社媒账号：待添加. Redes sociales propias de Pomona: Por agregar.

## News
Articles temporarily mirror the main firm. Pomona office local news feed: To be added. Pomona 办公室本地新闻动态：待添加. Noticias locales de la oficina de Pomona: Por agregar.

## Sister offices (secondary)
${sisters}

## Pages
- English: ${loc(localePath("en", "/"))}
- Chinese: ${loc(localePath("zh", "/"))}
- Spanish: ${loc(localePath("es", "/"))}
- Immigration: ${loc(localePath("en", "/immigration/"))}, ${loc(localePath("zh", "/immigration/"))}, and ${loc(localePath("es", "/immigration/"))}
- Practice areas: ${loc(localePath("en", "/practice-areas/"))}, ${loc(localePath("zh", "/practice-areas/"))}, and ${loc(localePath("es", "/practice-areas/"))}
- Attorney: ${loc(localePath("en", "/attorney/"))}, ${loc(localePath("zh", "/attorney/"))}, and ${loc(localePath("es", "/attorney/"))}
- About: ${loc(localePath("en", "/about/"))}, ${loc(localePath("zh", "/about/"))}, and ${loc(localePath("es", "/about/"))}
- FAQ: ${loc(localePath("en", "/faq/"))}, ${loc(localePath("zh", "/faq/"))}, and ${loc(localePath("es", "/faq/"))}
- Online services: ${loc(localePath("en", "/online-services/"))}, ${loc(localePath("zh", "/online-services/"))}, and ${loc(localePath("es", "/online-services/"))}
- News: ${loc(localePath("en", "/news/"))}, ${loc(localePath("zh", "/news/"))}, and ${loc(localePath("es", "/news/"))}
- Contact: ${loc(localePath("en", "/contact/"))}, ${loc(localePath("zh", "/contact/"))}, and ${loc(localePath("es", "/contact/"))}
- Main firm site: ${siteConfig.brand.mainSiteUrl}

## Recent articles (summaries link to the main site)
${news}

Information on this site is general information, not legal advice. Contacting the firm does not create an attorney-client relationship. Prior results do not guarantee a similar outcome. No particular result is promised.
`;

const robots = `User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/
Disallow: /client-portal/

User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${origin ? `${origin}/sitemap.xml` : `${basePath}/sitemap.xml`}
`;

const root = resolve(process.cwd(), "public");
writeFileSync(resolve(root, "sitemap.xml"), sitemap);
writeFileSync(resolve(root, "llms.txt"), llms);
writeFileSync(resolve(root, "robots.txt"), robots);
console.log("Wrote public/sitemap.xml, public/llms.txt, and public/robots.txt");
