# Versalo landing page

One-page landing page for Versalo, a fictional product that translates Shopify stores into 30 languages in one click. Built with [Astro](https://astro.build) as a static site.

- **Live:** https://todosiichuk-versalo.netlify.app
- **Repo:** https://github.com/MishaTodosiichuk/Versalo

## What is on the page

- Headline: `Sell in 30 languages by Friday`
- Three benefit blocks
- Pricing card: Starter, $19/month
- Signup form (name and email) with inline validation and a success message, no page reload
- On a successful signup the page runs exactly:
  `window.dataLayer.push({event: "generate_lead", plan: "starter"})`
- SEO: title, meta description, Open Graph title/description/image, canonical link, JSON-LD (`Product` + `Offer`), `robots.txt`

## Stack and decisions

- **Astro, static output.** Pages ship as plain HTML and CSS. The only client JavaScript is one small script for the form.
- **System font stack, no images on the page, no third-party scripts.** This keeps the mobile PageSpeed score high. Google Tag Manager is not loaded on purpose; the page only pushes the event to `window.dataLayer`, so a GTM container can be added later without code changes to the form.
- **Validation:** name must not be empty (whitespace only counts as empty); email must match a simple `name@domain.tld` pattern. Errors are shown next to the field (`aria-describedby`, `aria-live`), the first invalid field gets focus, and the error clears as soon as the user edits the field.
- **Tracking:** `generate_lead` is pushed once, only after a valid submit. The submit button is disabled afterwards to prevent duplicate events.
- **No backend.** The task has no storage requirement, so the form does not send data anywhere. A real version would post to an API or an email service before showing the success message.
- **Canonical and `og:image` URLs are absolute** and built from `site` in `astro.config.mjs`.

## Project structure

```
public/
  og-image.png        1200x630 Open Graph image
  robots.txt
src/
  components/         Button, FormField, SeoHead
  data/               site meta, benefits, pricing plan
  layouts/            Layout.astro
  pages/              index.astro (only composes sections)
  scripts/            signup-form.ts (form behaviour)
  sections/           Hero, Benefits, Pricing, Signup
  styles/             global.css (design tokens, reset)
  types/              shared TypeScript types
  utils/              validation.ts, tracking.ts
```

## Run locally

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve the production build
```

```js
export default defineConfig({
  site: 'https://todosiichuk-versalo.netlify.app',
});
```

## Checks

- 390 px phone width: no horizontal scroll
- - PageSpeed Insights (production URL): 100 / 100 / 100 / 100 on mobile and desktop (Performance, Accessibility, Best Practices, SEO)
- Empty name and invalid email show errors next to the fields
- Valid form shows the success message without reloading; `window.dataLayer` receives exactly one `generate_lead` object
- Invalid submits push nothing to `dataLayer`

## How I used AI tools

I used Claude to plan the task and to draft the code step by step, in small reviewed changes. I tested every step myself before moving on.

What I reviewed in the generated code:

- **Behaviour against the spec:** exact headline text, exact `dataLayer.push` payload, and that it fires only on a valid submit and only once.
- **Security and robustness:** no `innerHTML` with user input (error text is set through `textContent`), no third-party scripts, JSON-LD built from data with `JSON.stringify`.
- **Performance:** no unnecessary client JavaScript, no web fonts, no images on the page.
- **Project hygiene:** shared pieces extracted into components, data and types instead of duplicated; pages kept minimal.