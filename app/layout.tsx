import type { Metadata, Viewport } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { site } from "@/content/site";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Set SITE_NOINDEX=false in production when indexing is desired.
const noindex = process.env.SITE_NOINDEX !== "false";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Griha Design & Construction | Dibrugarh, Assam",
    template: "%s | Griha Design & Construction | Dibrugarh, Assam",
  },
  description: site.description,
  applicationName: site.legalName,
  icons: {
    icon: [{ url: "/images/griha-logo.png", type: "image/png" }],
    apple: [{ url: "/images/griha-logo.png", type: "image/png" }],
  },
  robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: site.legalName,
    locale: "en_IN",
    images: [{ url: "/images/griha-logo.png", width: 2000, height: 2000, alt: "Griha Design & Construction" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f8f8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${outfit.variable} ${dmSans.variable} antialiased`}>
      <body className="min-h-dvh">
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
