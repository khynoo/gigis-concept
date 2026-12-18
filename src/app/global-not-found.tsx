// Shown for any address that doesn't match a page. The site has two root
// layouts (website and admin), so this needs its own fonts and styles; see
// node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/not-found.md
import "./globals.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond, Dancing_Script } from "next/font/google";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const dancing = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Page Not Found | Gigi's Concept",
  description: "The page you're looking for doesn't exist.",
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${cormorant.variable} ${dancing.variable}`}>
      <body className="min-h-screen flex flex-col font-serif antialiased bg-brand-50">
        <header className="py-6 flex justify-center border-b border-brand-200">
          <Link href="/" aria-label="Gigi's Concept home">
            <Image src="/logo.png" alt="Gigi's Concept" width={200} height={189} className="h-16 w-auto" priority />
          </Link>
        </header>
        <main className="flex-1 flex items-center">
          <section className="w-full py-24 md:py-32">
            <div className="max-w-2xl mx-auto px-6 text-center">
              <p className="text-[11px] tracking-[0.5em] text-brand-500 mb-6 uppercase">Page Not Found</p>
              <h1 className="font-script text-6xl md:text-8xl text-brand-900 mb-6">404</h1>
              <p className="text-[16px] text-brand-600 mb-10 leading-[1.8]">
                The page you&apos;re looking for doesn&apos;t exist. Maybe it was moved, or
                maybe you just need to head back home.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/"
                  className="bg-brand-900 text-white px-10 py-3.5 text-[11px] tracking-[0.25em] hover:bg-brand-700 transition-colors"
                >
                  GO HOME
                </Link>
                <Link
                  href="/contact"
                  className="border border-brand-900 px-10 py-3.5 text-[11px] tracking-[0.25em] text-brand-900 hover:bg-brand-900 hover:text-white transition-all"
                >
                  CONTACT US
                </Link>
              </div>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
