import SiteHeader from "@/components/SiteHeader";
import About from "@/sections/About";
import Home from "@/sections/Home";
import Education from "@/sections/Education";
import Contact from "@/sections/Contact";
import SiteFooter from "@/components/SiteFooter";
import Experience from "@/sections/Experience";
import { NextSeo } from "next-seo";
import { GetStaticPropsContext } from "next";
import { useRouter } from "next/router";
import { useTranslations } from "next-intl";

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  return {
    props: {
      messages: (await import(`../messages/${locale}.json`)).default,
    },
  };
}

const SITE = "https://ju-couto.vercel.app";

const Index = () => {
  const t = useTranslations("Seo");
  const { locale } = useRouter();
  const url = locale === "pt-BR" ? `${SITE}/pt-BR` : SITE;
  // Share image per language, 1200x630; crawlers need an absolute URL.
  const ogImage = `${SITE}/og/og-${locale === "pt-BR" ? "pt-BR" : "en-US"}.png`;

  return (
    <>
      <NextSeo
        title={t("title")}
        description={t("description")}
        canonical={url}
        languageAlternates={[
          { hrefLang: "en-US", href: SITE },
          { hrefLang: "pt-BR", href: `${SITE}/pt-BR` },
          { hrefLang: "x-default", href: SITE },
        ]}
        openGraph={{
          type: "website",
          url,
          title: t("title"),
          description: t("description"),
          locale: t("ogLocale"),
          siteName: "Julia Couto",
          images: [{ url: ogImage, width: 1200, height: 630, alt: t("ogAlt"), type: "image/png" }],
        }}
        twitter={{ cardType: "summary_large_image" }}
        additionalMetaTags={[
          { name: "google-site-verification", content: "Ok-TWguQLx3U9d9yqJ-ReTp9pIe59kUp032tlA2Qk-k" },
          { name: "keywords", content: t("keywords") },
          { name: "twitter:image", content: ogImage },
          { name: "twitter:image:alt", content: t("ogAlt") },
        ]}
      />
      <SiteHeader />
      <main id="content">
        <Home />
        <About />
        <Experience />
        <Education />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
};

export default Index;