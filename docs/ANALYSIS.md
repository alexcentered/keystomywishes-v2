# keystomywishes.com + safecircl.com: analysis

*Captured 2026-11-27 from the public sites only (no logins). Raw captures: `/workspace/keystomywishes/raw`, `/workspace/safecircl/raw`.*

## What each site does

| | **KeysToMyWishes (KTMW)** | **safeCircl** |
|---|---|---|
| What it is | Digital vault and "personal affairs" organizer. You store documents, passwords, memories and final wishes. KTMW checks in with you on a schedule (daily to yearly) and, after the "Break the Glass" confirmation process, releases what you designated to the people you chose. A 36-page Personal Affairs Organizer is also sold as a print book, binder and interactive PDF. | Mobile app (still in development, launching on iOS and Android) for everyday safety check-ins. You schedule a check-in or tap "I'm OK". Your Trusted Circle is notified if you miss a check-in, and Plus users can attach a Secure Safety Page. |
| Who it's for | Retirees and older adults, parents and adult children planning ahead, private people (the testimonial), people who live alone. | Students, travelers, people on first dates, families, seniors and caregivers. |
| Value proposition | "Be prepared, be remembered." Your family isn't left searching, and your wishes stay private until they're needed. | "Peace of mind in one tap." Let the people you care about know you're safe, with no constant tracking. |
| Monetization | $60/yr service plan with a 14-day trial; organizer $12.99–$26.99; bundles $72.99–$86.99. | Founding-member pricing at launch: Free / Plus $5.99/mo / Family $12.99/mo. |
| Tech | Create React App single-page app, Apache on AWS EC2, Route 53, SES. Amazon Registrar. | Vite + React single-page app on the same Apache/AWS stack, Route 53, SES. Gandi registrar. |

**Feature mapping.** safeCircl is KTMW's **Keep In Touch check-in and emergency-contact escalation** made into a standalone, everyday product. In KTMW the public pages are `/keep-in-touch`, `/easy-steps`, `/break-the-glass` and `/why-it-matters`. The app side is `/CheckInPage`, `/CheckInResponse`, `/TimeSlot` and `/contacts`, backed by the `user/setusercheckins` and `user/usertimeslot*` APIs. safeCircl's "Secure Safety Page, shared only on a missed check-in" is the same idea as KTMW's conditional release of designated information. Both sites use the same phone number and the same "40 years of software development" story.

## Messaging overlap and gaps
- **Overlap:** check-ins, trusted or emergency contacts, privacy-until-needed, "peace of mind", and seniors with their adult children.
- **KTMW hides its strongest feature.** Check-ins and Break the Glass appear only on unlinked pages and in the Terms. The homepage leads with an organizer banner, and the 4-step "how it works" is not on Home.
- **The two sites don't mention each other.** safeCircl never says it comes from KTMW, and KTMW never mentions safeCircl, so there's no cross-sell.
- **safeCircl contradicts itself.** The circle is "maximum 6 people", but Plus and Family list "unlimited" trusted contacts. `/landing` shows older prices ($4.99/$9.99) and claims ("end-to-end encrypted", "no location tracking") that differ from `/`.
- **KTMW has inconsistent and old details.** The Privacy and Terms pages are dated Nov 2021. The Privacy Policy describes analytics while the site also runs Hotjar and a Facebook Pixel. "KeyToMyWishes" typo on About.

## UX and conversion
- **KTMW Home is about 7,200px long with nine stacked sections** and repeats CTAs ("Start trial", "Buy", "View organizer") without a clear primary path. There's no pricing on Home, and the main nav has only Home, Shop, About and Contact.
- **"Buy Now" and "Start trial" push users into the app with no context.** Shop prices are in small type inside long cards.
- **The legal pages can't be reached from the KTMW site** (there's no footer).
- **safeCircl's main CTAs go nowhere.** The App Store and Google Play buttons, every "Learn more", Privacy and Terms all link to `#`. There's no waitlist or email capture, so pre-launch interest is lost.
- **safeCircl is about 11,100px long on desktop and 18,600px on mobile.** Its FAQ has 20 items.

