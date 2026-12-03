import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import IntroLoader from "@/components/IntroLoader";
import Snowfall from "@/components/Snowfall";
import ChristmasSky from "@/components/ChristmasSky";
import { INTRO_HEAD_SCRIPT } from "@/lib/intro";
import { MotionProvider } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: {
    default: "ORELIX — Smart Solutions. Greater Possibilities.",
    template: "%s | ORELIX",
  },
  description:
    "ORELIX delivers Custom Software Development, Web & Mobile Applications, CRM & ERP Systems, Business Management Systems, and AI & Digital Solutions. Innovating Beyond Limits.",
};

export const viewport: Viewport = {
  themeColor: "#020205",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_HEAD_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Michroma&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-[#020205] text-[#f4f4fa] antialiased">
        <IntroLoader />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
          <Snowfall />
          <ChristmasSky />
        </MotionProvider>
        <div className="noise-overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
