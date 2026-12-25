import { HomeView } from "@/views/HomeView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "en",
  path: "/",
  title: "TEZ Law Firm — Pomona Office",
  description:
    "Protect your rights, we’ll lead the fight. TEZ Law Firm Pomona Office, 21 Rancho Camino Dr, Suite 225, Pomona, CA 91766. Phone: To be added.",
});

export default function Page() {
  return <HomeView locale="en" />;
}
