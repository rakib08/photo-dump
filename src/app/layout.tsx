// app/layout.tsx
import "./globals.css";
import Providers from "./providers";
import Link from "next/link";
import AuthButton from "@/components/AuthButton";

export const metadata = { title: "Family Photo Dump" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-b from-slate-950 to-slate-900 text-white">
        <Providers>
          <header className="sticky top-0 z-10 border-b border-white/10 bg-black/40 backdrop-blur">
            <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
              <Link href="/" className="font-semibold">📷 Family Photo Dump</Link>
              <AuthButton />
            </div>
          </header>
          <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
