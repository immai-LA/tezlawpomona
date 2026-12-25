import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { withBasePath } from "@/lib/basePath";
import "../fonts.css";
import "../globals.css";

export const metadata: Metadata = {
  title: {
    default: "TEZ Law Firm — Pomona Office | 章诚律师事务所",
    template: "%s | TEZ Law Firm Pomona",
  },
  description:
    "TEZ Law Firm Pomona Office at 21 Rancho Camino Dr, Suite 225, Pomona, CA 91766. Immigration, disputes, real estate, and related matters this office can take. Phone: To be added.",
};

export default function EnglishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta property="og:image" content={withBasePath("/og.jpg")} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={withBasePath("/og.jpg")} />
      </head>
      <body className="antialiased">
        <SiteShell locale="en">{children}</SiteShell>
      </body>
    </html>
  );
}
