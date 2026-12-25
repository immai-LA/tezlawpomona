import { ContactView } from "@/views/ContactView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "es",
  path: "/contact/",
  title: "Contactar la oficina de Pomona",
  description:
    "Contacte la oficina de Pomona de TEZ Law Firm en 21 Rancho Camino Dr, Suite 225, Pomona, CA 91766. Teléfono: Por agregar. Correo, WeChat, Telegram y Messenger.",
});

export default function Page() {
  return <ContactView locale="es" />;
}
