import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AIMS Group — Powering Businesses with Equipment, Service & Solutions",
    template: "%s | AIMS Group",
  },
  description:
    "AIMS Group is a B2B distributor of construction equipment, machinery, spare parts, lubricants, tyres, and electric mobility solutions across Gujarat, India. Authorized partner for L&T, Komatsu, Propel Industries, ExxonMobil, ASCENSO Tyres, and PROPEL EV.",
  keywords: [
    "AIMS Group",
    "construction equipment Gujarat",
    "L&T construction equipment",
    "Komatsu equipment",
    "Propel Industries",
    "ExxonMobil lubricants",
    "ASCENSO tyres",
    "PROPEL EV",
    "spare parts Gujarat",
    "Ahmedabad equipment dealer",
  ],
  authors: [{ name: "AIMS Group" }],
  metadataBase: new URL("https://aimsgroup.example.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "AIMS Group — Equipment, Service & Solutions",
    description:
      "Multi-brand authorized partner for construction equipment, lubricants, tyres, and electric mobility solutions across Gujarat.",
    siteName: "AIMS Group",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "AIMS Group — Equipment, Service & Solutions",
    description:
      "Multi-brand authorized partner for construction equipment, lubricants, tyres, and electric mobility solutions across Gujarat.",
  },
  icons: { icon: "/logo.svg" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
        <SonnerToaster />
      </body>
    </html>
  );
}
