# Build Notes

## Structure decisions

- The deployment surface is `dist/index.html`, `dist/styles.css`, `dist/main.js`, four thin stub pages (`blog.html`, `coach.html`, `privacy-policy.html`, `terms-of-service.html`), and `dist/images/`. No framework, no build step.
- Sections use semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `footer`) and a single H1 in the hero for crawlability and assistive technology.
- The hero lead form (Full Name, Phone, Program) is the primary conversion path. It has no backend: `main.js` intercepts submission, runs native HTML5 validation, and shows an inline confirmation message. Wire it to a real CRM or email endpoint before launch.
- The "Our Programs" nav dropdown is a `<button>` plus `<ul>` pair, enhanced by `main.js` (click toggle, outside-click close, Escape close, `aria-expanded` sync) and additionally usable via CSS `:hover`/`:focus-within` at tablet width and up. Below 768px the whole primary nav collapses behind a hamburger toggle.
- The five dropdown items (Adult BJJ, Adult Muay Thai, Kids BJJ, Teen BJJ, Teen Muay Thai) link to the two Programs columns (`#programs-kids`, `#programs-adult`) since the source content only splits programs by Kids vs. Teen/Adult, not by five distinct sub-pages.
- Icon badges and check marks are inline SVG (no icon font/library dependency).
- Images use fixed `width`/`height` attributes to prevent layout shift; only the hero image is `loading="eager"` with `fetchpriority="high"`, everything else below the fold is `loading="lazy"`.

## Fixes applied versus the original sixthsensemma.com

- Every phone link uses `tel:+14699727800` (the original mixed in an incorrect `tel:4639727800`).
- Footer email and phone are two separate links with matching anchor text and `href` (the original pointed an email-text anchor at a phone number).
- No empty heading elements.
- Meta description spells "Coppell" correctly.
- Added `og:image` (1200x630) and matching Twitter card image, which the original lacked.
- Added `LocalBusiness` (`SportsActivityLocation`), `Organization`, and `WebSite` JSON-LD, which the original lacked.
- The two "start a free trial now" style CTAs that share the same role (hero form submit, safety-band pill button) use identical wording, `Free Trial - Start Now`. The final-CTA button intentionally keeps its own distinct wording (`Get Stronger Now - Free Trial`) since it closes a different section with different framing.

## SEO, AEO, and FEO

- Canonical, robots, Open Graph, Twitter card, and the three JSON-LD types are all present. See [seo-aeo-feo.md](seo-aeo-feo.md).
- "Sixth Sense" appears naturally in the hero's first paragraph, in the safety-band H2, in an image alt attribute, and in the footer About block, satisfying the keyword-placement requirement without stuffing.
- `blog.html`, `coach.html`, `privacy-policy.html`, and `terms-of-service.html` are placeholder pages marked `noindex` and left out of `sitemap.xml` until they have real content.

## Local preview convenience file

`dist/preview.html` is a self-contained snapshot of `index.html` with `styles.css`, `main.js`, and the in-page images inlined as data URIs, so it renders correctly by double-clicking it directly (no `php -S` needed). It is `noindex, nofollow`, has no canonical tag, and carries a fixed "LOCAL PREVIEW BUILD" banner so it is never mistaken for a real page. It is not linked from anywhere on the site and is excluded from `sitemap.xml`. Regenerate it after editing `index.html`, `styles.css`, or `main.js` (see the PowerShell steps used to build it, or ask to have it rebuilt); otherwise it will drift out of sync with the real page.

## Visual fidelity pass (2026-08-22)

The first build used invented placeholder colors, a hand-drawn logo, and generated placeholder graphics instead of the real brand. Since this environment has internet access, the real sixthsensemma.com page and its Elementor CSS were fetched to extract the actual palette, typography, and photography, then applied here:

