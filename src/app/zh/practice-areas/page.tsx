import { PracticeAreasView } from "@/views/PracticeAreasView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "zh",
  path: "/practice-areas/",
  title: "业务范围",
  description:
    "章诚律师事务所 Pomona 办公室可以受理的业务，按类别排列，便于打开最接近您情况的详情页。",
});

export default function Page() {
  return <PracticeAreasView locale="zh" />;
}
