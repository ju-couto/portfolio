import "@/styles/globals.css";
import { NextIntlClientProvider } from "next-intl";
import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import { atkinson } from "@/lib/fonts";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  return (
    <NextIntlClientProvider
      locale={router.locale}
      messages={pageProps.messages}
      timeZone="UTC"
    >
      {/* The font variable lives on :root so html and body can use it, not only a wrapper. */}
      <style jsx global>{`
        :root {
          --font-atkinson: ${atkinson.style.fontFamily};
        }
      `}</style>
      <Component {...pageProps} />
    </NextIntlClientProvider>
  );
}
