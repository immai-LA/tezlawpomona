import { HomeView } from "@/views/HomeView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "es",
  path: "/",
  title: "TEZ Law Firm — Oficina de Pomona",
  description:
    "Protegemos sus derechos y luchamos por usted. Oficina de Pomona de TEZ Law Firm, 21 Rancho Camino Dr, Suite 225, Pomona, CA 91766. Teléfono: Por agregar.",
});

export default function Page() {
  return <HomeView locale="es" />;
}
