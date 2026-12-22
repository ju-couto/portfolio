import { Html, Head, Main, NextScript, DocumentProps } from "next/document";

// Runs before first paint: applies the saved theme, or the system one, so the page never flashes.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=d?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}})()`;

export default function Document({ locale }: DocumentProps) {
  return (
    <Html lang={locale ?? "pt-BR"} data-theme="light" suppressHydrationWarning>
      <Head>
        <meta charSet="UTF-8" />
        <meta name="author" content="Julia Couto" />
        <meta name="robots" content="index, follow" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/images/profile.png" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