- The header and hero now share one continuous dark zone using the site's real `Hero-Background.webp` texture, matching the live site (the original build wrongly used a solid white sticky header).
- The header logo is the real "6th / Sixth Sense Martial Arts" wordmark PNG, not a hand-drawn SVG.
- Header nav links, the tagline, and the contact links are white/light grey (`#E6E6E6`) with dark-red (`#BA0000`) mail/phone icons, matching the real header, which sits on a dark background rather than white.
- CTA buttons (`.btn-primary`, `.btn-pill`) use the real button treatment: `linear-gradient(180deg, #FF4141, #D10000)`, a soft red glow (`box-shadow: 0 0 10px rgba(255,0,0,0.5)`), and a fully rounded pill shape. "Meet The Coach" now uses this same style instead of a black outline button, matching the source CSS (every CTA on the real page shares this one button style).
- The badge pill ("Strength, Confidence, and Community Awaits") is transparent with a subtle white border, not a red-tinted pill.
- The benefits section now has all five real cards in the real color order (red `#EB0000`, white, white, black, white) instead of three invented ones, uses the real "We're A Community..." Frame-82 icon strip image, and includes the real "We'll Help You Develop Your 'Sixth Sense'..." card copy, which now carries the primary keyword naturally.
- The safety band and Open Mat section use the real texture backgrounds (`safety-bg.webp`, and a dark purple `#5E0043` with `openmat-bg.webp`) instead of invented solid reds.
- Every placeholder photo (hero, coach, safety band, mission, coaching) and the two Programs-column photos are now the academy's real photography, fetched directly from the live site rather than generated. See [asset-list.md](asset-list.md) for the full mapping and what still needs optimization.
- Heading color is now `#0E0E0E` (matching the real site) instead of inheriting the body text color.

## Known placeholders to replace before launch

See [asset-list.md](asset-list.md) for the full list: the Open Graph image, schema `geo` coordinates, `openingHours`, and `sameAs` social links are still placeholders. The `hero-training.png` re-encode also needs real compression.

## Verification targets

Checked rendering at 375px, 768px, and 1440px using the PHP preview server (`php -S localhost:8000 router.php`). Verify the lead form, dropdown navigation, focus styles, phone links, metadata, structured data, and all image alt text again after swapping in real content and photography.

## Adult BJJ Classes page (2026-08-22)

`dist/adult-bjj-classes.html` is a standalone page with its own `dist/adult-bjj-classes.css` and `dist/adult-bjj-classes.js`, deliberately not sharing `styles.css`/`main.js` with the homepage. The two pages use different measured palettes and typefaces (this page is Bebas Neue + Poppins on `#121212`/`#1B1D1B`, the homepage is Bebas Neue + Montserrat on `#0A0A0A`), so a shared stylesheet would force one page's design onto the other. The header, footer, and interaction patterns (hamburger nav, dropdown, focus handling) are intentionally parallel to the homepage's for consistency, just re-implemented against this page's own tokens.

- The whole page is dark by design (per the brief); the only light surface is the "Our Programs" dropdown flyout at tablet width and up, matching the same pattern used on the homepage.
- The repeating "Free" / "GET MY Class PASS!" block appears three times as plain duplicated markup (after the Transform section, after the Physical & Mental Health section, and after the FAQ) rather than being templated with JS, since this is a no-build static site.
- "Only 11 Passes Remaining!" is rendered as a plain string instead of the original's broken `[11]` merge-tag placeholder. Wire it to a real inventory variable before launch; until then it's a hardcoded number that will need manual upkeep.
- The `GET MY Class PASS!` buttons link to `index.html#trial-form`, reusing the homepage's native lead form, since this page has no lead-capture backend of its own and the real site's button targets a third-party embed this static rebuild does not replicate.
- The FAQ accordion is a plain `<button aria-expanded>` / `<div hidden>` pair per question, single-open (opening one closes the others), built with `adult-bjj-classes.js`. No animation library.
- The FAQ content is entirely replaced per the brief: the live page has kids-program Q&A mistakenly left on the adult page, so this rebuild ships nine new adult-focused questions and answers instead, and the FAQPage JSON-LD matches the new content.
- Breadcrumbs (Home > Our Programs > Adult BJJ Classes) are rendered visibly in the hero and mirrored in `BreadcrumbList` schema. "Our Programs" points to `index.html#programs` since there is no dedicated programs index page in this static rebuild.
- The footer Google Map is a keyless `google.com/maps?...&output=embed` iframe for the Coppell address, avoiding any API key requirement.
- `dist/brazilian-jiu-jitsu-preview.html` is the local preview convenience file for this page (same pattern as `dist/preview.html` for the homepage): a self-contained snapshot with `adult-bjj-classes.css`, `adult-bjj-classes.js`, and all images inlined as data URIs, `noindex, nofollow`, no canonical tag, and a fixed "LOCAL PREVIEW BUILD" banner. Not linked from the site and excluded from `sitemap.xml`. Regenerate it after editing the real page files.

## Adult BJJ Classes: pixel-measurement correction pass (2026-08-22)

The first pass of this page used invented spacing and a 4-column grid for the benefits section. It was corrected against a set of exact measurements taken from the live page at a 1432px viewport:

