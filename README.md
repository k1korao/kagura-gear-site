# KIKORA

KIKORA is a brand showcase for glass mousepads, metal keycaps and independent design studies. The site presents concepts and accepts contact and collaboration enquiries. It does not accept orders, take payments or redeem promotional codes.

## Stack and development

Next.js App Router, TypeScript, Tailwind CSS and React. Deploy the frontend and server routes on Vercel.

```sh
npm install
npm run dev
npm run lint
npm run build
node --test tests/newsletter.test.mjs
```

The default development address is `http://localhost:3000`.

## Current pages and interactions

- `/` and `/shrine`: brand story, original logo keycaps, local KIKORA PLAY coupon preview and Artist 001 glass preview with white and black alternatives.
- `/explore/glass`: Core and Artist glass mousepads. The retired Cover URL redirects to the glass index.
- `/explore/keycaps` and its collection pages: keycap concepts.
- `/about`, `/faq` and `/contact`: brand information and enquiries.
- Shipping, returns, privacy and terms pages describe the current showcase stage.
- Legacy shop and product routes redirect to the relevant showcase pages.
- English, Japanese and Simplified Chinese copy, keyboard controls and reduced-motion support remain available.
- The Artist glass gallery at `/explore/glass/artist` uses an indexed rotary stage. Tap the active illustration to lift it, move the pointer or drag to tilt it, and tap again or press Escape to return. Swipe, horizontal wheel, arrow keys and direct links are supported, including such as `?art=artist-001`. Edit translations and swatches in `src/lib/artist-editions.ts`. The first featured illustration is by 电音蟑螂. Slots 002–004 are intentionally blank.

The logo keyboard (#kikora-play) is a preview. Spelling KIKORA with the shuffled keys or a physical keyboard shows only a DEMO code. No input is sent to a server, no codes are allocated and no checkout discount is active. For a separate offline batch of 50 inactive candidates, run `node scripts/generate-coupon-batch.mjs ../KIKORA-PLAY-02.csv` using a new private destination. Never publish the inventory. A live campaign requires confirmed terms, Shopify discounts and a server-side claim ledger. Product images are concepts, and do not establish stock, final specifications, prices or release dates.

## Contact and email updates

The public inbox is `official@kikoragear.com`. Set it in `src/lib/site.ts` for the contact form recipient, public links, policies, structured data, email-app fallbacks and newsletter replies and unsubscribe requests. Legacy `NEXT_PUBLIC_SUPPORT_EMAIL` and `CONTACT_TO_EMAIL` overrides are ignored.

`POST /api/contact` sends enquiries through Resend. `POST /api/newsletter` sends a welcome email and a separate internal notification. Configure these server-side variables in Vercel, using a sender domain verified in Resend:

- `RESEND_API_KEY`
- `CONTACT_FROM_EMAIL`
- `NEWSLETTER_FROM_EMAIL` (falls back to `CONTACT_FROM_EMAIL`)

Never commit credentials. `.env.example` contains public defaults and empty placeholders for server credentials and sender addresses. Missing email configuration returns a clear unavailable response and an email-app fallback. Do not test the live forms with invented addresses.

All subscribers receive the same English studio letter in HTML and plain text. English, Chinese and Japanese links lead to `/letters/welcome/en`, `/letters/welcome/zh` and `/letters/welcome/ja`. The translations share the email template and never include recipient data. Edit the copy in `src/lib/newsletter-copy.ts`.

Newsletter notifications go to the three team inboxes listed in `src/app/api/newsletter/route.ts`. This feature does not store a subscriber database, deduplicate signups, schedule campaigns or manage an unsubscribe list. The existing reply-to-unsubscribe contact option remains available. Release buttons open a shared, localized email dialog in place. The collection preview changes with the entry point; all signups use the same newsletter and consent. The newsletter tests mock all provider calls and send no email.

Mail APIs allow the current `kikoragear.com` and `www.kikoragear.com` origins, plus same-origin requests for previews and local development. Origin checks are not authentication for non-browser clients.

## Vercel deployment and domain connection

Import the GitHub repository into Vercel and use the default Next.js build configuration (`npm run build`). The production source of truth is the commit shown by the Vercel production deployment; a local working branch is not necessarily deployed.

`NEXT_PUBLIC_SITE_URL` defaults to `https://kikoragear.com`. It sets canonical links, social metadata, robots and sitemap URLs.

Add the root and `www` hostnames in Vercel Settings > Domains. Copy the exact DNS records shown there into the domain's active DNS provider. Website hosting, domain registration/DNS and mailbox delivery are separate services. Preserve existing mail-related MX, SPF, DKIM and DMARC records when changing website DNS. No commerce platform is required to run this showcase.

After deploying, check the homepage, collection pages, contact page, all three languages, `robots.txt` and `sitemap.xml`. Verify email delivery only with an authorized real test address.

## Search and assets

Search metadata and structured data are generated from the site configuration. The supplied KIKORA logo, emblem and keycap glyph assets remain unchanged. Asset and design notes are in `docs/`.
