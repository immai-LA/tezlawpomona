import Link from "next/link";
import {
  enabledPracticeAreas,
  enabledSocialLinks,
  hoursLine,
  localePath,
  phoneLabel,
  siteConfig,
  type Locale,
} from "@/config/siteConfig";
import { pick, tx, ui } from "@/content/copy";
import { Logo } from "./Logo";

export function Footer({ locale }: { locale: Locale }) {
  const areas = enabledPracticeAreas();
  const social = enabledSocialLinks();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-line bg-navy text-stone">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-4 lg:px-6">
        <div className="lg:col-span-1">
          <div className="rounded-sm bg-stone p-3 inline-block">
            <Logo locale={locale} />
          </div>
          <p className="mt-4 text-sm leading-6 text-stone/80">
            {siteConfig.pomonaOffice.fullAddress}
          </p>
          <p className="mt-2 text-sm text-stone/80">
            {pick(locale, "Phone", "电话", "Teléfono")}: {phoneLabel(locale)}
          </p>
          <p className="mt-1 text-sm">
            <a className="underline" href={`mailto:${siteConfig.contact.emailPrimary}`}>
              {siteConfig.contact.emailPrimary}
            </a>
          </p>
        </div>

        <div>
          <h2 className="font-serif text-lg">{tx(locale, ui.nav.practice)}</h2>
          <ul className="mt-3 space-y-2 text-sm text-stone/80">
            {areas.map((area) => (
              <li key={area.id}>
                <Link
                  href={`${localePath(locale, "/practice-areas/")}#${area.slug}`}
                  className="hover:text-white"
                >
                  {area.title[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-serif text-lg">
            {pick(locale, "Contact", "联系", "Contacto")}
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-stone/80">
            <li>{hoursLine(locale)}</li>
            <li>{siteConfig.pomonaOffice.hours.closedDays[locale]}</li>
            <li>{siteConfig.pomonaOffice.hours.appointmentNote[locale]}</li>
            <li>WeChat: {siteConfig.contact.wechatId}</li>
            <li>
              <a href={siteConfig.contact.telegramUrl} className="underline">
                Telegram
              </a>
            </li>
            <li>
              <a href={siteConfig.contact.messengerUrl} className="underline">
                Messenger
              </a>
            </li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            {social.map((link) => (
              <a key={link.id} href={link.url} className="underline" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </div>
          <p className="mt-3 text-xs leading-5 text-stone/70">
            {siteConfig.pendingNotes.social[locale]}
          </p>
        </div>

        <div>
          <details className="text-sm text-stone/80">
            <summary className="cursor-pointer font-serif text-lg text-stone">
              {tx(locale, ui.footer.sister)}
            </summary>
            <p className="mt-2 text-xs">{tx(locale, ui.footer.sisterNote)}</p>
            <ul className="mt-3 space-y-3">
              {siteConfig.sisterOffices.map((office) => (
                <li key={office.id}>
                  <div className="text-stone">{office.name[locale]}</div>
                  <div>{office.address}</div>
                  {office.note && <div>{office.note[locale]}</div>}
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl space-y-3 px-4 py-8 text-xs leading-6 text-stone/75 lg:px-6">
          <p className="font-medium tracking-wide text-amber-bright">
            {tx(locale, ui.footer.advertising)}
          </p>
          <p>
            {pick(
              locale,
              `Responsible attorney: ${siteConfig.attorney.name} (State Bar #${siteConfig.attorney.barNumber}), ${siteConfig.brand.legalName}, ${siteConfig.pomonaOffice.fullAddress}`,
              `负责律师：${siteConfig.attorney.name}（加州律师协会编号 ${siteConfig.attorney.barNumber}），${siteConfig.brand.legalName}，${siteConfig.pomonaOffice.fullAddress}`,
              `${siteConfig.brand.legalName} — ${siteConfig.attorney.name}, licenciado activo del Colegio de Abogados de California, n.º ${siteConfig.attorney.barNumber}, ${siteConfig.pomonaOffice.fullAddress}`,
            )}
          </p>
          {/* Confirm exact B&P §6157.5 wording with JJ Zhang before public launch. */}
          <p>
            {pick(locale, ui.footer.licenseeEn, ui.footer.licenseeZh, ui.footer.licenseeEs)}
          </p>
          <p>{tx(locale, ui.footer.languages)}</p>
          <p>{tx(locale, ui.footer.zara)}</p>
          <p>{tx(locale, ui.footer.general)}</p>
          <p>{tx(locale, ui.footer.tradeName)}</p>
          <p>
            © {year} {siteConfig.brand.legalName}. {tx(locale, ui.footer.rights)}
          </p>
        </div>
      </div>
    </footer>
  );
}
