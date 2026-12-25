import { PracticeAreasView } from "@/views/PracticeAreasView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "en",
  path: "/practice-areas/",
  title: "Practice Areas",
  description:
    "Practice groups offered through TEZ Law Firm, with Pomona Office intake badges that can be updated in the site configuration.",
});

export default function Page() {
  return <PracticeAreasView locale="en" />;
}
