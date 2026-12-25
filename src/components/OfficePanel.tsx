import {
  hoursLine,
  phoneLabel,
  siteConfig,
  type Locale,
} from "@/config/siteConfig";
import { pick, tx, ui } from "@/content/copy";
import { CopyButton } from "./CopyButton";

export function OfficePanel({ locale }: { locale: Locale }) {
  const office = siteConfig.pomonaOffice;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-sm border border-line bg-white p-6">
        <p className="text-xs uppercase tracking-[0.18em] text-amber">
          {siteConfig.brand.googleBusinessName}
        </p>
        <h3 className="mt-2 font-serif text-2xl text-navy">
          {office.fullAddress}
        </h3>
        <dl className="mt-5 space-y-3 text-sm leading-6">
          <div>
            <dt className="text-muted">{pick(locale, "Hours", "办公时间", "Horario")}</dt>
            <dd>
              {hoursLine(locale)}
              <br />
              {office.hours.closedDays[locale]}
              <br />
              {office.hours.appointmentNote[locale]}
            </dd>
          </div>
          <div>
            <dt className="text-muted">{pick(locale, "Phone", "电话", "Teléfono")}</dt>
            <dd>{phoneLabel(locale)}</dd>
          </div>
          <div>
            <dt className="text-muted">{pick(locale, "Email", "邮箱", "Correo")}</dt>
            <dd>
              <a className="underline" href={`mailto:${siteConfig.contact.emailPrimary}`}>
                {siteConfig.contact.emailPrimary}
              </a>
              <br />
              <a className="underline" href={`mailto:${siteConfig.contact.emailGeneral}`}>
                {siteConfig.contact.emailGeneral}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-muted">WeChat</dt>
            <dd className="flex flex-wrap items-center gap-2">
              <span>{siteConfig.contact.wechatId}</span>
              <CopyButton
                value={siteConfig.contact.wechatId}
                label={tx(locale, ui.common.copy)}
                copiedLabel={tx(locale, ui.common.copied)}
              />
            </dd>
          </div>
          <div>
            <dt className="text-muted">{pick(locale, "Coordinates", "坐标", "Coordenadas")}</dt>
            <dd>
              {office.latitude}, {office.longitude}
            </dd>
          </div>
        </dl>
        <a
          href={office.mapsUrl}
          className="mt-5 inline-flex text-sm text-amber underline"
          rel="noreferrer"
        >
          {tx(locale, ui.common.openMaps)}
        </a>
      </div>

      <div className="overflow-hidden rounded-sm border border-line bg-white">
        <iframe
          title={pick(locale, "Pomona office map", "Pomona 办公室地图", "Mapa de la oficina de Pomona")}
          src={office.mapsEmbedUrl}
          className="h-80 w-full border-0 lg:h-full min-h-80"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="border-t border-line p-4 text-sm text-muted">
          {pick(
            locale,
            "If the map does not load, use the Google Maps link.",
            "如地图未能加载，请使用上方 Google 地图链接。",
            "Si el mapa no carga, use el enlace de Google Maps.",
          )}
        </div>
      </div>
    </div>
  );
}
