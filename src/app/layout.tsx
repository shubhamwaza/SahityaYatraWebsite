import type { Metadata } from "next";
import { Mukta, IBM_Plex_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { CartProvider } from "@/context/CartContext";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Toaster } from "sonner";
import "@/app/globals.css";

const mukta = Mukta({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mukta",
  display: "swap",
  preload: true,
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: {
    template: "%s | SahityaYatra",
    default: "SahityaYatra — मराठी व इंग्रजी ग्रंथदालन",
  },
  description:
    "मराठी व इंग्रजी अभिजात साहित्य, कादंबऱ्या, चरित्रे आणि निवडक पुस्तकांचे विश्वसनीय ऑनलाइन ग्रंथदालन.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  openGraph: {
    siteName: "SahityaYatra",
    locale: "mr_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${mukta.variable} ${ibmPlexSans.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-[#F8F4EC] text-[#2E2620]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-[#E8850A] focus:text-white focus:rounded-xl focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#1F1A16] font-bold text-xs tracking-wide"
        >
          Skip to main content
        </a>

        <CartProvider>
          <Header />
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <Footer />
          <CartDrawer />
          <CookieConsent />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#FFFDF9",
                color: "#1F1A16",
                border: "1px solid #DED0BC",
                boxShadow: "0 12px 32px -4px rgba(31, 26, 22, 0.14)",
                borderRadius: "14px",
                fontSize: "13px",
                fontFamily: "var(--font-ibm-plex-sans)",
              },
              className: "sonner-toast-custom",
            }}
          />
        </CartProvider>
      </body>
    </html>
  );
}
