import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './sections/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontSize: {
        display: ["clamp(3rem, 7vw, 5.25rem)", { lineHeight: "1", letterSpacing: "-0.035em", fontWeight: "800" }],
        headline: ["clamp(2rem, 3.6vw, 2.75rem)", { lineHeight: "1.1", letterSpacing: "-0.025em", fontWeight: "800" }],
        title: ["1.375rem", { lineHeight: "1.3", letterSpacing: "-0.01em", fontWeight: "800" }],
        lead: ["clamp(1.3125rem, 2.2vw, 1.625rem)", { lineHeight: "1.4" }],
        body: ["1.125rem", { lineHeight: "1.6" }],
        label: ["1rem", { lineHeight: "1.4" }],
        small: ["0.9375rem", { lineHeight: "1.45" }],
      },
      fontFamily: {
        sans: ["var(--font-atkinson)", "system-ui", "sans-serif"],
      },
      colors: {
        // Semantic tokens (DESIGN.md); values live in styles/globals.css and switch with the theme.
        paper: "var(--bg)",
        "field-paper": "var(--input)",
        ink: "var(--ink)",
        "ink-muted": "var(--ink2)",
        rule: "var(--line)",
        tint: "var(--tint)",
        action: "var(--accent)",
        "action-deep": "var(--accent-strong)",
        btn: "var(--btn)",
        "btn-hover": "var(--btn-h)",
        "btn-outline": "var(--btn-s-border)",
        "on-btn": "var(--on-btn)",
        "field-border": "var(--field)",
        "avatar-ground": "var(--avatar)",
        selection: "var(--sel)",
        bar: "var(--bar)",
        error: "var(--red)",
        "ok-ground": "var(--ok-bg)",
        "ok-ink": "var(--ok-fg)",
        "ok-border": "var(--ok-bd)",
        "alert-ground": "var(--bad-bg)",
        "alert-ink": "var(--bad-fg)",
        "alert-border": "var(--bad-bd)",
      },
    },
  },
  plugins: [],
}
export default config
