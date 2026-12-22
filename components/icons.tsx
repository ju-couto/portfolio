import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
// Authored stroke icons shared by the redesign (one weight, 24px grid, currentColor).
const base = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const DownloadIcon = () => (
  <svg {...base}>
    <path d="M12 4v12M6 10l6 6 6-6M5 20h14" />
  </svg>
);

export const LinkedInIcon = () => (
  <svg {...base}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
  </svg>
);

export const GitHubIcon = () => (
  <svg {...base}>
    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
  </svg>
);

export const LINKEDIN_URL = "https://www.linkedin.com/in/juliamcouto/";
export const GITHUB_URL = "https://github.com/ju-couto";

/**
 * Link to another site: opens in a new tab, without giving that page access to this one,
 * and tells screen reader users about the new tab.
 */
export const ExternalLink = ({ href, children }: { href: string; children: ReactNode }) => {
  const t = useTranslations("Header");
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> {t("newTab")}</span>
    </a>
  );
};
