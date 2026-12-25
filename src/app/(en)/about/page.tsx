import { AboutView } from "@/views/AboutView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "en",
  path: "/about/",
  title: "About JJ Zhang",
  description:
    "JJ Zhang, Esq., managing attorney of TEZ Law Firm. California State Bar No. 326666. Pomona Office.",
});

export default function Page() {
  return <AboutView locale="en" />;
}
