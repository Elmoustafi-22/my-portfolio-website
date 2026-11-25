import { cabinetGrotesk, satoshi } from "@/styles/fonts";
import "./globals.css";
import { DarkModeProvider } from "@/context/DarkModeContext";
import { GoogleAnalytics } from "@next/third-parties/google";

export const metadata = {
  // ─── Base URL (required so Next.js can resolve relative OG image paths) ───
  // Replace with your actual deployed domain once you publish the site.
  metadataBase: new URL("https://mustopha.vercel.app"),

  // ─── Core tags ────────────────────────────────────────────────────────────
  title: "Mustopha Abdulqadir | Full-Stack Software Engineer",
  description:
    "Mustopha Abdulqadir — software engineer turning ambitious ideas into thoughtful digital products. Explore selected work, experience, and collaborations.",

  // ─── Open Graph (Facebook, LinkedIn, WhatsApp, Slack, iMessage…) ──────────
  // Note: og:image is auto-generated from src/app/opengraph-image.tsx
  openGraph: {
    type: "website",
    url: "https://mustopha.vercel.app",
    siteName: "Mustopha's Portfolio",
    title: "Mustopha Abdulqadir | Full-Stack Software Engineer",
    description:
      "Mustopha Abdulqadir — software engineer turning ambitious ideas into thoughtful digital products. Explore selected work, experience, and collaborations.",
    locale: "en_US",
  },

  // ─── Twitter / X Card ─────────────────────────────────────────────────────
  // Note: twitter:image is auto-generated from src/app/twitter-image.tsx
  twitter: {
    card: "summary_large_image",
    title: "Mustopha Abdulqadir | Full-Stack Software Engineer",
    description:
      "Mustopha Abdulqadir — software engineer turning ambitious ideas into thoughtful digital products. Explore selected work, experience, and collaborations.",
    creator: "@dev_mustopha",
  },

  // ─── Search Console Verification ──────────────────────────────────────────
  verification: {
    google: "x2FiMt385Ejgbo65ukkII3AxLL6_eP8uc1Xtgg_l_Cw",
  },
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${cabinetGrotesk.variable} ${satoshi.variable}`}
      >
        <DarkModeProvider>
          {children}
        </DarkModeProvider>
      </body>
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID || "G-YLLK5SCRV7"} />
    </html>
  );
}
