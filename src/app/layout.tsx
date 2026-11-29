import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Archivo_Black, DM_Mono, Space_Grotesk } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import Splash from "@/components/Splash";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  variable: "--font-archivo-black",
  weight: "400",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Full-Stack & Systems Developer`,
    template: `%s — ${SITE_NAME}`,
  },
  description:
    "Yussif Sare, full-stack & systems developer from Accra, Ghana. Next.js, Cloudflare Workers, C/C++, ONNX/WASM, and GSAP.",
  keywords: [
    "Yussif Sare",
    "full-stack developer",
    "systems developer",
    "frontend developer",
    "web developer",
    "Accra",
    "Ghana",
    "React",
    "Next.js",
    "Cloudflare Workers",
    "C99",
    "WebAssembly",
    "GSAP",
    "portfolio",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Full-Stack & Systems Developer`,
    description:
      "Yussif Sare, full-stack & systems developer from Accra, Ghana. Next.js, Cloudflare Workers, C/C++, ONNX/WASM, and GSAP.",
    url: SITE_URL,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Full-Stack & Systems Developer, Accra Ghana`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Full-Stack & Systems Developer`,
    description:
      "Yussif Sare, full-stack & systems developer from Accra, Ghana. Profile, arsenal, quests, and contact.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0c11",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html className={`${archivoBlack.variable} ${spaceGrotesk.variable} ${dmMono.variable}`} lang="en">
      <body>
        <div
          id="splash"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#0c0c11",
            color: "#d8ff4f",
            fontFamily: "monospace",
            fontSize: "1.5rem",
            letterSpacing: "0.1em",
          }}
        >
          YS
        </div>
        {children}
        <Splash />
        <JsonLd />
      </body>
    </html>
  );
}
