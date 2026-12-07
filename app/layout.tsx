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

// The demo stays out of search engines unless SITE_NOINDEX is set to "false".
const noindex = process.env.SITE_NOINDEX !== "false";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Buildwell | Commercial and Industrial Construction Company in Pune",
    template: "%s | Buildwell",
  },
  description: site.description,
  applicationName: site.name,
  robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    images: [{ url: "/images/hero-towers.jpg", width: 1800, height: 1200, alt: "Towers under construction with cranes" }],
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
