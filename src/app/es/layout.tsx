import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { withBasePath } from "@/lib/basePath";
import "../fonts.css";
import "../globals.css";

export const metadata: Metadata = {
  title: {
    default: "TEZ Law Firm — Oficina de Pomona",
    template: "%s | TEZ Law Firm Pomona",
  },
  description:
    "Oficina de Pomona de TEZ Law Firm en 21 Rancho Camino Dr, Suite 225, Pomona, CA 91766. Inmigración, disputas, bienes raíces y asuntos que esta oficina puede atender. Teléfono: Por agregar.",
};

export default function SpanishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <meta property="og:image" content={withBasePath("/og.jpg")} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={withBasePath("/og.jpg")} />
      </head>
      <body className="antialiased">
        <SiteShell locale="es">{children}</SiteShell>
      </body>
    </html>
  );
}
