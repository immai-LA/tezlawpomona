import { ContactView } from "@/views/ContactView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "zh",
  path: "/contact/",
  title: "联系 Pomona 办公室",
  description:
    "联系章诚律师事务所 Pomona 办公室，地址 21 Rancho Camino Dr, Suite 225, Pomona, CA 91766。电话：待添加。可用邮件、微信、Telegram 与 Messenger。",
});

export default function Page() {
  return <ContactView locale="zh" />;
}
