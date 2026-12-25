import { FaqView } from "@/views/FaqView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "zh",
  path: "/faq/",
  title: "常见问题",
  description:
    "关于章诚律师事务所 Pomona 办公室、咨询、语言、移民、遗产、租赁、人身伤害与商业的常见问题。",
});

export default function Page() {
  return <FaqView locale="zh" />;
}
