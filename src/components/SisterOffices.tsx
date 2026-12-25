import { siteConfig, type Locale } from "@/config/siteConfig";
import { tx, ui } from "@/content/copy";

export function SisterOffices({ locale }: { locale: Locale }) {
  return (
    <details className="rounded-sm border border-line bg-white p-5 text-sm">
      <summary className="cursor-pointer font-serif text-lg text-navy">
        {tx(locale, ui.footer.sister)}
      </summary>
      <p className="mt-2 text-muted">{tx(locale, ui.footer.sisterNote)}</p>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {siteConfig.sisterOffices.map((office) => (
          <li key={office.id}>
            <div className="font-medium text-navy">{office.name[locale]}</div>
            <div className="text-muted">{office.address}</div>
            {office.note && (
              <div className="text-muted">{office.note[locale]}</div>
            )}
          </li>
        ))}
      </ul>
    </details>
  );
}
