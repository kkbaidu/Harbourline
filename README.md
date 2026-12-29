# Harbourline Advisory

A website for a fictional business advisory firm in Accra. **Concept project by Kingsley Korankye Baidu.** The company, people, clients, figures and quote are invented.

![Home page on desktop](docs/screenshots/hero-desktop-1280.jpg)

| Tablet | Phone | Menu |
| --- | --- | --- |
| ![Home page on tablet](docs/screenshots/hero-tablet-768.jpg) | ![Home page on phone](docs/screenshots/hero-phone-390.jpg) | ![Open menu on phone](docs/screenshots/menu-phone-390.jpg) |

More: [full home page](docs/screenshots/home-desktop.jpg), [on a phone](docs/screenshots/home-phone.jpg), [services](docs/screenshots/services-desktop.jpg), [work](docs/screenshots/work-desktop.jpg), [about](docs/screenshots/about-desktop.jpg), [an article](docs/screenshots/article-phone.jpg).

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS 4, shadcn/ui (Base UI), GSAP, Lenis, a React Bits logo strip, Sanity for content and Tally for the enquiry form.

The preview shown when the link is shared is `src/app/opengraph-image.jpg`. It is a fixed picture, so changing the headline in Sanity does not change it.

## Run it

You need Node.js 22.21 or newer.

```bash
npm install
```

```bash
cp -n .env.example .env.local
```

```bash
npm run dev
```

Then open http://localhost:3000. Without a Sanity project ID the site shows the built-in content.

## Settings

Set these in `.env.local`, and in your hosting provider when you publish:

| Name | What it is |
| --- | --- |
| `NEXT_PUBLIC_TALLY_FORM_ID` | The ID at the end of the Tally form's link |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Shown at sanity.io/manage |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` |
| `NEXT_PUBLIC_SITE_URL` | The published address, for the share image. Not needed on Vercel or locally |

## Editing content

Open `/studio`, sign in to Sanity, make a change and press **Publish**. The site picks it up after about a minute; refresh twice if needed.

You can edit services, case studies, articles, team members, the testimonial and the site settings (home headline and photo, sample client names, closing line, contact details, your photo). If you use your own photo, turn off **Show 'Placeholder photo' caption**.

Menu labels, button text, the "How we work" steps and most page headings are in `src/content/` and `src/app/(site)/`.

## Set up Sanity from scratch

Only needed for a new Sanity project.

```bash
npx sanity login
```

```bash
npx sanity init --bare --project-name Harbourline --dataset production --visibility public
```

Put the project ID in `.env.local`, then upload the starting content and allow the local editing page:

```bash
npx sanity exec scripts/seed.ts --with-user-token
```

```bash
npx sanity cors add http://localhost:3000 --credentials
```

The upload never overwrites a document that already exists. A public dataset means anyone with the project ID can read published content, so keep private information out of it.

## Publishing online

1. Add the settings above to your host.
2. Run `npx sanity cors add https://your-address --credentials` so `/studio` works there.
3. Send a test enquiry from the Contact page and check that it reaches Tally.

## Checks

```bash
npm run lint
```

```bash
npm run build
```

`npm run lint` reports one warning, from the `<img>` inside the React Bits logo strip.

Lighthouse (mobile, local production build, 29 December 2026) scored 100 for performance, accessibility, best practices and SEO on repeat runs of the home page. The first runs after a rebuild scored 95 and 96 for performance.

## Still to do

- A test enquiry through the form.
- Real contact details and your own photo.
- Review `npm audit` before publishing.

## Files

- `src/app/(site)/`: the pages
- `src/components/`: header, footer, sections and motion
- `src/sanity/`: content types and loading
- `docs/`: the build brief, design proposal and screenshots
- `CREDITS.md`: photo credits
