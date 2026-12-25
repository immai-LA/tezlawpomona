import { practiceItems } from "@/data/practiceAreas";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/config/siteConfig";

export function practiceStaticParams() {
  return practiceItems.map((item) => ({ slug: item.slug }));
}

export function practiceDetailMetadata(locale: Locale, slug: string) {
  const item = practiceItems.find((entry) => entry.slug === slug);
  return pageMetadata({
    locale,
    path: `/practice-areas/${slug}/`,
    title: item ? item.title[locale] : "Practice area",
    description: item ? item.card[locale] : "Practice area detail",
  });
}
