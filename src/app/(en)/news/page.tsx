import { NewsView } from "@/views/NewsView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "en",
  path: "/news/",
  title: "News and Policy",
  description:
    "Policy updates and news summaries for the TEZ Law Firm Pomona Office, linking to canonical articles on tezlawfirm.com.",
});

export default function Page() {
  return <NewsView locale="en" />;
}