- Container widths are fixed custom properties: outer 1417px, standard content 1140px, wide 1240px, each two-column-row column 570px, benefit cards 519px, body copy capped at 1010px. Split rows use `gap: 0` at desktop since two 570px columns sum to exactly the 1140px standard width with no gutter between them.
- Bebas Neue headings now use `line-height` equal to `font-size` everywhere (H1 40px/40px, H2 38px/38px, card titles 26px/26px, the giant "Free" 200px/200px at desktop), matching the tight leading called out as a defining feature of the design. Body copy is the only text with loose leading (16px/24px).
- Section padding dropped from the original `3.5rem`-`4rem` (56px-64px) down to the measured values: outer sections use `0 10px`, with an inner `.content-block` wrapper carrying `40px` padding for actual vertical spacing; cards use `10px` padding; hero uses `0 120px` at desktop.
- The benefits section was rebuilt from a 4-column grid into two 570px-wide columns of four stacked 519px cards each, collapsing to one column on mobile, per the correction.
- Image display sizes are locked to the measured values via CSS (`max-width: 550px` on `.split-image`) rather than stretching to fill their column.
- The hero was given an explicit `min-height: 373px` at desktop, since `0` vertical padding alone doesn't account for the section's measured height. This is an inferred value, not a value given directly for padding.

**Known unresolved conflict in the measurement brief:** section 4 states benefit cards are "around 243px" tall while their containing column (four stacked cards) is "around 287px." A column of four 243px cards cannot itself be only 287px, so these two numbers can't both be literal. This build followed the explicit per-element values (card padding 10px, card width 519px, font sizes) rather than trying to force a 287px column height, since that would require shrinking the cards well below their specified size. Flagging this rather than silently picking one number.

**On the "verify total page height is ~8107px" request:** this environment's headless Chrome does not reliably honor requested viewport dimensions here (documented separately; it can also risk interacting with the user's real, already-open browser instead of an isolated instance), so no automated screenshot or height measurement was attempted. All values above were applied directly in code and can be verified by reading the CSS, but the resulting total page height was not independently measured. Check `document.body.scrollHeight` in the browser console at a 1432px window width to get the real number.

## Adult BJJ Classes: structural correction pass (2026-08-22, second pass)

A second correction added structure that was missing from the original brief:

- **Hero lead form**: `#topform` now sits in the hero next to the H1/breadcrumb, a real native form (Full Name, Phone, Email, submit) styled as a `#1B1D1B` card, since the live page's GoHighLevel iframe embed fails to load there (renders at 0 height, a bug not worth replicating). The `<form>` is wrapped in an HTML comment explaining it's a stand-in for the real CRM embed and showing the iframe snippet to drop in later.
- **CTA blocks are sections, not buttons**: the three repeating "Free" blocks are now full-width `<section class="cta-block">` elements with `background: transparent`, containing two `<h2>` elements ("Free" and the subheading) and an anchor (not a button) linking to `#topform`.
- **Section backgrounds and heights are forced explicitly**: every section from the hero through the FAQ now carries an exact `min-height` at the 1024px breakpoint (hero 373px, Transform 772px, Benefits 590px, CTA 1 453px, Health 479px, benefits heading 260px, the four benefit rows 307/331/331/283px, CTA 2 473px, Outcomes 772px, FAQ 1068px, CTA 3 473px, Map 465px) matching the brief's per-section measurements directly, rather than letting them emerge from padding alone. Each was checked by hand to confirm its actual content (text, image, or cards) fits inside the forced height without overflowing it.
- **Benefit cards are four rows of two**, each row its own `<section>` at `#121212`, not a 4-column grid or two long columns.
- **Google Map** is now its own section between CTA 3 and the closing section, a keyless embed sized up to 1397x445 at desktop.
- Closing section and footer both now use `background: transparent` as specified.

**Unresolved conflict, flagged rather than silently resolved:** the brief asks for "Closing + Footer" to total 616px, but the closing section's own image is specified at 550x732, which alone is larger than that budget. By hand-calculation (not a live measurement): the sixteen sections with forced heights sum to approximately 7492px; adding a header at ~62px brings it to ~7554px. The closing section plus footer, sized naturally around their real content (the 732px-tall image dominates), comes to roughly 1090px rather than 616px. That puts the estimated total around **8580-8600px**, about 470-490px over the 8107px target, and that gap is attributable entirely to this one conflict. This is a hand calculation using the exact CSS values, not a rendered measurement; ask for `document.body.scrollHeight` in a real browser at 1432px width for the authoritative number.

## Internal links use the live addresses (changed 2026-11-30)

Links use the public address (`/adult-bjj-classes/`, `/blogs/page/2/`), and
CSS, scripts and images use paths from the site root (`/styles.css`,
`/images/logo.png`). Never put `blog/`, `services/` or `.html` in a link.
`dist/.htaccess` loads the file from its folder without changing the address.

The exception is `/coach.html`, left as it was until the client decides.

