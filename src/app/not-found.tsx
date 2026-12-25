import Link from "next/link";

export default function NotFound() {
  return (
    <html lang="en">
      <body className="bg-stone px-6 py-20 text-navy">
        <h1 className="font-serif text-3xl">Page not found</h1>
        <p className="mt-3 text-sm">The page you requested is not on this Pomona office site.</p>
        <p className="mt-6 text-sm">
          <Link href="/" className="underline">
            English home
          </Link>
          {" · "}
          <Link href="/zh/" className="underline">
            中文首页
          </Link>
          {" · "}
          <Link href="/es/" className="underline">
            Inicio en español
          </Link>
        </p>
      </body>
    </html>
  );
}
