This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

Dev dependencies:

Core UI + Motion
npm install framer-motion
npm install clsx tailwind-merge
npm install lucide-react
npm install class-variance-authority
npm install react-intersection-observer

Shadcn UI
npx shadcn@latest init

npx shadcn@latest add button card input textarea badge dialog sheet

SEO Stack
npm install next-seo
npm install next-sitemap

Analytics
npm install posthog-js

Forms + Validation
npm install react-hook-form zod @hookform/resolvers

Blog Engine
npm install contentlayer next-contentlayer

## Admin Authentication

Admin routes fail closed unless all three server-side environment variables are configured: `NEXTAUTH_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD_HASH`.

`ADMIN_PASSWORD_HASH` uses the format `scrypt$<32 hexadecimal salt characters>$<128 hexadecimal derived-key characters>`. Generate a random 16-byte salt and derive a 64-byte key with Node.js scrypt using `N=16384`, `r=8`, and `p=1`. Never commit these values or use a default admin password. Configure them only through a local or deployment secret manager.

App Structure:
src/
│
├── app/
│ ├── (marketing)/
│ │ ├── page.tsx
│ │ ├── about/
│ │ ├── services/
│ │ ├── insights/
│ │ ├── case-studies/
│ │ ├── process/
│ │ ├── faq/
│ │ ├── contact/
│ │ └── blog/
│ │ └── [slug]/
│ │
│ ├── api/
│ │ ├── contact/
│ │ └── analytics/
│ │
│ ├── layout.tsx
│ └── globals.css
│
├── components/
│ ├── layout/
│ ├── sections/
│ ├── ui/
│ ├── animations/
│ ├── forms/
│ └── blog/
│
├── lib/
│ ├── seo/
│ ├── analytics/
│ ├── utils/
│ ├── constants/
│ └── validations/
│
├── content/
│ └── blog/
│
├── hooks/
│
├── public/
│ ├── images/
│ ├── icons/
│ └── og/
│
└── types/