## SEO
- **safeCircl:** the `<title>` is the developer placeholder "keystomywishes-landing". There's no meta description, Open Graph or canonical tag. Content is client-rendered (an empty `<div id="root">`), and there's no sitemap (`/sitemap.xml` returns the app shell with HTTP 200).
- **KTMW:** the title is just "Keys To My Wishes". It has a meta description but no Open Graph or canonical tag. It's a client-rendered single-page app where every URL returns the same shell with HTTP 200, so missing pages never return 404. There are two `<h1>` tags on Home, about 35 orphan or duplicate routes (old landing pages, pitch decks), and the manifest still says "Create React App Sample" with the React logo as the touch icon.

## Accessibility
- Click handlers sit on `<button>` instead of links, so internal pages aren't crawlable or open-in-new-tab-able. FAQ accordions are built from divs. Gray `#74788d` text on light-blue cards is borderline for contrast. Gradient "clip-text" headings disappear in forced-colors mode. Videos have no captions.
- safeCircl has links with only `#` as their target, and its pricing table uses check icons with no text alternative.

## Performance (desktop, measured in headless Chrome)
- **KTMW:** about **7.6 MB transferred over 55 requests from 14 hosts**. The vendor JavaScript is 6 MB (1.6 MB gzipped) and the main bundle 1.5 MB. React is loaded twice (an unpkg copy plus the bundle), alongside jQuery, FontAwesome 4, 4.5 and 5 Pro, Swiper, GSAP, Lightbox and several Google Fonts. A broken font "stylesheet" points to an HTTP download page on 911fonts.com. Trackers: GA4, Hotjar, Facebook Pixel and Firebase. A 151 MB home video. **Public JavaScript source maps expose the full source, including credentials (see the README).**
- **safeCircl:** about **6.3 MB over 10 requests**, mostly multi-megabyte PNGs (1,000–1,900 px) shown at a few hundred pixels. The CSS is 425 KB.
- **v2 static site:** about 0.5 MB with no JavaScript framework (one small script), self-hosted WebP images and system fonts, and zero third-party requests.

## Concrete improvements (implemented in `v2/site`)
1. **Lead with the unique mechanism.** Put "store, check in, release only to the people you choose" in the hero, with the 4-step how-it-works plus Break the Glass on Home. That's what separates KTMW from cloud storage.
2. **One brand and a family of features.** Make safeCircl a KTMW feature, with a homepage spotlight and a dedicated `/safecircl/` page that safecircl.com can redirect to. Cross-sell both ways ("daily reassurance today, your wishes protected tomorrow").
3. **Transparent pricing on Home.** Show the three options side by side with one primary CTA (the 14-day trial). Put safeCircl's founding-member pricing in a real, accessible comparison table.
4. **Fix technical SEO and trust basics.** Static HTML, unique titles and descriptions, Open Graph and Twitter cards, canonical tags, a sitemap, a reachable footer with legal and contact links, and no trackers by default. Remove the source maps and rotate the exposed credentials (this has to be done on the server).
5. **Stop the dead ends.** Every CTA either goes to a working app URL or is clearly marked as "available at launch". Add a waitlist form when there's a place to send sign-ups, and resolve safeCircl's contradictions (circle limit, `/landing` prices and claims) before launch.

## Deployment note
The live KTMW app is a single-page app on the same domain (`/new-login`, `/new-signup`, `/products`, …). To serve this static marketing site at `keystomywishes.com/` without breaking the app, either move the app to a subdomain (for example `app.keystomywishes.com`) and update the CTA URLs, or route `/` and `/safecircl/` to the static files while everything else goes to the app. Point safecircl.com to `/safecircl/` with a 301 only after that's decided. No DNS changes have been made.
