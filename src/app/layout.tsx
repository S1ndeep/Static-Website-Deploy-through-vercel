import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import PublicHeader from "@/components/layout/PublicHeader";
import Footer from "@/components/layout/Footer";
import { school } from "@/data/horizons";
import "./globals.css";
import "./horizons.css";
import "./midnight.css";
import "./visual-upgrade.css";

const inter = localFont({ src: "./fonts/inter.woff2", variable: "--font-inter", weight: "100 900", display: "swap" });
const newsreader = localFont({
  src: [
    { path: "./fonts/newsreader.woff2", style: "normal", weight: "200 800" },
    { path: "./fonts/newsreader-italic.woff2", style: "italic", weight: "200 800" },
  ],
  variable: "--font-newsreader", display: "swap",
});

export const viewport: Viewport = { themeColor: "#101725" };
export const metadata: Metadata = {
  metadataBase: new URL(school.domain),
  title: { default: school.name, template: `%s | ${school.name}` },
  description: "English-medium education from playschool through Class 10 in Pinnintipeta, Andhra Pradesh.",
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" }, apple: { url: "/apple-icon.png", sizes: "180x180", type: "image/png" } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-IN" className={`${inter.variable} ${newsreader.variable}`}>
    <body>
      <a href="#main-content" className="skip-to-content">Skip to main content</a>
      <PublicHeader />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Footer />
    </body>
  </html>;
}
