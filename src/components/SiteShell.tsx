import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import type { Locale } from "@/config/siteConfig";

export function SiteShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <>
      <Header locale={locale} />
      <main>{children}</main>
      <Footer locale={locale} />
    </>
  );
}
