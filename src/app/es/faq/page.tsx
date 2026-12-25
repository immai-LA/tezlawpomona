import { FaqView } from "@/views/FaqView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "es",
  path: "/faq/",
  title: "Preguntas frecuentes",
  description:
    "Preguntas frecuentes sobre la oficina de Pomona de TEZ Law Firm, consultas, idiomas, inmigración y lesiones por accidente de auto.",
});

export default function Page() {
  return <FaqView locale="es" />;
}
