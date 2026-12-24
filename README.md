This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Nunito and Rammetto One.

## Editing the content

Text and images live in Sanity. Edit them in the [Studio](https://ayush391-portfolio.sanity.studio/) and publish; the site picks up changes within about a minute.

- **Project**: covers are 900 x 1200, banners 1440 x 1000 with a transparent background. "Display Order" sets the carousel order, and turning "Featured" off hides a project.
- **Experience**, **Profile** (bio, skills, resume link) and **Social Links**.
- `public/Ayush_Kapoor_Resume.pdf` is the resume the profile links to.

After changing a schema in `src/sanity/schemaTypes`, run `pnpm sanity-deploy` to update the Studio and `pnpm generate:types` to update the query types. Both need the Sanity CLI signed in to an account that belongs to the project.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
