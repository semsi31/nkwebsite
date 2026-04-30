import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SiteChrome } from "@/components/layout/SiteChrome";
import "./globals.css";

export const metadata: Metadata = {
  title: "NK Hijyen",
  description: "Endüstriyel temizlik ürünleri tanıtım sitesi",
  icons: {
    apple: "/apple-icon.png",
    icon: "/favicon.ico",
    shortcut: "/favicon.ico"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <SiteChrome footer={<Footer />} header={<Header />}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
