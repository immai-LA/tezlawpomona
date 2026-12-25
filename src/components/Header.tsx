"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { localePath, switchLocalePath, type Locale } from "@/config/siteConfig";
import { tx, ui } from "@/content/copy";
import { stripBasePath } from "@/lib/basePath";
import { Logo } from "./Logo";

const links = [
  { path: "/", key: "home" as const },
  { path: "/practice-areas/", key: "practice" as const },
  { path: "/attorney/", key: "attorney" as const },
  { path: "/online-services/", key: "online" as const },
  { path: "/news/", key: "news" as const },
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

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-stone/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 lg:px-6">
        <Link href={localePath(locale, "/")} className="min-w-0 shrink" onClick={() => setOpen(false)}>
          <Logo locale={locale} />
        </Link>

        <nav className="hidden items-center gap-4 whitespace-nowrap text-sm text-slate lg:flex">
          {links.map((link) => (
            <Link key={link.path} href={localePath(locale, link.path)} className="hover:text-amber">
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
      <div className="border-t border-line/80 px-4 py-2 lg:hidden">
        <LanguageSwitcher locale={locale} pathname={pathname} />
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
