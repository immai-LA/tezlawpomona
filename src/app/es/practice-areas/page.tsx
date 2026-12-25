import { PracticeAreasView } from "@/views/PracticeAreasView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "es",
  path: "/practice-areas/",
  title: "Áreas de práctica",
  description:
    "Grupos de práctica de TEZ Law Firm, con marcas de admisión de la oficina de Pomona que se pueden actualizar en la configuración del sitio.",
});

export default function Page() {
  return <PracticeAreasView locale="es" />;
}
