import { PracticeAreasView } from "@/views/PracticeAreasView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "zh",
  path: "/practice-areas/",
  title: "业务范围",
  description:
    "章诚律师事务所业务组，以及可在网站配置中调整的 Pomona 办公室受理标记。",
});

export default function Page() {
  return <PracticeAreasView locale="zh" />;
}
