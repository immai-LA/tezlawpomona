import { AboutView } from "@/views/AboutView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "zh",
  path: "/about/",
  title: "关于章律师",
  description:
    "章律师（JJ Zhang, Esq.），章诚律师事务所主管律师。加州律师协会编号 326666。Pomona 办公室。",
});

export default function Page() {
  return <AboutView locale="zh" />;
}
