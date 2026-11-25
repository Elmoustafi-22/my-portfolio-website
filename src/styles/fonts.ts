import localFont from "next/font/local";

export const cabinetGrotesk = localFont({
  src: "./fonts/CabinetGrotesk-Variable.woff2",
  variable: "--font-heading",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

export const satoshi = localFont({
  src: "./fonts/Satoshi-Variable.woff2",
  variable: "--font-body",
  weight: "300 900",
  style: "normal",
  display: "swap",
});
