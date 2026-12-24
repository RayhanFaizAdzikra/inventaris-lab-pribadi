import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inventaris Lab Pribadi",
  description: "Dashboard inventaris lab pribadi dengan Next.js App Router dan Prisma",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-[radial-gradient(ellipse_at_top,#eef2ff_0%,#f6f7f9_48%,#f1f5f9_100%)] text-slate-900 antialiased selection:bg-indigo-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}