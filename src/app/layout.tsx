import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "CampusWell | Digital Psychological Support",
  description: "Stigma-free mental health support for colleges",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} anitialised bg-[var(--background)] text-[var(--foreground)]`}>
        <header className="sticky top-0 z-20 border-b border-black/[.08] dark:border-white/[.12] bg-background/80 backdrop-blur">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <a href="/" className="font-semibold tracking-tight">CampusWell</a>
            <nav className="flex items-center gap-4 text-sm">
              <a className="hover:underline" href="/chat">Virtual Therapist</a>
              <a className="hover:underline" href="/assessments">Assessments</a>
              <a className="hover:underline" href="/resources">Resources</a>
              <a className="hover:underline" href="/booking">Booking</a>
              <a className="hover:underline" href="/forum">Peer Forum</a>
              <a className="hover:underline" href="/admin">Admin</a>
            </nav>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-4 py-6">
          {children}
        </main>
      </body>
    </html>
  );
}
