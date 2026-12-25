import { PracticeAreasView } from "@/views/PracticeAreasView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "es",
  path: "/practice-areas/",
  title: "Áreas de práctica",
  description:
    "Áreas de práctica que la oficina de Pomona de TEZ Law Firm puede atender, agrupadas para abrir la página más cercana a su situación.",
});

export default function Page() {
  return <PracticeAreasView locale="es" />;
}
