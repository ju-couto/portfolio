import { useTranslations } from "next-intl";

const TOOL_KEYS = ["t1", "t2", "t3", "t4", "t5"] as const;

const About = () => {
  const t = useTranslations("About");

  return (
    <section id="about" className="ds sec" aria-labelledby="h-about">
      <div className="wrap">
        <h2 id="h-about">{t("title")}</h2>
        <div className="about-grid">
          <div className="about-text">
            <p>
              <strong>{t("hello")}</strong> {t("p1")}
            </p>
            <p>{t("p2")}</p>
            <p className="facts">{t("languages")}</p>
          </div>
          <div>
            <h3 id="h-tools" className="toolhead">
              {t("toolsTitle")}
            </h3>
            <dl className="tools" aria-labelledby="h-tools">
              {TOOL_KEYS.map((k) => (
                <div key={k}>
                  <dt>{t(`tools.${k}.name`)}</dt>
                  <dd>{t(`tools.${k}.items`)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
