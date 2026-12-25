"use client";

import { useEffect, useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { OfficePanel } from "@/components/OfficePanel";
import { SisterOffices } from "@/components/SisterOffices";
import { enabledSocialLinks, phoneLabel, siteConfig, type Locale } from "@/config/siteConfig";
import { pick, tx, ui } from "@/content/copy";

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
    const lines = [
      pick(locale, "Pomona office inquiry summary", "Pomona 办公室咨询摘要", "Resumen de consulta de la oficina de Pomona"),
      `${pick(locale, "Name", "姓名", "Nombre")}: ${name}`,
      `${pick(locale, "Email", "邮箱", "Correo")}: ${email}`,
      `${pick(locale, "Matter", "事项", "Asunto")}: ${topic}`,
      `${pick(locale, "Message", "说明", "Mensaje")}: ${message}`,
    ];
    return lines.join("\n");
  }, [email, locale, message, name, topic]);

  function openEmailDraft() {
    const href = `mailto:${siteConfig.contact.emailPrimary}?subject=${encodeURIComponent(
      pick(locale, "Pomona office consultation", "Pomona 办公室咨询", "Consulta de la oficina de Pomona"),
    )}&body=${encodeURIComponent(summary)}`;
    window.location.href = href;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 lg:px-6">
      <h1 className="font-serif text-4xl text-navy">
        {pick(locale, "Contact the Pomona office", "联系 Pomona 办公室", "Contactar la oficina de Pomona")}
      </h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">
        {pick(
          locale,
          "This page does not submit a form to a server. You can open an email draft or copy a message summary and send it by WeChat, Telegram, or Messenger. Phone: To be added.",
          "本页不设自动提交表单。您可以起草邮件，或复制留言摘要后通过微信、Telegram 或 Messenger 发送。电话：待添加。",
          "Esta página no envía un formulario a un servidor. Puede abrir un borrador de correo o copiar un resumen del mensaje y enviarlo por WeChat, Telegram o Messenger. Teléfono: Por agregar.",
        )}
      </p>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{tx(locale, ui.footer.languages)}</p>

      <div className="mt-8">
        <OfficePanel locale={locale} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-sm border border-line bg-white p-6">
          <h2 className="font-serif text-2xl text-navy">
            {pick(locale, "Message draft", "留言草稿", "Borrador del mensaje")}
          </h2>
          <p className="mt-2 text-sm text-muted">
            {pick(
              locale,
              "Inquiry submission is awaiting a backend connection. Use the email draft or copy the summary.",
              "提交功能尚未连接后台。请使用邮件草稿或复制摘要。",
              "El envío de consultas espera una conexión de servidor. Use el borrador de correo o copie el resumen.",
            )}
          </p>
          <div className="mt-4 space-y-3">
            <Field label={pick(locale, "Name", "姓名", "Nombre")} value={name} onChange={setName} />
            <Field label={pick(locale, "Email", "邮箱", "Correo")} value={email} onChange={setEmail} />
            <Field label={pick(locale, "Matter", "事项", "Asunto")} value={topic} onChange={setTopic} />
            <label className="block text-sm">
              <span className="text-muted">{pick(locale, "Message", "说明", "Mensaje")}</span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1 min-h-28 w-full rounded-sm border border-line px-3 py-2"
              />
            </label>
          </div>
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

        <section className="space-y-6">
          <div className="rounded-sm border border-line bg-white p-6">
            <h2 className="font-serif text-2xl text-navy">
              {pick(locale, "Other channels", "其他联系方式", "Otros canales")}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                WeChat: {siteConfig.contact.wechatId}{" "}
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
              <li>
                {pick(locale, "Phone", "电话", "Teléfono")}: {phoneLabel(locale)}
              </li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              {enabledSocialLinks().map((link) => (
                <a key={link.id} href={link.url} className="underline" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
            <p className="mt-3 text-sm leading-6 text-muted">
              {siteConfig.pendingNotes.social[locale]}
            </p>
          </div>
          <div className="rounded-sm border border-line bg-white p-6">
            <h2 className="font-serif text-2xl text-navy">
              {pick(locale, "Consultation fee", "咨询费", "Honorarios de consulta")}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate">
              {siteConfig.consultationFee.display[locale]}
            </p>
            <p className="mt-2 text-sm leading-7 text-muted">
              {siteConfig.consultationFee.format[locale]}
            </p>
          </div>
          <div className="rounded-sm border border-line bg-white p-6">
            <h2 className="font-serif text-2xl text-navy">
              {pick(locale, "What to bring", "建议携带", "Qué traer")}
            </h2>
            <ul className="mt-3 space-y-1 text-sm text-muted">
              <li>· {pick(locale, "Notices, court papers, or agency letters", "通知、法院文件或机关信函", "Notificaciones, documentos judiciales o cartas de agencias")}</li>
              <li>· {pick(locale, "Contracts, leases, or title documents", "合同、租约或产权文件", "Contratos, arrendamientos o documentos de título")}</li>
              <li>· {pick(locale, "Passports and IDs for everyone involved", "相关人员的护照与身份证件", "Pasaportes e identificaciones de todas las personas involucradas")}</li>
            </ul>
          </div>
          <div className="rounded-sm border border-line bg-stone p-6 text-sm leading-7">
            {tx(locale, ui.footer.zara)}
          </div>
        </section>
      </div>

      <div className="mt-8">
        <SisterOffices locale={locale} />
      </div>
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
