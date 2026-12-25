import { HomeView } from "@/views/HomeView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "zh",
  path: "/",
  title: "章诚律师事务所 Pomona 办公室",
  description:
    "守护您的权益，我们为您据理力争。章诚律师事务所 Pomona 办公室，地址 21 Rancho Camino Dr, Suite 225, Pomona, CA 91766。电话：待添加。",
});

export default function Page() {
  return <HomeView locale="zh" />;
}
