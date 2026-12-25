import { ContactView } from "@/views/ContactView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "en",
  path: "/contact/",
  title: "Contact Pomona Office",
  description:
    "Contact TEZ Law Firm Pomona Office at 21 Rancho Camino Dr, Suite 225, Pomona, CA 91766. Phone: To be added. Email, WeChat, Telegram, and Messenger.",
});

export default function Page() {
  return <ContactView locale="en" />;
}
