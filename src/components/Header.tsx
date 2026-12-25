"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  enabledPracticeAreas,
  localePath,
  switchLocalePath,
  type Locale,
} from "@/config/siteConfig";
import { tx, ui } from "@/content/copy";
import { stripBasePath } from "@/lib/basePath";
import { Logo } from "./Logo";

const links = [
  { path: "/practice-areas/", key: "practice" as const },
  { path: "/immigration/", key: "immigration" as const },
  { path: "/online-services/", key: "online" as const },
  { path: "/news/", key: "news" as const },
  { path: "/about/", key: "about" as const },
  { path: "/faq/", key: "faq" as const },
  { path: "/contact/", key: "contact" as const },
];

const languages: { locale: Locale; label: string; hrefLang: string }[] = [
  { locale: "en", label: "EN", hrefLang: "en" },
  { locale: "zh", label: "中文", hrefLang: "zh-Hans" },
  { locale: "es", label: "ES", hrefLang: "es" },
];

function LanguageSwitcher({
  locale,
  pathname,
}: {
  locale: Locale;
  pathname: string;
}) {
  return (
    <div className="flex shrink-0 items-center gap-1 whitespace-nowrap text-xs tracking-wide text-navy">
      {languages.map((item, index) => (
        <span key={item.locale} className="flex items-center gap-1">
          {index > 0 && <span className="text-line">|</span>}
          {item.locale === locale ? (
            <span className="px-1 py-1 font-medium" aria-current="true">
              {item.label}
            </span>
          ) : (
            <Link
              href={switchLocalePath(item.locale, pathname)}
              className="rounded-sm px-1 py-1 hover:text-amber"
              hrefLang={item.hrefLang}
            >
              {item.label}
            </Link>
          )}
        </span>
      ))}
    </div>
  );
}

export function Header({ locale }: { locale: Locale }) {
  const pathname = stripBasePath(usePathname() || "/");
  const [open, setOpen] = useState(false);
  const [practiceOpen, setPracticeOpen] = useState(false);
  const areas = enabledPracticeAreas();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-stone/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
      <div className="flex items-center justify-between gap-3 py-3">
        <Link href={localePath(locale, "/")} className="min-w-0 shrink" onClick={() => setOpen(false)}>
          <Logo locale={locale} />
        </Link>

        <nav className="hidden items-center gap-3 whitespace-nowrap text-sm text-slate lg:flex xl:gap-5">
          <div
            className="relative"
            onMouseEnter={() => setPracticeOpen(true)}
            onMouseLeave={() => setPracticeOpen(false)}
          >
            <Link
              href={localePath(locale, "/practice-areas/")}
              className="hover:text-amber"
            >
              {tx(locale, ui.nav.practice)}
            </Link>
            {practiceOpen && (
              <div className="absolute left-0 top-full z-50 mt-2 w-72 rounded-sm border border-line bg-white p-2 shadow-sm">
                {areas.map((area) => (
                  <Link
                    key={area.id}
                    href={`${localePath(locale, "/practice-areas/")}#${area.slug}`}
                    className="block rounded-sm px-3 py-2 text-sm hover:bg-stone-2"
                  >
                    {area.title[locale]}
                  </Link>
                ))}
              </div>
            )}
          </div>
          {links.slice(1).map((link) => (
            <Link
              key={link.path}
              href={localePath(locale, link.path)}
              className="hover:text-amber"
            >
              {tx(locale, ui.nav[link.key])}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden lg:block">
            <LanguageSwitcher locale={locale} pathname={pathname} />
          </div>
          <Link
            href={localePath(locale, "/contact/")}
            className="hidden shrink-0 whitespace-nowrap rounded-sm bg-amber px-3 py-2 text-sm text-white hover:bg-amber-bright sm:inline-flex"
          >
            {tx(locale, ui.nav.book)}
          </Link>
          <button
            type="button"
            className="shrink-0 whitespace-nowrap rounded-sm border border-line px-2.5 py-1.5 text-sm lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
          >
            {open ? tx(locale, ui.nav.close) : tx(locale, ui.nav.menu)}
          </button>
        </div>
      </div>
      <div className="flex justify-start border-t border-line/80 py-2 lg:hidden">
        <LanguageSwitcher locale={locale} pathname={pathname} />
      </div>
      </div>

      {open && (
        <div className="border-t border-line bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3 text-sm">
            {links.map((link) => (
              <Link
                key={link.path}
                href={localePath(locale, link.path)}
                onClick={() => setOpen(false)}
              >
                {tx(locale, ui.nav[link.key])}
              </Link>
            ))}
            <Link
              href={localePath(locale, "/contact/")}
              className="mt-1 inline-flex w-fit rounded-sm bg-amber px-3 py-2 text-white"
              onClick={() => setOpen(false)}
            >
              {tx(locale, ui.nav.book)}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