Opening a file directly from disk no longer works. Preview with
`php -S localhost:8000 router.php`. If an address rule changes in
`dist/.htaccess`, change `router.php` to match. Tracking fires in local
previews too, so block it when testing.

## The blog listing is generated - never edit dist/blogs.html by hand

`dist/blogs.html` (and `dist/blogs-2.html`, `-3.html`, …) are build output. Any
manual edit is overwritten on the next run. The sitemap is generated too.

**To add a post:**

1. Add the post's `.html` file to `dist/`.
2. Add its entry to `project-docs/posts.json`:
   ```json
   {
     "slug": "your-post-slug",
     "title": "The post's H1",
     "image": "images/your-featured-image.webp",
     "date": "2025-03-14T12:00:00+00:00",
     "category": "Martial Arts"
   }
   ```
   `slug` must match the filename without `.html`. `date` drives the ordering -
   use the full ISO timestamp from the post's `article:published_time`, because
   several posts share a publication day and a date-only value makes the sort a
   tie. An `excerpt` field is no longer needed: the cards render the image and
   the title only (see below). Existing entries keep theirs harmlessly.
3. Run:
   ```
   node project-docs/build-blog.js
   ```

Posts sort newest first, repaginate at 9 per page, and the sitemap rewrites
itself. Page 1 stays `blogs.html` so `/blogs/` remains the clean canonical;
later pages are `blogs-2.html` onward with `rel="prev"` / `rel="next"` and a
canonical pointing at their own URL. Listing pages left over from a previous,
longer run are deleted automatically.

`dist/blog/blogs-template.html` is the shell the script fills, via three markers:
`<!-- HEAD-LINKS -->`, `<!-- POSTS -->` and `<!-- PAGINATION -->`. Edit the
template to change the listing's layout, then re-run the script.

**Note:** the template is in `dist/blog/`. `dist/.htaccess` sends direct
requests for it to an address that returns the 404 page.

## Blog posts carry no tag section (standing rule)

Blog posts do **not** have a tag / tag-pill section at the foot of the article.
This was decided after the section was built and removed three separate times;
it is not wanted on any post, present or future.

- Do not add `<div class="ap-tags">`, `.ap-tags-label` or `.ap-tag-list` markup
  to any post.
- The matching CSS has been deleted from `dist/styles.css`. Do not restore it.
- If a future content spec lists tag pills for a post, that instruction is
  superseded by this rule - leave them out and say so.

The reference pages on sixthsensemma.com do show tag pills. They are
deliberately not reproduced.

## Post table of contents: H2s, falling back to H3s (2026-09-18)

The "On this page" list in each post's sidebar is **static HTML, written into
the page when the post is built**. There is no JavaScript that builds it:
`dist/main.js` contains no TOC code at all, and the site deliberately avoids
JS-injected content. So the rule below lives in the page generator, not in a
script shipped to the browser.

**The rule:** build the TOC from the article body's `<h2>` headings. If the body
contains **no** `<h2>` at all, build it from the `<h3>` headings instead.

- 30 of the 31 posts have H2 sections and are unaffected.
- `/mixed-martial-arts-training-gloves/` has no H2 anywhere in the article: the
  client wrote 13 `<h3>` sections with 37 `<h4>`s beneath them, skipping the H2
  level entirely. Its heading levels are reproduced exactly as written (see the
  client issue log); only the TOC compensates, giving 13 entries instead of an
  empty list.
- The fallback picks one level for the whole list, never a mix, and it never
  changes the heading levels in the article.
- The FAQ heading is not part of the TOC on any post.

If a future post has the same problem, the same fallback applies. Do not
"fix" such a post by promoting its H3s to H2s: that would change the client's
content.

## Listing cards show image + title only (standing rule)

The blog listing cards on `dist/blogs.html` deliberately show **only** the
featured image and the post title. There is no excerpt / summary paragraph
beneath the heading.

- `cardHtml()` in `project-docs/build-blog.js` must not emit a
  `.bl-card-excerpt` paragraph.
- The matching CSS has been deleted from `dist/styles.css`. Do not restore it.
- The `excerpt` field in `posts.json` is now unused. It is left in place on the
  existing nine entries but nothing renders it, and new entries do not need it.

This sits alongside the "no tag section on blog posts" rule above: both are
elements that were built, shown to the client, and removed on request.

## Homepage type scale (2026-12-01)

H1 56/48/34px, H2 36/30px, H3 20px, body 17px, labels and buttons 16px, small
print 14px. The last four are the `--fs-*` settings in `styles.css`. The red
card heading (33.6px) and quote marks (40px) are display type, so they are
exceptions. `.home-page` on the homepage body limits changes to classes other
pages share, such as `.btn`, `.card` and the form styles.

