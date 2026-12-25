"use client";

import { useEffect, useMemo, useState } from "react";
import { ContactGrid } from "@/components/ContactGrid";
import { CopyButton } from "@/components/CopyButton";
import { siteConfig, type Locale } from "@/config/siteConfig";
import { pick, tx, ui } from "@/content/copy";

const nearby = [
  {
    name: { en: "USCIS Pomona Application Support Center", zh: "USCIS Pomona 申请支持中心", es: "Centro de Apoyo de Solicitudes de USCIS en Pomona" },
    address: "435 W Mission Blvd, Suite 110, Pomona, CA 91766-1601",
  },
  {
    name: { en: "Los Angeles Asylum Office", zh: "洛杉矶庇护办公室", es: "Oficina de Asilo de Los Ángeles" },
    address: "14101 Myford Road, Tustin, CA 91780",
  },
  {
    name: {
      en: "USCIS Los Angeles Field Office, EOIR Los Angeles Immigration Court, and ICE Los Angeles ERO",
      zh: "USCIS 洛杉矶地区办公室、EOIR 洛杉矶移民法庭与 ICE 洛杉矶执法与遣返行动办公室",
      es: "Oficina local de USCIS en Los Ángeles, tribunal de inmigración de EOIR en Los Ángeles e ICE ERO de Los Ángeles",
    },
    address: "300 N Los Angeles St, Los Angeles, CA",
  },
];

export function ContactView({
  locale,
  service,
}: {
  locale: Locale;
  service?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(service ?? "");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (service) return;
    const fromQuery = new URLSearchParams(window.location.search).get("service");
    if (fromQuery) setTopic(fromQuery);
  }, [service]);

  const summary = useMemo(() => {
    return [
      pick(locale, "Pomona office consultation request", "Pomona 办公室咨询请求", "Solicitud de consulta de la oficina de Pomona"),
      `${pick(locale, "Name", "姓名", "Nombre")}: ${name}`,
      `${pick(locale, "Email", "邮箱", "Correo")}: ${email}`,
      `${pick(locale, "Matter", "事项", "Asunto")}: ${topic}`,
      `${pick(locale, "Message", "说明", "Mensaje")}: ${message}`,
    ].join("\n");
  }, [email, locale, message, name, topic]);

  function openEmailDraft() {
    const href = `mailto:${siteConfig.contact.emailGeneral}?subject=${encodeURIComponent(
      pick(locale, "Pomona office consultation", "Pomona 办公室咨询", "Consulta de la oficina de Pomona"),
    )}&body=${encodeURIComponent(summary)}`;
    window.location.href = href;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 lg:px-6">
      <p className="text-xs uppercase tracking-[0.22em] text-amber">
        {pick(locale, "Pomona Office", "Pomona 办公室", "Oficina de Pomona")}
      </p>
      <h1 className="mt-4 font-serif text-4xl text-navy sm:text-5xl">
        {pick(locale, "Contact", "联系", "Contacto")}
      </h1>
      <p className="mt-5 max-w-3xl text-base leading-8 text-muted">
        {pick(
          locale,
          "Tell us where you are. This page does not send a form to a server. You can open an email draft in your mail app, or copy a summary and send it by WeChat, Telegram, or Messenger. Phone: To be added.",
          "告诉我们您目前的情况。本页不会把表单发送到服务器。您可以在邮件应用中打开草稿，或复制摘要后通过微信、Telegram 或 Messenger 发送。电话：待添加。",
          "Díganos dónde está. Esta página no envía un formulario a un servidor. Puede abrir un borrador en su aplicación de correo, o copiar un resumen y enviarlo por WeChat, Telegram o Messenger. Teléfono: Por agregar.",
        )}
      </p>

      <div className="mt-10">
        <ContactGrid locale={locale} />
      </div>

      <section className="mt-10 rounded-sm border border-line bg-white p-6">
        <h2 className="font-serif text-2xl text-navy">
          {pick(locale, "Consultation request", "咨询请求", "Solicitud de consulta")}
        </h2>
        <p className="mt-2 text-sm leading-7 text-muted">
          {pick(
            locale,
            "Fill in the checklist, then open your mail app. Nothing is submitted from this website.",
            "填写清单后打开邮件应用。本网站不会提交任何内容。",
            "Complete la lista y luego abra su aplicación de correo. Este sitio no envía nada.",
          )}
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <Field label={pick(locale, "Name", "姓名", "Nombre")} value={name} onChange={setName} />
          <Field label={pick(locale, "Email", "邮箱", "Correo")} value={email} onChange={setEmail} />
          <Field label={pick(locale, "Matter", "事项", "Asunto")} value={topic} onChange={setTopic} />
        </div>
        <label className="mt-3 block text-sm">
          <span className="text-muted">{pick(locale, "Message", "说明", "Mensaje")}</span>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-1 min-h-28 w-full rounded-sm border border-line px-3 py-2"
          />
        </label>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={openEmailDraft}
            className="rounded-sm bg-amber px-4 py-2 text-sm text-white"
          >
            {pick(locale, "Open email draft", "打开邮件草稿", "Abrir borrador de correo")}
          </button>
          <CopyButton
            value={summary}
            label={pick(locale, "Copy message summary", "复制留言摘要", "Copiar resumen del mensaje")}
            copiedLabel={tx(locale, ui.common.copied)}
          />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-3xl text-navy">
          {pick(locale, "Nearby immigration offices", "附近移民机关", "Oficinas de inmigración cercanas")}
        </h2>
        <p className="mt-2 text-sm text-muted">
          {pick(
            locale,
            "Reference only. Confirm hours and appointments with the agency before you go.",
            "仅供参考。前往前请向该机关确认办公时间与预约。",
            "Solo como referencia. Confirme el horario y las citas con la agencia antes de ir.",
          )}
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {nearby.map((office) => (
            <article key={office.address} className="rounded-sm border border-line bg-white p-5">
              <h3 className="font-serif text-xl text-navy">{office.name[locale]}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{office.address}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-sm">
      <span className="text-muted">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-sm border border-line px-3 py-2"
      />
    </label>
  );
}
