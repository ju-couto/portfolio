# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** recruiters and hiring managers evaluating Julia for engineering roles, in Brazil and abroad (remote/international) with similar weight. They scan quickly, often on mobile, often from a link in a CV, LinkedIn or a job application, and decide whether to take the next step.
- **Secondary:** technical interviewers and tech leads who dig into experience, stack and the research project before or after an interview.

## Product Purpose

Personal portfolio of Julia Couto. It presents who she is professionally, what she has built, and how she thinks, so a visitor can decide to move her forward in a hiring process.

Success means the visitor does at least one of:

- gets in touch (contact form via Resend, or email);
- downloads the CV (Portuguese or English PDF);
- continues the evaluation on LinkedIn or GitHub.

Reading the TCC in depth is not a success goal; it is supporting evidence.

## Positioning

**AI-first Product Engineer · Full Stack.** A product engineer who uses AI across the whole flow (understanding the problem, deciding what to build, shipping), takes part in decisions, not only in code, and works on AI features (agents, LLM integration). AI is her identity here, so repeated mentions are intentional, not redundancy. Usability and accessibility are her foundation, backed by her undergraduate research (TCC), not just a claim.

Confirmed hero line (pt-BR, 2026-12-21): "Sou AI-first: uso IA para criar, decidir e entregar produtos web." (en: "I’m AI-first: I use AI to create, decide on and ship web products.") It replaces "Construo produtos web com IA e participo das decisões, não só do código." Avoid "IA em produção" in visitor-facing copy. The Sobre opens with "Olá! Eu sou a Julia, engenheira de produto." (2026-12-22: "AI-first" stays only in the hero, title and meta description, so it is not repeated) and keeps the personal tone. AI tools on the site and in the CVs: Claude Code and Cursor.

The site and README still say "Full Stack Developer" / "Desenvolvedora Full Stack"; the repositioning is in progress (see Capabilities and Constraints).

## Operating Context

- Visitors arrive from the CV, LinkedIn, GitHub (`ju-couto`) and job applications.
- Bilingual: pt-BR and en-US are both first-class; every piece of copy exists in both (`messages/pt-BR.json`, `messages/en-US.json`).
- Deployed on Vercel (`ju-couto.vercel.app`).

## Capabilities and Constraints

- Next.js 14 (pages router), next-intl, Tailwind CSS, AOS for entrance animations, next-seo and next-sitemap, Resend for the contact form.
- Sections: Home (hero), About, Experience, Skills, Projects, Contact.
- CV files: `public/cv_portugues.pdf`, `public/cv_english.pdf`; the English site must link the English CV.
- A full-page redesign is being explored in a Design canvas (https://claude.ai/artifact/UvMsdkDBKhxP4Tp3mS3oPg). Its copy and visual were **validated by Julia on 2026-12-21**; the port into the site code still goes part by part, each with her approval.
- Decided for the redesign (2026-12-21):
  - No "open to opportunities" badge; the hero line above.
  - Current role is presented as **Engenheira de Produto (Product Engineer) at InHire**, not "Engenheira de Software Full Stack"; this is the focus the hero and Experience lead with (decided 2026-12-21).
  - Experience: "5 anos", counted from the first non-internship job (Jan 2022); a facts list may say "Desde 2022".
  - Embraer (Mar 2020 – Dec 2021) is included, labelled as an internship, with 1–2 bullets, and is not counted in the years.
  - Languages: Portuguese (native), English (B2), French (intermediate). Keep levels consistent with the CV and LinkedIn.
  - One canonical record of roles, dates and facts is shared by the site, both CVs and LinkedIn; pt and en differ only in translation. Roles: InHire "Engenheira de Produto" / "Product Engineer" (official title); CUBi Energia "Desenvolvedora Full Stack Pleno" / "Full Stack Developer" (upgrade was Next.js); Simbiose Ventures "Desenvolvedora Full Stack" / "Full Stack Developer"; Embraer "Estagiária de Desenvolvimento" / "Software Development Intern".
  - Email `jcouto.dev@gmail.com` is shown as a mailto link in Contact, alongside the form.
  - No Projects section for now (2026-12-21): the TCC moves into a short **Formação** section (Sistemas de Informação, Universidade de Taubaté, 2025, with the thesis title and its one-line result); the annotated figures leave the page. A Projects section returns only with a real project. No "Outros projetos" list: `api-ecommerce` and old study repos stay off the site; the "AI accessibility auditor" returns only once it has public code or a demo, as a featured project. The portfolio's own code is linked from the footer ("ver código").

## Brand Commitments

- Illustrated avatar, and purple as the brand colour (how it is used is open).
- The current "JULIA.DEV" logo (Azeret Mono with cyan/magenta offset shadow, ".DEV" in Oswald) is **not** a commitment: the redesign may replace it (decided 2026-12-21).
- Voice: first person, direct, warm, no hype. Portuguese is the original voice; English mirrors it.

## Evidence on Hand

- **TCC** "Além da Estética: priorizando a usabilidade e a acessibilidade em interfaces web" (Sistemas de Informação, Universidade de Taubaté, 2025; advisor Prof. Me. Luiz Eduardo Souza Evangelista). The PDF is kept privately by Julia and **must not be published** on the site.
- Annotated before/after screenshots of the TCC experiment: `public/images/projects/tcc-bad-annotated.png`, `tcc-good-annotated.png`.
- Work experience at InHire, CUBi Energia, Simbiose Ventures (and, pending decision, Embraer).
- GitHub `ju-couto`, LinkedIn `juliamcouto`.
- **Absent, do not fabricate:** testimonials, metrics of impact, a public demo of the TCC forms, a case-study page, other projects without confirmed repos. The PDF reports 0,74% (text) and 0,61% (reference) for accessible Brazilian sites; avoid that figure.

## Product Principles

1. **Every claim is backed.** Copy comes from Julia's own sources (CV, TCC, confirmed answers); missing facts stay as visible placeholders until confirmed.
2. **Each section adds something new.** The hero gives the positioning, About shows how she works with concrete examples, Experience and Projects give the evidence; no section repeats another.
3. **The TCC is education, not a showcase.** It lives in Formação as the thesis title plus one factual line; never dress it up as a project or a stack list.
4. **The work leads, the chrome recedes.** Fewer containers, pills and decorative stats; substance over template patterns.
5. **The portfolio practices what the TCC defends.** Accessibility is a requirement of every change, not a final pass.

## Accessibility & Inclusion

Target: **WCAG 2.1 AA** for the whole site. Every change keeps text contrast ≥ 4.5:1 (3:1 for large text), full keyboard operation with visible focus, meaningful names for screen readers (including image alt text in both languages), and respects reduced motion.
