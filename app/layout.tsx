import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://fantasy-color.vercel.app"; // Vercel Deployment URL အမှန် ပြောင်းထည့်ပါ

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Surprise Handmade — Digital Wedding Invitation (Fantasy Theme)",
  description:
    "Explore a live demo of an interactive digital wedding invitation by Surprise Handmade.",
  openGraph: {
    title: "Surprise Handmade — Digital Wedding Invitation (Fantasy Theme)",
    description:
      "Explore a live demo of an interactive digital wedding invitation by Surprise Handmade.",
    url: SITE_URL,
    siteName: "Surprise Handmade",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 960,
        height: 951,
        alt: "Surprise Handmade Invitation",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Surprise Handmade — Digital Wedding Invitation (Fantasy Theme)",
    description:
      "Explore a live demo of an interactive digital wedding invitation by Surprise Handmade.",
    images: ["/opengraph-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Pinyon+Script&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#E2C275]/30 selection:text-[#0B0D17]">
        {children}
      </body>
    </html>
  );
}
