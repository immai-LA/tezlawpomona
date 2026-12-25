"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  enabledOnlineCategories,
  localePath,
  type Locale,
} from "@/config/siteConfig";
import { pick } from "@/content/copy";

export function OnlineServicesView({ locale }: { locale: Locale }) {
  const categories = enabledOnlineCategories();
  const [active, setActive] = useState(categories[0]?.id ?? "");
  const current = useMemo(
    () => categories.find((category) => category.id === active) ?? categories[0],
    [active, categories],
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 lg:px-6">
      <h1 className="font-serif text-4xl text-navy">
        {pick(locale, "Online services (flat fee)", "在线服务（固定费用）", "Servicios en línea (tarifa fija)")}
      </h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">
        {pick(
          locale,
          "Fees are taken from the firm’s public online-services page. Government, court, and county fees are separate. This site does not run a payment checkout. “Start online” opens the contact page so the office can confirm intake. Spanish and Vietnamese help comes from staff, not an attorney; Vietnamese is by appointment.",
          "费用来自章诚律师事务所主站公开的在线服务页。政府、法院与县费用另计。本站不提供付款结账；“开始在线办理”会打开联系页，由办公室确认是否受理。西班牙语与越南语协助由工作人员提供，并非律师；越南语需预约。",
          "Las tarifas se toman de la página pública de servicios en línea de la firma. Las tarifas del gobierno, del tribunal y del condado son aparte. Este sitio no procesa pagos. “Comenzar en línea” abre la página de contacto para que la oficina confirme la admisión. Asistencia en español y vietnamita proporcionada por personal de la oficina (no por un abogado); vietnamita con cita previa.",
        )}
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setActive(category.id)}
            className={`rounded-sm border px-3 py-2 text-sm ${
              current?.id === category.id
                ? "border-amber bg-amber text-white"
                : "border-line bg-white text-navy"
            }`}
          >
            {category.title[locale]}
          </button>
        ))}
      </div>

      {current && (
        <section className="mt-8 rounded-sm border border-line bg-white p-6">
          <h2 className="font-serif text-2xl text-navy">{current.title[locale]}</h2>
          <p className="mt-2 text-sm leading-7 text-muted">{current.intro[locale]}</p>
          <ul className="mt-6 divide-y divide-line">
            {current.services.map((service) => (
              <li
                key={service.id}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm text-navy">{service.name[locale]}</p>
                  <p className="text-sm text-amber">{service.fee[locale]}</p>
                </div>
                <Link
                  href={
                    service.href
                      ? localePath(locale, service.href)
                      : `${localePath(locale, "/contact/")}?service=${encodeURIComponent(service.name.en)}`
                  }
                  className="inline-flex w-fit rounded-sm border border-navy px-3 py-2 text-sm text-navy"
                >
                  {service.href
                    ? pick(locale, "Read more →", "查看详情 →", "Leer más →")
                    : pick(locale, "Start online", "开始在线办理", "Comenzar en línea")}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-6 text-muted">{current.feeNote[locale]}</p>
        </section>
      )}
    </div>
  );
}
