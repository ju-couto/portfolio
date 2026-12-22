import { ExternalLink } from "@/components/icons";
import { useTranslations } from "next-intl";

const SiteFooter = () => {
  const t = useTranslations("Footer");
  return (
    <footer className="ds foot">
      <div className="wrap">
        {/* A page built last year shows this year once it hydrates. */}
        <span suppressHydrationWarning>© {new Date().getFullYear()}</span> Julia Couto · {t("made")} ·{" "}
        <ExternalLink href="https://github.com/ju-couto/portfolio">{t("source")}</ExternalLink>
      </div>
    </footer>
  );
};

export default SiteFooter;
