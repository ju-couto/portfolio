import { useTranslations } from "next-intl";
import { useRouter } from "next/router";

const Education = () => {
  const t = useTranslations("Education");
  const { locale } = useRouter();
  // The thesis title stays in Portuguese on the English page, so it is marked as such.
  const citeLang = locale === "pt-BR" ? undefined : "pt-BR";

  return (
    <section id="education" className="ds sec sec-short" aria-labelledby="h-edu">
      <div className="wrap">
        <h2 id="h-edu">{t("title")}</h2>
        <div className="job">
          <p className="when">
            <strong>{t("school")}</strong>
            <time dateTime="2021">2021</time> – <time dateTime="2025">2025</time>
          </p>
          <div>
            <h3>
              {t("degree")}
              <span className="sr-only">, {t("school")}</span>
            </h3>
            <p className="tcc">{t.rich("thesis", { cite: (chunks) => <cite lang={citeLang}>{chunks}</cite> })}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
