import { NewsView } from "@/views/NewsView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "zh",
  path: "/news/",
  title: "新闻与政策",
  description:
    "章诚律师事务所 Pomona 办公室的政策与新闻摘要，并链接至 tezlawfirm.com 原文。",
});

export default function Page() {
  return <NewsView locale="zh" />;
}
