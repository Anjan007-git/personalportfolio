import type { Metadata } from "next";
import { Inter, Instrument_Serif, Geist_Mono } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: {
    default: `${PROFILE.name} — ${PROFILE.headlineRole}`,
    template: `%s — ${PROFILE.name}`,
  },
  description:
    "Anjan Prajapati is an AI engineer and full-stack developer in Mumbai, India, who ships real products: AI systems, agents and the web apps around them.",
  keywords: [
    "Anjan Prajapati",
    "AI engineer",
    "Full-stack developer",
    "Agentic systems",
    "Mumbai",
    "Next.js",
    "TypeScript",
    "Python",
    "Portfolio",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.siteUrl }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: PROFILE.siteUrl,
    siteName: PROFILE.name,
    title: `${PROFILE.name} — ${PROFILE.headlineRole}`,
    description:
      "AI engineer and full-stack developer in Mumbai, India. Building intelligent applications, agentic systems, and crafted web products.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — ${PROFILE.headlineRole}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@anjan_prajapati",
    title: `${PROFILE.name} — ${PROFILE.headlineRole}`,
    description:
      "AI engineer and full-stack developer in Mumbai, India. Building intelligent applications and full-stack products.",
    images: ["/opengraph-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${instrumentSerif.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-[#0a0a0a] text-white antialiased selection:bg-[#e8363c] selection:text-white">
        <Preloader />
        <Navbar />
        <div id="site-shell" className="relative flex min-h-screen flex-col">
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
