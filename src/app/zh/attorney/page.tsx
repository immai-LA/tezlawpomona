import { AttorneyView } from "@/views/AttorneyView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "zh",
  path: "/attorney/",
  title: "章律师",
  description: "章律师（JJ Zhang, Esq.），章诚律师事务所主管律师。Pomona 办公室。",
});

export default function Page() {
  return <AttorneyView locale="zh" />;
}
