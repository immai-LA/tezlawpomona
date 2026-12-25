import { AttorneyView } from "@/views/AttorneyView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "en",
  path: "/attorney/",
  title: "JJ Zhang, Esq.",
  description:
    "JJ Zhang, Esq., managing attorney of TEZ Law Firm. California State Bar. Pomona Office.",
});

export default function Page() {
  return <AttorneyView locale="en" />;
}