The live "Ready to feel challenged" section has small centred ticks, 24px
semibold text and no final full stop. Do not copy those. The smaller images in
Mission and Coaching and the centred Open Mat list do follow the live design.

## Homepage lives at dist/index.html (2026-09-13)

The homepage is `dist/index.html`, the only filename every web server resolves
at `/` without configuration. `.htaccess` also sets `DirectoryIndex index.html`
explicitly.

History, so this doesn't recur: `index.html` was 0 bytes from the initial commit
onward. The working homepage markup had been recovered into
`dist/Home Preview.html` (see the one-file-per-page memory note on the earlier
data loss) and never renamed back. It has now been moved to `index.html`
byte-for-byte (md5 unchanged), and `Home Preview.html` no longer exists. Do not
recreate a second homepage file under any other name.

Every page's header "Home" link and header logo point at `index.html`, as does
the "Back to Home" button on the four stub pages. `build-blog.js` lists `/` at
priority 1.0 - the single highest value in `sitemap.xml`.

## Tracking (added 2026-11-30)

Every page except `coach.html` (on hold) carries:

- **Placed directly:** GTM-59STFLVB, plus GT-TWD6JX4D and AW-16650946865 through
  one shared gtag.js load. GTM does not load either of those two IDs.
- **Loaded by GTM:** Meta Pixel 2299756260388351. Do not also hardcode it, or
  page views are counted twice.

New pages must copy both blocks: one in `<head>`, one just after `<body>`.

## Prepared for launch: on hold for the client (2026-11-30)

**Nothing in this section has been applied.**

**Category redirects.** Add to `dist/.htaccess` just after the `blogs/page/1` rule:

```apache
RewriteRule ^category/(blog|martial-arts|uncategorized)(/.*)?$ /blogs/ [R=301,L]
```

**Landing, thank-you and dummy pages.** Rebuild or redirect each one once the
client answers. Do not redirect `/thank-you/` before checking where the form
sends people and whether an ad conversion uses that address.

**LeadConnector embed**, exactly as on the live homepage, five programme pages,
landing page and dummy page. Confirm the form is active before using it. It
would replace the six `#trial-form` forms. The contact form needs its own
decision, because this form may not suit general enquiries.

```html
<iframe
  src="https://api.leadconnectorhq.com/widget/form/dVlLp1wm2gMSBE7TytnS"
  style="width:100%;height:100%;border:none;border-radius:3px"
  id="inline-dVlLp1wm2gMSBE7TytnS"
  data-layout="{'id':'INLINE'}"
  data-trigger-type="alwaysShow"
  data-trigger-value=""
  data-activation-type="alwaysActivated"
  data-activation-value=""
  data-deactivation-type="neverDeactivate"
  data-deactivation-value=""
  data-form-name="Sixthsense Landing Page Form"
  data-height="885"
  data-layout-iframe-id="inline-dVlLp1wm2gMSBE7TytnS"
  data-form-id="dVlLp1wm2gMSBE7TytnS"
  title="Sixthsense Landing Page Form"
></iframe>
<script src="https://link.msgsndr.com/js/form_embed.js"></script>
```

**Placeholders.** Nothing links to `dist/blog/blog.html` or
`dist/terms-of-service.html`. Both can be deleted once approved.

## Bump `?v=` on every page whenever dist/styles.css changes (standing rule)

Every page links the stylesheet as `href="styles.css?v=NN"`. **Any change to
`dist/styles.css` must be followed by incrementing that number on every page in
the same commit.** Without it, a browser that has already loaded the site keeps
serving the cached stylesheet and the change simply does not reach it — the
edit looks like it did nothing.

This is not hypothetical. It cost two rounds of debugging on 2026-11-16: a CSS
fix was applied correctly, the version string stayed at `v=52`, and the change
was reported as "did not work" when it had in fact landed.

**Do all of them, not just the pages you touched.** The version is per page, so
a partial bump leaves the rest cached.

### The state found on 2026-11-16, before the bump to v=53

Three different link forms were live at once, which is how the five programme
pages ended up 29 versions behind the blog:

| Form | Count | Which pages |
|---|---|---|
| `styles.css?v=52` | 158 | all blog posts, all listing pages, `blogs-template.html` |
| `styles.css?v=23` | 5 | **the five programme pages** — `adult-bjj-classes`, `adult-muay-thai-classes`, `kids-bjj-classes`, `teen-bjj-classes`, `teen-muay-thai-classes` |
| `styles.css` (no version at all) | 5 | `index.html`, `blog.html`, `coach.html`, `privacy-policy.html`, `terms-of-service.html` |

