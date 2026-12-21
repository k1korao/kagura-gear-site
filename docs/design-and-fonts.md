# KIKORA design and font sources

The homepage leads with the dark interactive brand story and KIKORA PLAY, followed by Artist 001. Product explorers live at /explore/glass and /explore/keycaps. Glass includes Core and Artist. Core has three form-study views: overview, surface and edge. Concept imagery does not establish final manufacturing specifications or announced collaborations.

## Typography

Tektur Variable (Fontsource, OFL) sets the original homepage display lettering. Manrope Variable sets Latin body text and most product titles. Chinese uses PingFang SC when available, then Noto Sans SC Variable, served in Unicode ranges. Manrope and Noto Sans SC are bundled locally via Fontsource (@fontsource-variable/manrope and @fontsource-variable/noto-sans-sc) with their OFL licenses. The supplied vector wordmark is not typeset.

Technical labels and numbers: Oxanium, unmodified variable font from the official Google Fonts repository. Copyright 2019 The Oxanium Project Authors. Licensed under the SIL Open Font License 1.1. The font is self-hosted at public/fonts/Oxanium-Variable.ttf and its complete copyright notice and license are retained at public/fonts/Oxanium-OFL.txt. The license permits use and embedding subject to its conditions; the font is not copyright-free. Do not sell the font on its own or remove its accompanying license.

Source: https://github.com/google/fonts/tree/main/ofl/oxanium
License: https://github.com/google/fonts/blob/main/ofl/oxanium/OFL.txt

The current KIKORA wordmark is the supplied A variant from `logo矢量图.zip`, including its kunai and chain. Its original vector paths are extracted from the PDF-compatible RGB Illustrator master and used in `KaguraWordmark.tsx`. The black/white foreground adapts to the surface; the original lime and pink offsets are retained. Do not substitute the B variant without the owner’s request. No WALLHACK logo or font file is included.

## Glass interactions

The public WALLHACK explorer was inspected for its behavior: https://wallhack.com/
Public reference resources: wh-explorer.js, wh-bundle-3d.js and wh-explorer.css, loaded by that page.

Artist Editions uses a fixed camera and an indexed rotating stage. A spring brings a single plate to each stop, swapping prints edge-on. Inspection adds tilt, flip and a moving reflection. All geometry, materials and motion are implemented locally. The viewer supports reduced motion and a CSS fallback.

## Adding products

Artist metadata is defined in src/app/explore/glass/artist/page.tsx. The glass design in GlassExplorer.tsx is concept geometry, not production CAD. Confirm actual specifications before introducing checkout.

## Artist collectibles and localized copy — October 2026

The homepage now tells a three-chapter story: independent creators, art taking physical form, and collecting as part of everyday life. The KIKORA wordmark, monochrome glass and playable keycaps anchor the hero collage. Creator collaboration and future editions are explicitly in development; no invented partners, editions sold, edition sizes or production specifications are presented as established facts.

English, Japanese and Simplified Chinese have individually authored copy dictionaries. The site defaults to English; unsupported language preferences fall back to English. A one-year `kagura-language` preference cookie controls server-rendered copy, document language, page metadata and customer welcome emails. Switching reloads the same URL, preserving collection hashes and the selected glass edition's `art` query. Browser auto-translation is discouraged with `translate="no"` and Google notranslate metadata. This is editorial localization, not a claim of human native-language sign-off.

Legacy demo cloth-pad product and collection URLs redirect into current collection pages. Their unconfirmed prices and retired purchase placeholders are no longer part of the visitor journey. Shipping and returns pages reflect the current prelaunch status.

## Current brand identity — 26 October 2026

The owner-supplied identity uses graffiti lettering, sharp cuts and displaced colour edges. Screen colours from `KIKORA logo_COLOR.jpg`: lime `#b4f528`, purple `#521be6`, pink `#f52882` and black. The website uses black and paper-white base surfaces, lime on dark surfaces, purple for readable links and controls on light surfaces, and pink for small offset details. Product artwork and glass/metal material colours remain independent of the UI palette.

The A wordmark with kunai and chain is used in navigation, footer, hero, product previews and social preview. `public/brand/kikora-wordmark-light.svg` is the original black A01 artwork and `kikora-wordmark-dark.svg` is white A02. Both are tightly bounded, transparent, original vector paths. The C single-letter mark is reserved for small icons and decorative emblems; it does not replace the complete website wordmark. New browser, Apple and social icons use `kikora-graffiti-*` filenames for cache separation. Older identity assets remain only for compatibility with existing references.

The homepage retains its multilingual story, glass-finish switch, interactive keycaps, artwork carousel, collection routes and prelaunch status. Reduced-motion alternatives are retained. Current previews are design studies and do not establish final product artwork or released collaborations.

Artist edition display names are separately authored in English, Japanese and Simplified Chinese and are shared by selectors, card labels, accessibility labels and detail panels. English lettering inside the artwork remains part of the artwork; the stable `art` identifiers and chosen edition survive a locale change.
