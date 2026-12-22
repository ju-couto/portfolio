# Julia Couto | Portfolio

My personal portfolio, in Portuguese and English, with light and dark themes.

**[View the site](https://ju-couto.vercel.app)** · **[LinkedIn](https://www.linkedin.com/in/juliamcouto/)** · **[GitHub profile](https://github.com/ju-couto)**

![Portfolio of Julia Couto, Product Engineer and Full Stack](public/og/og-en-US.png)

## Features

- Portuguese and English versions, each with its own CV
- Light and dark themes, following the system preference by default
- Contact form with server-side validation
- Accessibility as a requirement: keyboard navigation, visible focus and WCAG 2.1 AA contrast as the target
- SEO metadata, sitemap and a sharing image for each language

## Built with

- Next.js (Pages Router), React and TypeScript
- Tailwind CSS
- next-intl for translations
- next-seo and next-sitemap for SEO
- Resend for the contact form
- Vercel for hosting

## Running locally

Requires Node.js 26 (see `.nvmrc`).

```bash
git clone https://github.com/ju-couto/portfolio.git
cd portfolio
npm install
npm run dev
```

Open http://localhost:3000.

To send messages through the contact form, create a `.env.local` file:

```bash
RESEND_API_KEY=your_resend_api_key
EMAIL_TO=your_email
```

## Project structure

- `pages`: routes and the contact API
- `sections`: page sections
- `components`: shared components
- `messages`: Portuguese and English copy
- `public`: CVs, images and sharing images

The visual decisions are documented in [DESIGN.md](DESIGN.md).

## Author

Julia Couto, Product Engineer · Full Stack
[jcouto.dev@gmail.com](mailto:jcouto.dev@gmail.com)
