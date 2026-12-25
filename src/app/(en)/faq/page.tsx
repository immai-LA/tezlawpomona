import { FaqView } from "@/views/FaqView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "en",
  path: "/faq/",
  title: "FAQ",
  description:
    "Frequently asked questions about the TEZ Law Firm Pomona Office, consultations, languages, immigration, estates, landlord-tenant, injury, and business.",
});

export default function Page() {
  return <FaqView locale="en" />;
}
