import { PracticeAreasView } from "@/views/PracticeAreasView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "en",
  path: "/practice-areas/",
  title: "Practice Areas",
  description:
    "Practice areas the TEZ Law Firm Pomona Office can take, grouped so visitors can open the detail page closest to their situation.",
});

export default function Page() {
  return <PracticeAreasView locale="en" />;
}
