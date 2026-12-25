import { OnlineServicesView } from "@/views/OnlineServicesView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "zh",
  path: "/online-services/",
  title: "在线服务",
  description:
    "章诚律师事务所公布的固定费用在线服务。政府费用另计。开始办理将打开 Pomona 办公室联系页，而非付款结账。",
});

export default function Page() {
  return <OnlineServicesView locale="zh" />;
}
