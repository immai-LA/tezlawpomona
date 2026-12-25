import { CopyButton } from "@/components/CopyButton";
import {
  enabledSocialLinks,
  hoursLine,
  phoneLabel,
  siteConfig,
  type Locale,
} from "@/config/siteConfig";
import { pick, tx, ui } from "@/content/copy";

export function ContactGrid({ locale }: { locale: Locale }) {
  const office = siteConfig.pomonaOffice;
  const social = enabledSocialLinks();

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <Card title={pick(locale, "Phone", "电话", "Teléfono")}>
        <p>{phoneLabel(locale)}</p>
      </Card>
      <Card title={pick(locale, "Email", "邮箱", "Correo")}>
        <p>
          <a className="underline" href={`mailto:${siteConfig.contact.emailGeneral}`}>
            {siteConfig.contact.emailGeneral}
          </a>
        </p>
        <p className="mt-2 text-muted">
          {pick(
            locale,
            "Main-firm inbox. Pomona dedicated email: To be added.",
            "事务所主邮箱。Pomona 专用邮箱：待添加。",
            "Bandeja principal de la firma. Correo propio de Pomona: Por agregar.",
          )}
        </p>
      </Card>
      <Card title={pick(locale, "Office address", "办公室地址", "Dirección de la oficina")}>
        <p>{office.ctaAddress}</p>
        <p className="mt-2 text-muted">
          {pick(
            locale,
            "Office signage is posted. Staff greet visitors during business hours.",
            "办公室设有标识。办公时间内有工作人员接待来访。",
            "Hay letrero de la oficina. El personal recibe a los visitantes durante el horario de atención.",
          )}
        </p>
        <a
          href={office.mapsUrl}
          className="mt-4 inline-flex rounded-sm border border-navy px-3 py-2 text-sm text-navy"
          rel="noreferrer"
        >
          {tx(locale, ui.common.openMaps)}
        </a>
      </Card>
      <Card title={pick(locale, "Business hours", "办公时间", "Horario")}>
        <p>{hoursLine(locale)}</p>
        <p>{office.hours.closedDays[locale]}</p>
        <p className="mt-2 text-muted">
          {pick(locale, "By appointment recommended", "建议提前预约", "Se recomienda cita previa")}
        </p>
      </Card>
      <Card title={pick(locale, "Messaging and social channels", "即时通讯与社交媒体", "Mensajería y redes sociales")} className="md:col-span-2">
        <ul className="space-y-2">
          <li className="flex flex-wrap items-center gap-2">
            WeChat: {siteConfig.contact.wechatId}
            <CopyButton
              value={siteConfig.contact.wechatId}
              label={tx(locale, ui.common.copy)}
              copiedLabel={tx(locale, ui.common.copied)}
            />
          </li>
          <li>
            <a className="underline" href={siteConfig.contact.telegramUrl}>
              Telegram
            </a>
          </li>
          <li>
            <a className="underline" href={siteConfig.contact.messengerUrl}>
              Messenger
            </a>
          </li>
          {social
            .filter((link) => ["facebook", "instagram", "linkedin"].includes(link.id))
            .map((link) => (
              <li key={link.id}>
                <a className="underline" href={link.url} rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
        </ul>
        <p className="mt-3 text-muted">{siteConfig.pendingNotes.social[locale]}</p>
      </Card>
    </div>
  );
}

function Card({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-sm border border-line bg-white p-6 ${className}`}>
      <h3 className="font-serif text-2xl text-navy">{title}</h3>
      <div className="mt-3 text-sm leading-7 text-slate">{children}</div>
    </section>
  );
}
