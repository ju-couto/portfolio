import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import { useScrollSpy } from "@/lib/useScrollSpy";
import { useTheme } from "@/lib/useTheme";

const SECTIONS = ["about", "experience", "education", "contact"] as const;
const SPY_IDS = ["home", ...SECTIONS] as const;

const LANGS = [
  { locale: "pt-BR", short: "PT", name: "Português", lang: "pt-BR" },
  { locale: "en-US", short: "EN", name: "English", lang: "en" },
] as const;

const icon = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, "aria-hidden": true };

const SunIcon = () => (
  <svg {...icon} className="icon-sun"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
);
const MoonIcon = () => (
  <svg {...icon} strokeLinejoin="round" className="icon-moon"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" /></svg>
);
const MenuIcon = () => <svg {...icon}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
const CloseIcon = () => <svg {...icon}><path d="M6 6l12 12M18 6L6 18" /></svg>;

// Both theme icons are rendered and CSS shows the right one (html[data-theme]),
// so the first paint is correct even before React knows the theme.
const ThemeIcons = () => (
  <>
    <SunIcon />
    <MoonIcon />
  </>
);

export default function SiteHeader() {
  const t = useTranslations("Header");
  const { locale } = useRouter();
  const { theme, toggle } = useTheme();
  const current = useScrollSpy(SPY_IDS);
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const openedAt = useRef(0);

  const themeLabel = theme === "dark" ? t("toLight") : t("toDark");

  // The drawer closes on Escape (focus back to the button), a tap outside the bar, or a real scroll.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuBtnRef.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onScroll = () => {
      if (Math.abs(window.scrollY - openedAt.current) > 48) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  const toggleMenu = () => {
    openedAt.current = window.scrollY;
    setOpen((o) => !o);
  };

  const navLinks = (onClick?: () => void) =>
    SECTIONS.map((id) => (
      <a key={id} href={`#${id}`} aria-current={current === id ? "location" : undefined} onClick={onClick}>
        {t(id)}
      </a>
    ));

  return (
    <header className="bar" ref={barRef}>
      <a className="skip" href="#content">
        {t("skip")}
      </a>
      <div className="bar-row">
        <a className="bar-name" href="#home">
          Julia Couto
        </a>
        <nav aria-label={t("navLabel")} className="bar-links">
          <span className="bar-nav">{navLinks()}</span>
          <span className="bar-lang">
            {LANGS.map((l) => (
              <Link
                key={l.locale}
                href="/"
                locale={l.locale}
                lang={l.lang}
                hrefLang={l.lang}
                aria-current={locale === l.locale ? "true" : undefined}
              >
                {l.short}
                <span className="sr-only"> – {l.name}</span>
              </Link>
            ))}
          </span>
          {/* No title attribute: it would repeat the name. The label doubles as a tooltip on hover and keyboard focus. */}
          <button type="button" className="bar-theme" onClick={toggle}>
            <ThemeIcons />
            <span className="bar-tip">{themeLabel}</span>
          </button>
          <button
            type="button"
            className="bar-menu"
            ref={menuBtnRef}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={toggleMenu}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
            <span className="bar-menu-text">{open ? t("close") : t("menu")}</span>
          </button>
        </nav>
      </div>
      <nav id="mobile-menu" className="drawer" aria-label={t("menu")} hidden={!open}>
        {navLinks(() => setOpen(false))}
        <button type="button" className="drawer-theme" onClick={toggle}>
          <ThemeIcons />
          {themeLabel}
        </button>
      </nav>
    </header>
  );
}
