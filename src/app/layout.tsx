import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Bodoni_Moda, Caveat, DM_Sans } from "next/font/google";
import { brand } from "@/config/brand";
import { ConceptBar } from "@/components/layout/ConceptBar";
import { Nav } from "@/components/layout/Nav";
import { MeasuringTape } from "@/components/ui/MeasuringTape";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ToastProvider } from "@/components/order/ToastProvider";
import "./globals.css";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

// Handwritten notes only (see --font-hand in globals.css).
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${brand.name}: ${brand.tagline}`,
  description: brand.description,
  // Private concept preview: keep it out of search engines.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: brand.colors.cream,
};

// Expose brand colours as CSS variables; globals.css maps them to Tailwind tokens.
const brandVars = Object.fromEntries(
  Object.entries(brand.colors).map(([key, value]) => [`--brand-${key}`, value]),
) as CSSProperties;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${dmSans.variable} ${caveat.variable} antialiased`}
      style={brandVars}
    >
      <body className="min-h-dvh text-ink">
        <MotionProvider>
          <ToastProvider>
            <a
              href="#main"
              className="surface-dark sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-mustard focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-ink"
            >
              Skip to content
            </a>
            {/* Without JavaScript nothing would reveal, so show everything. */}
            <noscript>
              <style>{`[data-reveal],:is([data-reveal],[data-inview]) :is(.draw-x,.draw-y,.mask-rise,.fade-up,.reveal-zoom){opacity:1!important;transform:none!important}[data-inview] .draw-path{stroke-dashoffset:0!important}.piece-drop{opacity:1!important;transform:none!important}`}</style>
            </noscript>
            <SmoothScroll />
            <ScrollProgress />
            <ConceptBar />
            <header className="surface-light relative z-30 text-ink">
              <Nav />
            </header>
            <MeasuringTape />
            {children}
            <Footer />
          </ToastProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
