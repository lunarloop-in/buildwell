import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Enquiries admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="min-h-dvh">
      <header className="border-b border-line bg-white">
        <div className="container-bw flex h-16 items-center justify-between">
          <Link href="/admin" aria-label="Enquiries dashboard">
            <Logo />
          </Link>
          <Link href="/" className="tap text-sm font-semibold text-muted hover:text-ink">
            View website
          </Link>
        </div>
      </header>
      <main className="container-bw py-10">{children}</main>
    </div>
  );
}
