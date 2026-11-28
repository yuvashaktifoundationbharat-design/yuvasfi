import type { Metadata, Viewport } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: {
    default: "Yuva Shakti Foundation (India)",
    template: "%s · Yuva Shakti Foundation",
  },
  description:
    "Yuva Shakti Foundation works across education, health, environment, community, and youth employment in Banaskantha, Gujarat.",
  icons: {
    icon: [{ url: "/assets/brand/favicon-32.png", sizes: "32x32", type: "image/png" }],
    apple: [{ url: "/assets/brand/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: "Yuva Shakti Foundation (India)",
    description:
      "Seva through education, health camps, tree plantation, community festivals, and youth employment.",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/assets/brand/logo.png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
