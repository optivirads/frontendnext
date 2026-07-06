import type { Metadata, Viewport } from "next";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import ScrollReveal from "@/components/ScrollReveal";
import PageTransition from "@/components/PageTransition";



const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.optivirads.com"
  ),
  title: {
    default: "OptiVir Ads",
    template: "%s",
  },
  description:
    "Digital marketing agency helping businesses grow through SEO, paid ads, social media, and digital strategy.",
  applicationName: "OptiVir Ads",

  creator: "OptiVir Ads",

  publisher: "OptiVir Ads",

  category: "Digital Marketing",

  icons: {
    icon: "/logo-horizontal.png",
    shortcut: "/logo-horizontal.png",
    apple: "/logo-horizontal.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#093629",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {gtmId ? <GoogleTagManager gtmId={gtmId} /> : null}

      <body className="min-h-screen bg-white text-slate-900">
        
        <div id="top" className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <ScrollToTopButton />
          <ScrollReveal />
        </div>
      </body>
    </html>
  );
}