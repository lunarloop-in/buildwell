import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { site } from "@/content/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Set SITE_NOINDEX=false in production when indexing is desired.
const noindex = process.env.SITE_NOINDEX !== "false";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Griha Design & Construction | Architecture, Interiors & Construction in Dibrugarh, Assam",
    template: "%s | Griha Design & Construction",
  },
  description: site.description,
  applicationName: site.legalName,
  robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: site.legalName,
    locale: "en_IN",
    images: [{ url: "/images/hero-bridge.jpg", width: 2688, height: 1512, alt: "Griha Design & Construction" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f5f3",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${inter.variable} antialiased`}>
      <body className="min-h-dvh">
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
