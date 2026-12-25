import { ImmigrationView } from "@/views/ImmigrationView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "es",
  path: "/immigration/",
  title: "Inmigración",
  description:
    "Resumen de inmigración de la oficina de Pomona de TEZ Law Firm: familia, defensa contra la deportación, protección humanitaria, inmigración de negocios y litigio federal.",
});

export default function Page() {
  return <ImmigrationView locale="es" />;
}