The five with no query string had **no cache-busting mechanism at all** and
would have served a stale stylesheet indefinitely. All 168 files were put on
`?v=53` together, so one find-and-replace covers the whole site from now on.

### Why this is a find-and-replace and not a build step

`project-docs/build-blog.js` does **not** write the stylesheet link. It reads
`dist/blog/blogs-template.html` and substitutes content markers, so the link comes
from the template verbatim. That means:

- The 16 generated listing pages inherit whatever version
  `dist/blog/blogs-template.html` carries, so bumping the template and re-running the
  build covers all of them in one edit.
- Every other page — the 150 article and programme pages — holds its own copy
  of the string and has to be rewritten directly.

A one-line rewrite over `dist/*.html` handles all three forms at once:

```
href="styles.css(\?v=\d+)?"  ->  href="styles.css?v=NN"
```

Run it over every `.html` in `dist/`, then confirm with:

```
grep -ho 'href="[^"]*styles\.css[^"]*"' dist/*.html | sort | uniq -c
```

which should print exactly one line.

## The site header is duplicated in every page and must be edited everywhere

**Clear at the top of the page since 2026-12-01.** Every page with the header
needs `hero-dark` or `hero-light` on its body, matching what is behind the
header. **New blog posts need `hero-light`.** Without either class, the header
stays solid and does not overlap the page. `main.js` adds `.is-scrolled` past
80px and while the mobile menu is open. It is also solid without JavaScript. A
negative margin slides the page up behind the header, and the first section
gets `--ss-header-h` back as padding. A new page layout needs its own padding
rule. The `--hd-*` settings hold each state's colours. On light pages, CSS clips
the logo image to the 6th mark and shows a text wordmark beside it. The
paragraph below describes the solid state. Book Now matches the footer button
except at the top of light pages, where it is black.

