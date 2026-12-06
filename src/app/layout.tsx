import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { brandName, productionUrl } from "@/brand";
import { siteOpenGraph } from "./_shared/public-metadata";
import "./globals.css";

const nunito = localFont({
  src: "./_home/nunito-extrabold.woff2",
  variable: "--font-nunito",
  weight: "800",
  display: "swap",
});

// Body text across the app; headings use Satoshi (loaded below from Fontshare).
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-app-body", display: "swap", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(productionUrl),
  applicationName: brandName,
  icons: { icon: { url: "/share-yarana-icon.png", type: "image/png", sizes: "64x64" } },
  title: { default: siteOpenGraph.title, template: `%s | ${brandName}` },
  description: siteOpenGraph.description,
  openGraph: siteOpenGraph,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${nunito.variable} ${dmSans.variable}`}>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@500,700,900&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
