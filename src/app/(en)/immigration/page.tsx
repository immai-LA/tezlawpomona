import { ImmigrationView } from "@/views/ImmigrationView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "en",
  path: "/immigration/",
  title: "Immigration",
  description:
    "Immigration overview for TEZ Law Firm Pomona Office: family, removal defense, humanitarian protection, business immigration, and federal litigation.",
});

export default function Page() {
  return <ImmigrationView locale="en" />;
}
