import { OnlineServicesView } from "@/views/OnlineServicesView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "es",
  path: "/online-services/",
  title: "Servicios en línea",
  description:
    "Servicios en línea de tarifa fija publicados por TEZ Law Firm. Las tarifas del gobierno son aparte. Comenzar en línea abre el contacto de la oficina de Pomona, no un pago.",
});

export default function Page() {
  return <OnlineServicesView locale="es" />;
}
