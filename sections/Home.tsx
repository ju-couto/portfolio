import { useTranslations } from "next-intl";
import Image from "next/image";
import { DownloadIcon, ExternalLink, GitHubIcon, GITHUB_URL, LinkedInIcon, LINKEDIN_URL } from "@/components/icons";

const Home = () => {
  const t = useTranslations("Home");

  return (
    <section id="home" className="ds hero" aria-labelledby="h-name">
      <div className="wrap hero-grid">
        <div>
          <h1 id="h-name">Julia Couto</h1>
          <p className="lead">{t("lead")}</p>
          <p className="now">{t.rich("now", { strong: (chunks) => <strong>{chunks}</strong> })}</p>
          <div className="ctas">
            <a className="btn btn-p" href={t("cvHref")} download>
              <DownloadIcon />
              <span>
                {t("cv")} <span className="font-medium">{t("cvFormat")}</span>
              </span>
            </a>
            <a className="btn btn-s" href="#contact">
              {t("contact")}
            </a>
          </div>
          <div className="social">
            <ExternalLink href={LINKEDIN_URL}>
              <LinkedInIcon /> LinkedIn
            </ExternalLink>
            <ExternalLink href={GITHUB_URL}>
              <GitHubIcon /> GitHub
            </ExternalLink>
          </div>
        </div>
        <div className="avatar">
          <Image
            src="/images/profile.png"
            alt={t("avatarAlt")}
            width={640}
            height={640}
            sizes="(max-width: 760px) 112px, 320px"
            quality={85}
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default Home;
