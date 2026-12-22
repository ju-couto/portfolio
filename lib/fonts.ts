import localFont from "next/font/local";

// Atkinson Hyperlegible Next (variable, 400–800), self-hosted: next/font in Next 14
// does not list it on Google Fonts. Latin subset covers pt-BR and en-US.
export const atkinson = localFont({
  src: [
    { path: "../assets/fonts/atkinson-hyperlegible-next-latin.woff2", weight: "400 800", style: "normal" },
    { path: "../assets/fonts/atkinson-hyperlegible-next-italic-latin.woff2", weight: "400 800", style: "italic" },
  ],
  display: "swap",
  variable: "--font-atkinson",
  fallback: ["system-ui", "sans-serif"],
});
