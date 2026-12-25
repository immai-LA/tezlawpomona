import { OnlineServicesView } from "@/views/OnlineServicesView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "en",
  path: "/online-services/",
  title: "Online Services",
  description:
    "Flat-fee online services listed by TEZ Law Firm. Government fees are separate. Start online opens Pomona office contact, not a payment checkout.",
});

export default function Page() {
  return <OnlineServicesView locale="en" />;
}
