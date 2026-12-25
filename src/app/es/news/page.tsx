import { NewsView } from "@/views/NewsView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "es",
  path: "/news/",
  title: "Noticias y políticas",
  description:
    "Actualizaciones de política y resúmenes de noticias de la oficina de Pomona de TEZ Law Firm, con enlace a los artículos canónicos en tezlawfirm.com.",
});

export default function Page() {
  return <NewsView locale="es" />;
}