**Replaced 2026-11-30 with one bar, made matte dark on 2026-12-01.** It is 76px
tall with no border. `--ss-dark` (#121212) sets the header and footer colour. Both
use the whole `logo-header.png`, at 58px in the header and 62px in the footer,
and share the Book Now styles. The current page is red. The announcement
strip and red wedges are gone. The header, page content and footer are all
1320px wide, set by `--max-width`, with 26px side padding. Article text stays at
68ch.
`main.js` adds `.is-scrolled` for the shadow. Keep the `.ss-header` prefix on
every header selector. `--ss-header-h` sets the bar height, the article contents
offset and the enquiry form offset. `--ss-drop-gap` sets both the dropdown gap
and its hover bridge. The homepage address strip (`.topbar`) is separate.
Where the notes below differ, this paragraph is current.

**Replaced 2026-11-21 with the two-bar design** (white announcement strip over a
black nav bar with red clip-path wedges). The markup lives in **165 separate
HTML files** and nothing generates it.

**`project-docs/build-blog.js` does NOT write the header.** It reads
`dist/blog/blogs-template.html` and substitutes content markers, exactly as with the
stylesheet link. So:

- The **16 generated listing pages** inherit the header from
  `dist/blog/blogs-template.html`. Edit the template, re-run the build, done.
- The **149 other pages** each hold their own copy and must be rewritten
  directly.

**This is the same shape of problem as the `?v=` version string, and the same
answer: one scripted find-and-replace over `dist/*.html`, never a manual pass.**

### What the header looked like before, and why there were three states

| State | Count | Which pages |
|---|---|---|
| `<header class="bl-header">` | 159 | every blog post, every listing page, `blogs-template.html` |
| `<header class="site-header">` | 6 | `index.html` and the five programme pages — **a different header entirely** |
| no header at all | 4 | `blog.html`, `coach.html`, `privacy-policy.html`, `terms-of-service.html` |

**The four with no header are 25-line stub pages with no footer either.** They
were left alone; adding a full header to an empty placeholder would be worse
than the gap. **If those pages are ever filled in, they need the header and the
footer added.**

### Invariants to preserve on any future header change

1. **One shape, everywhere.** After the 2026-11-21 pass there is exactly **one**
   distinct header string, 3,785 bytes, in all 165 files. The only per-page
   difference is a single `aria-current="page"` attribute: on **Home** for
   `index.html`, on **Programs** for the five programme pages, on **Blogs** for
   the other 159. A verification script should assert "one distinct shape once
   `aria-current` is stripped" — that is a stronger check than eyeballing a few
   pages.
2. **The header needs `main.js`.** The hamburger, the Programs dropdown and the
   Escape handler live there. `main.js` was added to the five programme pages
   in this pass for that reason; they previously loaded only their own
   `<page>.js`. **Any page carrying the header must load `main.js`.**
3. **Bump `?v=` in the same commit** (see the section above). This pass went
   `v=53` to `v=54`.
4. **The sticky header was 134px tall** (44 + 90); it is now 76px, set by
   `--ss-header-h`. Anything positioned against
   the top of the viewport has to clear it — `.article-page .ap-toc` was moved
   from `top: 120px` to `top: 150px` for exactly this reason. Check for others
   before changing the header's height.

### Dead CSS left behind deliberately

The old `.bl-header`, `.site-header`, `.site-nav`, `.nav-toggle` and
`.header-cta` rules are **still in `dist/styles.css` and are now unused**. They
were left in place rather than deleted in the same pass that rewrote 165 files,
to keep the blast radius of one change small. **Deleting them is a safe,
separate job** — grep for those class names across `dist/*.html` first and
expect zero hits.

## The site footer is duplicated in every page and must be edited everywhere

**Rebuilt 2026-11-30 in matte #121212, which the header now matches.** It has a
brand column, three link columns and a white Book Now pill in the shared
1320px container, with no dividers between columns. The wedge, the large "Try a Class
for Free!" block, the "Schedule a Trial" wording and the red rules are gone. The
wide style reset is gone too, so each rule sets its own type and spacing. The
footer sits above the programme pages' grain overlay, and the header sits above
the footer. Where the notes below differ, this paragraph is current.

Replaced 2026-11-21 with the five-column design (`.ss-footer`). Same situation
as the header: **`project-docs/build-blog.js` does not inject the footer.** It
reads `dist/blog/blogs-template.html` and substitutes `<!-- POSTS -->`,
`<!-- PAGINATION -->` and `<!-- HEAD-LINKS -->` only. The 16 listing pages
therefore inherit the footer from the template — edit the template, then
rebuild — and the other 149 pages each carry their own copy.

Before the replacement:

| Footer markup | Files |
| --- | --- |
| `<footer class="site-footer" id="contact">` | 165 |
| no footer at all | 4 — `blog.html`, `coach.html`, `privacy-policy.html`, `terms-of-service.html` |

Those four are 25-line stub pages with no header either. They were left alone.

Invariants to preserve when the footer changes:

1. **One canonical string, byte-identical in all 165 files.** Unlike the
   header, the footer carries no `aria-current`, so there is no permitted
   per-page variation at all. Verify with a hash of the
   `<footer class="ss-footer" ...>...</footer>` block across `dist/*.html`;
   the expected answer is one distinct shape.
2. **All styling lives in `dist/styles.css`**, in the `.ss-footer`-scoped
   block at the end of the file. The HTML carries zero inline styles.
3. **Every footer selector must be prefixed with `.ss-footer`.** This is
   load-bearing, not tidiness — see the next section.
4. **Bump `?v=` on every page** in the same commit, per the rule above.
5. No PHP include, no JS injection, no build step. Pure static HTML.

### Why every footer rule carries a `.ss-footer` prefix

`styles.css` is linked **before** each page's own stylesheet, so on an equal
specificity tie **the page wins**. A page rule like `.redesign-page p`
(0,1,1) therefore beats a plain `.ss-ftag` (0,1,0).

The first cut of the footer block used single-class selectors and was visibly
different on the five programme pages: the tagline rendered at 16px instead of
14px, the column headings lost their 20px bottom margin, the copyright line
turned white, and the page's FAQ `summary` styling padded the "Our Programs"
disclosure row from 42px to 86px. Total footer height varied from 424px to
469px across pages that should have been identical.

The fix was to prefix every selector with `.ss-footer`, reaching (0,2,0) or
better, plus a `.ss-footer .ss-footer-main *, .ss-footer .ss-footer-bottom *`
reset that re-inherits the font properties page rules would otherwise reach
directly. **Do not drop the prefix from any selector.** The same trap applies
to any future shared component.

### The copyright year is static

The footer prints `© 2026` as literal text. There is no build step that
writes the footer, so nothing can substitute the year automatically, and the
project is deliberately JS-free for content. **Update it by hand each
January**, in all 165 files, with the same scripted find-and-replace used to
apply the footer. The previous footer had an empty
`<span id="copyright-year">2026</span>` hook that nothing ever populated; it
was not carried over.

### Poppins weight coverage is incomplete

The header and footer both specify Poppins. **159 pages load only
`Poppins:wght@400;600`**, while the footer uses 700 (headings, CTA, button)
and 800 (the "FOR FREE!" line), so those weights are **synthesised** by the
browser on most of the site. The five programme pages load
`Poppins:wght@300;400;500;600;700;800;900` and render them properly, which is
why the CTA button measures 172px there and 171px everywhere else.

`index.html` loaded no Poppins at all until 2026-11-21 and rendered the header
and footer in the Segoe UI fallback; `&family=Poppins:wght@400;600` was added
to its existing Google Fonts link so it matches the other 159.

**Recommended follow-up:** standardise every page on
`Poppins:wght@400;600;700;800`. Not done here because it changes the `<head>`
of 164 files for a cosmetic gain.

## contact.html, added 2026-11-23

The first page on this site written from scratch rather than replicated from
the live WordPress site. Not a blog post, so it is **not** in
`project-docs/posts.json` and gets no listing card; its sitemap entry comes
from the `STATIC_PAGES` array in `project-docs/build-blog.js`, so a rebuild
keeps it. Do not hand-edit `dist/sitemap.xml`.

`<body class="blogs-page article-page contact-page">` — `article-page` is what
supplies Poppins, `--red`, `--paper`, `--ink`, `--rule` and the shared
`.ap-faq` / `.bl-faq` accordion, so the FAQ matches the blog posts exactly and
needs almost no new CSS. The accordion script is in `best-martial-arts.js`,
not `main.js`; both must be loaded.

### The heading-font trap, second instance

`styles.css` has a global `h1, h2, h3 { font-family: var(--font-display) }`
(Bebas Neue). An element selector beats inheritance, so **a heading inside a
component does not get the component's font unless the rule says so.** Every
heading on contact.html first rendered in Bebas while the blog articles use
Poppins. Article pages already solve this with `font-family: inherit` on
`.ap-body h2`; the contact rules now do the same.

Note the global rule is `h1, h2, h3` only — **h4 is not in it**. That is why
the blog FAQ (`h4.bl-faq-q`) was never affected. contact.html uses
`h3.bl-faq-q` instead, to avoid skipping a heading level, which walked
straight into the rule; the shared selector now covers both and pins
`font-family`, `font-weight` and `line-height`.

This is the same class of bug as the footer specificity problem above. When
adding any shared component, set the font properties explicitly rather than
relying on inheritance from the body.

### The enquiry form has no backend

`action="adult-bjj-classes.html#topform"`, the same target the site's CTA
buttons use, so a submission at least lands the visitor on the page holding
the real lead form. **Nothing stores the enquiry**, and a GET submit puts the
visitor's name, email, phone and message in the URL.

**This must be wired to the GoHighLevel / LeadConnector form before launch** —
either point `action` at the GHL endpoint or replace the whole `<form>` with
the GHL embed iframe. An HTML comment above the form says so. The same
placeholder situation exists on the five programme pages.

### Map embed

Keyless `https://www.google.com/maps?q=<address>&output=embed`, which 301s to
`/maps/embed?...`. It does **not** render from a `file://` origin, so local
QA needs a server — there is a small Node static server pattern in the
scratchpad, since PHP is not installed on this machine.

## main.js needs the same cache-busting as styles.css

Added 2026-11-23. The `?v=` rule above only ever covered the stylesheet, but
`main.js` carries the header's behaviour (hamburger, Programs dropdown,
Escape handling, arrow-key navigation) and was referenced as a bare
`<script src="main.js">` on all 166 pages. A JavaScript fix therefore could
not reach a returning visitor, however many times the stylesheet version was
bumped.

