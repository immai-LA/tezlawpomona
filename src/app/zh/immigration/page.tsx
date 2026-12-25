import { ImmigrationView } from "@/views/ImmigrationView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "zh",
  path: "/immigration/",
  title: "移民",
  description:
    "章诚律师事务所 Pomona 办公室移民概览：亲属移民、递解抗辩、人道保护、商业移民与联邦诉讼。",
});

export default function Page() {
  return <ImmigrationView locale="zh" />;
}
