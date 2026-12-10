import Link from "next/link";
import "./globals.css";

// Requests outside any locale (e.g. /foo) land here.
export default function RootNotFound() {
  return (
    <html lang="en">
      <body className="grid min-h-screen place-items-center p-8 text-center">
        <div>
          <h1 className="text-2xl font-bold">Page not found</h1>
          <p className="mt-2">
            <Link className="underline" href="/en">Go to the ATA home page</Link> ·{" "}
            <Link className="underline" href="/ar">الصفحة الرئيسية</Link>
          </p>
        </div>
      </body>
    </html>
  );
}