Both now carry the same number: `styles.css?v=NN` and `main.js?v=NN`.
**Bump them together, in the same commit as any change to either file.**

## The specificity trap, third instance: the header announcement strip

Found 2026-11-25 while shortening the announcement bar. `.ss-announce-left`
is a `<p>`, and the five programme pages load their own stylesheet after
`styles.css` with a `.redesign-page p` rule at (0,1,1) that beat the plain
`.ss-announce-left` at (0,1,0). The strip rendered at **16px/400 with an
18.4px bottom margin** on those five pages instead of 12px/700 — it had been
wrong since the header shipped, hidden by the bar's 44px `min-height`.
Shortening the bar to 32px exposed it as a 45px bar on programme pages and a
32px bar everywhere else.

All announcement rules are now prefixed `.ss-announce`, reaching (0,2,0).

**The catch:** raising the base specificity also broke the responsive
overrides, which were still `.ss-announce-left` at (0,1,0) inside media
queries and so lost to the new base rule. The text stopped shrinking at
narrow widths and the strip wrapped to 82px at 320px. **When you raise a
base rule's specificity, raise its media-query overrides to match.** All of
them now carry the same prefix.

This is the same trap as the footer and the contact page headings. Any shared
component whose markup uses a bare element (`p`, `h2`, `summary`, `a`) needs
its rules scoped above (0,1,1), overrides included.
