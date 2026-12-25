import { AttorneyView } from "@/views/AttorneyView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "es",
  path: "/attorney/",
  title: "JJ Zhang, Esq.",
  description:
    "JJ Zhang, Esq., abogado director de TEZ Law Firm. Oficina de Pomona.",
});

export default function Page() {
  return <AttorneyView locale="es" />;
}
