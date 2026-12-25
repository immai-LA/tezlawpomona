"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  hoursLine,
  localePath,
  phoneLabel,
  siteConfig,
  switchLocalePath,
  type Locale,
} from "@/config/siteConfig";
import { practiceCategories } from "@/data/practiceAreas";
import { pick, tx, ui } from "@/content/copy";
import { stripBasePath } from "@/lib/basePath";
import { Logo } from "./Logo";

export function Footer({ locale }: { locale: Locale }) {
  const pathname = stripBasePath(usePathname() || "/");
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-line bg-navy text-stone">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-4 lg:px-6">
        <div>
          <div className="inline-block rounded-sm bg-stone p-3">
            <Logo locale={locale} />
          </div>
          <p className="mt-4 text-sm leading-6 text-stone/80">{siteConfig.pomonaOffice.ctaAddress}</p>
          <p className="mt-2 text-sm text-stone/80">{hoursLine(locale)}</p>
          <p className="text-sm text-stone/80">{siteConfig.pomonaOffice.hours.closedDays[locale]}</p>
          <p className="mt-2 text-sm text-stone/80">
            {pick(locale, "Phone", "电话", "Teléfono")}: {phoneLabel(locale)}
          </p>
        </div>
        <div>
          <h2 className="font-serif text-lg">{tx(locale, ui.nav.practice)}</h2>
          <ul className="mt-3 space-y-2 text-sm text-stone/80">
            {practiceCategories.map((category) => (
              <li key={category.id}>
                <Link
                  href={`${localePath(locale, "/practice-areas/")}#${category.id}`}
                  className="hover:text-white"
                >
                  {category.title[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-serif text-lg">{pick(locale, "Visit", "来访", "Visita")}</h2>
          <ul className="mt-3 space-y-2 text-sm text-stone/80">
            <li>
              <Link href={localePath(locale, "/attorney/")} className="hover:text-white">
                {tx(locale, ui.nav.attorney)}
              </Link>
            </li>
            <li>
              <Link href={localePath(locale, "/contact/")} className="hover:text-white">
                {tx(locale, ui.nav.contact)}
              </Link>
            </li>
            <li>
              <a href={siteConfig.pomonaOffice.mapsUrl} className="hover:text-white" rel="noreferrer">
                {tx(locale, ui.common.openMaps)}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-serif text-lg">{pick(locale, "Language", "语言", "Idioma")}</h2>
          <div className="mt-3 flex gap-3 text-sm">
            {(["en", "zh", "es"] as Locale[]).map((item) => (
              <Link key={item} href={switchLocalePath(item, pathname)} className="hover:text-white">
                {item === "en" ? "EN" : item === "zh" ? "中文" : "ES"}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl space-y-3 px-4 py-8 text-xs leading-6 text-stone/75 lg:px-6">
          <p className="font-medium tracking-wide text-amber-bright">{tx(locale, ui.footer.advertising)}</p>
          <p>
            {pick(
              locale,
              "Attorney advertising. General information only, not legal advice. Prior results do not guarantee a similar outcome.",
              "律师广告。仅供一般参考，不构成法律意见。过往结果不保证类似结果。",
              "Publicidad de abogados. Solo información general, no asesoría legal. Los resultados anteriores no garantizan un resultado similar.",
            )}
          </p>
          <p>{tx(locale, ui.footer.zara)}</p>
          <p>
            © {year} {siteConfig.brand.legalName}. {tx(locale, ui.footer.rights)}
          </p>
        </div>
      </div>
    </footer>
  );
}
