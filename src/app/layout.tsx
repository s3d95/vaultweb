import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const text = Inter({ subsets: ["latin"], variable: "--font-text" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

const preview = { url: "/preview.jpg", width: 1200, height: 630, alt: site.title };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { title: site.title, description: site.description, url: site.url, siteName: "Saad", type: "website", images: [preview] },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [preview] },
};

export const viewport: Viewport = { themeColor: "#050506", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${text.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
