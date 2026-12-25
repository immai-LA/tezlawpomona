import { AboutView } from "@/views/AboutView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "es",
  path: "/about/",
  title: "Acerca de JJ Zhang",
  description:
    "JJ Zhang, Esq., abogado a cargo de TEZ Law Firm. Colegio de Abogados de California, n.º 326666. Oficina de Pomona.",
});

export default function Page() {
  return <AboutView locale="es" />;
}
