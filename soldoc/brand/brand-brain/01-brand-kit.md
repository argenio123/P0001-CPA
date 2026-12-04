# BaseCamp CamSur Brand Brain — 01 Brand kit

Knowledge file for the BaseCamp CamSur Brand Brain Claude Project. Visual identity only.
Compiled 2026-12-02 from the sources below and reconciled against the current `basecamp_FE` working tree on 2026-12-02. Read `soldoc/brand/brand-brain/04-the-basecamp-system.md` first; where this file disagrees with it on what the product is, the system file wins.

**Identity authority: shipped code, as a last resort.** No brand book exists in either repo. Code comments refer to a "brand book 2026" (Canva layouts, app screens, a "photography brief"), but that file is not in the repo: **[TO CONFIRM]**, owner to supply it. Until then the tokens, fonts and logo files below are the identity. Anything marked **PROPOSED** was drafted for this kit and is not approved.

Source keys (site implementation status read from the current working tree; dev tip 87a83c7 remains the 27 Nov historical baseline):
[CSS] `basecamp_FE/src/app/globals.css` · [STY] `basecamp_FE/src/styles/` (`features.css`, `programs.css`, `membership.css`, `home.css`, `join-flow.css`, `privacy-controls.css`, `ai-label.css`, `reference-refresh.css`, `shared.css`, `i18n-fil-type.css`) ·
[FONTS] `basecamp_FE/src/app/fonts.ts`, `basecamp_FE/src/app/layout.tsx` · [LOGO] `basecamp_FE/public/images/brand/` ·
[AIIMG] `basecamp_FE/src/components/ui/ai-image.ts`, `basecamp_FE/src/components/ui/AiImageLabel.tsx`, `basecamp_FE/src/i18n/ui.ts` ·
[BRAND] `basecamp_FE/src/data/brand.ts` · [CONTENT] `basecamp_FE/src/content/defaults.ts` · [DATA] `basecamp_FE/src/data/facilities.ts`, `basecamp_FE/src/data/visit.ts` ·
[GOV26] `soldoc/BaseCamp-Governor-Briefing.pdf` · [GOV27] `soldoc/BaseCamp-Governor-Briefing-27Nov-updated.pdf` · [PROG] `soldoc/BaseCamp-Progress-Report.pdf` · [COMB] `soldoc/BaseCamp-Combined-Reports.pdf` ·
[BENCH] `soldoc/brand/brand-brain/_sources/2026-12-01-site-benchmark-report.json` · [GLOSS] `basecamp_FE/src/i18n/fil/GLOSSARY.md`.

## 1. Logo

The mark is a shield crest. Elements: a barbell across the top; a figure with raised arms rising from two leaves; stars (three each side in the green version); a curved banner reading **BASECAMP**, with **CAMSUR** below; on the green version, a ribbon reading **TRAIN · TRANSFORM · THRIVE**. No written meaning for the elements exists in any source.

| File | What it shows | Colour | Where the code uses it | Source |
|---|---|---|---|---|
| `basecamp_FE/public/images/brand/basecamp-green-logo.png` | Full crest with the tagline ribbon. White artwork on a green shield | Green sampled from the file: **#617861** (not a code token) | Organisation logo in structured data (`basecamp_FE/src/components/seo/JsonLd.tsx`); preloaded in `basecamp_FE/src/content/images.ts` | [LOGO] |
| `basecamp_FE/public/images/brand/basecamp-camsur-logo-black.png` | Crest without the ribbon; one star under CAMSUR; single colour | Black on transparent | Admin log-in only (`basecamp_FE/src/components/admin/LoginForm.tsx`) | [LOGO] |
| `basecamp_FE/public/images/brand/basecamp-camsur-logo-white.png` | Same artwork as the black file (identical shape, checked pixel by pixel), in white | White on transparent | Header (`basecamp_FE/src/components/layout/Header.tsx`), footer (`basecamp_FE/src/components/layout/Footer.tsx`), home offer pop-up (`basecamp_FE/src/components/home/HomeOfferModal.tsx`) | [LOGO] |

- All three are 1118 × 982 px PNGs with transparent backgrounds. Working copies sit in `basecamp_FE/media/images/brand/` (not served; not the masters of record).
- Shipped sizes: header crest 43 × 46 px on the solid header; 160 × 141 px on the transparent home header; footer 176 px wide (150 px in globals, overridden in `reference-refresh.css`); offer pop-up 150 px. [CSS] [STY]
- On phones the header crest hangs below the header bar (comment in `ai-label.css`). [STY]
- The tagline in the ribbon stays in English on Filipino pages: "the same in every language" [GLOSS]. **Followed.**
- Logo lettering typeface: not identified in any source. **[TO CONFIRM]**

Clear space and minimum size: **no rules exist.** Guidance below is **PROPOSED** (interpretation, owner to approve):
- Clear space on all sides at least the height of the "CAMSUR" letters.
- Smallest shipped use is 43 px wide (header, white crest without ribbon). Use the green crest with the ribbon only at 120 px wide or more, where the ribbon text can still be read; below that use the white or black crest.
- On photos and video use the white crest over the darkest area or an Ink/black band; never the green crest on a busy picture.

Misuse (from how the code treats the files, plus PROPOSED):
- Don't stretch or squash it: the code always sizes it with `object-fit: contain`.
- Don't recolour it into Signal lime or Olive, add shadows, glows or outlines, or rotate it.
- Don't redraw or translate the ribbon text.
- Don't lock up the crest with any partner, HYROX or CrossFit mark (no partner or affiliation is held; see section 9).

Source: [LOGO], [CSS], [STY], [GLOSS].

## 2. Colour palette

Core tokens (`:root` in [CSS]). **Followed** in shipped code.

| Name (token) | Hex | Role in code | Use on |
|---|---|---|---|
| Ink (`--ink`) | #151713 | Body text; dark panels (home stats band, founding card); skip link | Text on Bone; dark section backgrounds |
| Graphite (`--graphite`, alias `--ink-soft`) | #31352d | Hover fill of primary buttons | Button hover, secondary dark |
| Bone (`--bone`, alias `--paper`) | #f2efe8 | Page background (`body`) | Default background |
| Stone (`--stone`, alias `--paper-deep`) | #dedad1 | Form underlines; image-card backing | Rules, quiet panels |
| Olive (`--olive`, alias `--olive-dark`) | #555d45 | Section labels on light pages; programme card backing; form-success circle | Small labels on Bone; muted panels |
| Signal (`--signal`) | #c6f432 | Primary button fill (Ink text); nav hover; prices and chips on dark; accent bars | One action and small accents |
| White (`--white`) | #ffffff | Text on dark | Text on Ink / black |
| Line (`--line`) | rgba(21,23,19,.16) | Hairlines, header border | Dividers |

Other hex values in shipped CSS, tied to a use (not tokens):

| Hex | Used for | File |
|---|---|---|
| #000000 | Solid header, footer, nav mega-menu panel, home early-access band, step-photo and viewer backing | [CSS], `features.css`, `programs.css` |
| #c5c744 | Footer labels, footer social icons, footer bottom bar; Train section eyebrow on home | [CSS], `features.css` |
| #c5c7c1 | Footer body text and links | [CSS], `shared.css` |
| #c6da3c | Early-access eyebrow and body text on black | `features.css` |
| #181b16 | Dark contact cards | `features.css` |
| #1f2a1c | Map panel background | `features.css`, `find-us.css` |
| #24311d / #516145 / #91a278 | Class-style pages: race outcomes panel / restore outcomes panel / restore timeline rule | `programs.css` |
| #c9c6bd / #6f6f66 | Boxed form field border / field label | `features.css` |
| #b3261e | Error text and borders, member log-in forms | `features.css` |
| #a33b32 (hover #7f2c25) | Error states in account forms; delete-account button | `features.css`, `privacy-controls.css` |
| #ff8a73 | Error text on the dark join flow | `join-flow.css` |
| #617861 | Logo green, sampled from the PNG; no code token | [LOGO] |

Contrast (computed with the WCAG formula from the hex values, for checking only):
- Signal on Ink about 14:1; Bone on Ink about 15.7:1; Olive on Bone about 6:1 (all fine for text).
- Signal on Bone about 1.1:1: **never set Signal text or thin Signal lines on Bone or white.**
- Translucent text: white at 62% or more on Ink/Graphite, Ink at 66% or more on Bone (section 4.2).

Usage ratios: **not specified in any source.** Code comments citing the brand book say "Ink / Bone / Signal per the brand book; Signal only on Ink" (`basecamp_FE/src/styles/programs.css`, `membership.css`). Status: **wish**. Class and membership pages follow it; the home pillar titles set Signal over photos, and the shared primary button is Signal-filled wherever it is placed. Owner call.
- **PROPOSED** guidance (interpretation): Bone and Ink carry most of every screen; Olive for quiet labels; Signal kept to one coloured action button per screen plus small accents (matches the "one coloured action button" check in [COMB]).

Source: [CSS], [STY], [LOGO], [COMB].

## 3. Typography

| Role | Typeface | Shipped as / fallback | Weights | Notes |
|---|---|---|---|---|
| Display | **Gretaros** Regular | Local OTF `basecamp_FE/src/app/fonts/Gretaros-Regular.otf`, CSS variable `--font-display`; fallback Poppins, sans-serif | 400 only | Always all caps. Home headlines, nav-page h1 and most h2, offer pop-up title and price, hero fact figures, class-page headlines, membership prices and tier names. **Licence: [TO CONFIRM]** |
| Section headline (Facilities, Membership, Schedule, Visit, About h2) | **Poppins** ExtraBold | Google Fonts (next/font/google), `--font-poppins` | 800 | Caps, −0.04em, line-height .92. Code: "Matches the Canva brand-book layouts" ([CSS]) |
| Navigation and pill buttons | **Poppins** | `--font-poppins` | 500 (nav), 800 (pills) | Nav labels 13.76px, uppercase, .5504px tracking, 22.704px line-height |
| Body | **Geist** | `--font-geist-sans`; fallback Arial, sans-serif | Variable | All reading copy |
| Labels, eyebrows, data | **Geist Mono** | `--font-geist-mono`; fallback monospace | 400–700 | Eyebrows on the five section families, AI-image pill, price labels, counters |

Rule written in code (gold standard, verbatim, `basecamp_FE/src/styles/programs.css`):
> "Gym-floor language: Gretaros caps for headlines, steps and numbers (race bib / gym signage), Geist Mono for labels (stopwatch / scoreboard), Geist only for reading copy."

Type scale (shipped, [CSS]):

| Element | Size | Line-height | Tracking | Weight / case |
|---|---|---|---|---|
| Page hero h1 (default) | clamp(58px, 8vw, 116px) | .88 | −.068em | 530 |
| Nav-page h1 (Gretaros) | clamp(44px, 6.2vw, 78px) | .9 | −.045em | 400, caps |
| Home intro h1 | clamp(44px, 7vw, 96px) | .9 | −.045em | 400, caps |
| h2 (global) | clamp(42px, 5vw, 72px) | .98 | −.055em | 560 |
| Section h2 (Poppins 800) | clamp(38px, 4.6vw, 76px); phone clamp(30px, 8.4vw, 42px) | .92 | −.04em | 800, caps |
| Class-page h2 (Gretaros) | clamp(44px, 6vw, 96px) | .88 | — | 400, caps |
| Lead | clamp(20px, 2.2vw, 28px) | 1.42 | −.025em | — |
| Section intro copy | clamp(17px, 1.35vw, 22px) | 1.45 | — | 400 |
| Eyebrow (global) | 11px | — | .2em | 700, caps (Geist) |
| Eyebrow (section families) | 13px | 1.3 | .22em | 400, caps (Geist Mono) |
| Button / text link | 12px | — | .08em | 700, caps |
| AI-image pill | 11px (10px phone) | 1 | .16em | 600, caps (Geist Mono) |

- Non-English pages: letter-spacing of .04em and wider is scaled per language so longer words fit: x0.6 for Filipino, Bikol and Cebuano (headings unchanged), x0.6 with display headings x0.9 for Russian, with other settings for Korean, Japanese, Chinese, Portuguese and Spanish; English is unchanged (`basecamp_FE/src/styles/i18n-locale-type.css`, generated by `basecamp_FE/scripts/gen-locale-type.mjs`, 3 Dec 2026). **Followed.**
- Licensing: Gretaros licence status unknown, **[TO CONFIRM]** before any print, signage or merchandise use. Geist, Geist Mono and Poppins load from Google Fonts.

Source: [FONTS], [CSS], [STY].

## 4. UI components, layout and motion

| Item | Shipped rule | Source |
|---|---|---|
| Primary button | Min-height 52px, padding 0 24px, 12px 700 caps, .08em; Signal fill, Ink text; hover Graphite fill, white text; arrow glyph nudges up-right on hover | [CSS] |
| Ghost button | White text, white 65% border; hover white fill, Ink text | [CSS] |
| Small button | Min-height 42px, 13px | [CSS] |
| Header buttons | **Radius 0**; CTA fills from the bottom on hover; signed-in member button is a 48px circle | [CSS] |
| Pills | Radius 999px: offer pop-up buttons, footer newsletter, membership labels, AI-image pill, delete button | [CSS], [STY] |
| Cards | Rounded: 28px (home pillars, offer pop-up), clamp(28px, 3vw, 44px) (programme carousel), 18–20px (pop-overs) | [CSS] |
| Text link | Caps 12px 700, 1px underline in current colour | [CSS] |
| Fields | Underline-only (Stone 1px) on the interest form; boxed (#c9c6bd, 12px radius) in member forms | [CSS], `features.css` |
| Nav hover | Text turns Signal, 4px underline 8px below, no transition | [CSS] |
| Header | 106px tall; see-through (white logo and controls) over every page that opens on a full-bleed hero (home, each section and its sub-pages, contact, member log-in pages), solid black elsewhere and once the visitor scrolls | [CSS], `basecamp_FE/src/components/layout/Header.tsx` |
| Content width | `.shell` max 1280px on home, 1600px on other pages; header max 1440 / 1600px; footer 1680px; side margin clamp(36px, 5vw, 64px) in total | [CSS] |
| Breakpoints (most used) | 760, 1040, 900, 480, 640, 1220, 1380px | [CSS], [STY] |
| Shadows | Soft and wide, e.g. 0 18px 44px rgba(21,23,19,.1) on cards; deeper on pop-ups | [CSS] |
| Image treatment | Slight desaturation (saturate .82–.9) with an Ink gradient at the bottom for text | [CSS] |
| Heroes | Nav-page heroes fill one full screen | [CSS] |
| Motion | Easing cubic-bezier(.22, 1, .36, 1) throughout; .2–.9s; hero copy rises in; sections reveal with a 44px rise; `prefers-reduced-motion` turns motion off | [CSS], [STY] |

Source: [CSS], [STY].

### 4.1 Site layout decisions (owner, 3–4 Dec 2026) — followed

| Decision | Rule now in the code | Source |
|---|---|---|
| Header actions | Logo centred; on the right a round search icon, a round language globe with the language code under it (EN, FIL, BCL, CEB, KR, JP, CN, RU, PT, ES), Log in and the Signal Join button. **No Book or Prices buttons in the header** (tried and removed 4 Dec at the owner's request); the phone action bar keeps Book · Prices · Message us | `basecamp_FE/src/components/layout/Header.tsx`, `basecamp_FE/src/i18n/config.ts` |
| Header menus | 3 or 4 links per menu; every other link stays in the footer and in site search | `basecamp_FE/src/content/sitemap.ts` |
| Founding count | "N of 100 founding spots taken" with a bar, in the home page's founding section only, **never in the hero** (owner, 4 Dec) | `basecamp_FE/src/components/home/HomeFoundingSpots.tsx` |
| Home page | No "Who are you?" chooser (removed 4 Dec at the owner's request) | `basecamp_FE/src/app/page.tsx` |
| Footer | No language list (the header globe has it) and no list of the eight station classes (both removed 4 Dec) | `basecamp_FE/src/components/layout/Footer.tsx` |
| FAQ | Questions without numbers (owner, 4 Dec) | `basecamp_FE/src/app/about/faq/page.tsx` |
| Event rows in dark sections | Dark card at rest with readable text and a Signal "Race details" button; hover lightens the card | `basecamp_FE/src/styles/features.css` |

### 4.2 Accessibility rules (4 Dec 2026) — followed, checked automatically

- Body text reaches at least **4.5:1** contrast. Translucent white text on Ink or Graphite uses at least 62% opacity (`rgba(255,255,255,.62)`, about 5.9:1 on Graphite); translucent Ink text on Bone uses at least 66%. Large display numerals (24px and up) may go to 3:1. `basecamp_FE/tests/contrast.test.ts` fails the build checks if any stylesheet drops below.
- Every section a page can open with under the see-through header has an **Ink background under its photo or video**, so the white header and headline stay visible before the image loads (`.page-hero`, `.home-hero`, `.pr-editorial-hero`, `.mb-auth`, `.jf-page`).
- A keyboard focus ring in the text colour (2px, 3px offset) on every control without its own focus style; a "Skip to content" link in each language.
- Every built page in all 10 languages passes an automated WCAG 2.1 A/AA scan (`basecamp_FE/scripts/check-a11y.mjs`, 0 violations on 634 pages, 4 Dec). This is an automated check only, not a certification (see 06).

## 5. Photography and imagery

**There are no real photographs of BaseCamp.** Everything shown is a concept render or an AI-generated image. Juries: "Strong brand and type. Pictures are mostly drawings and AI images, not real photos." [GOV26]; Pictures scored 4.5 of 10 [COMB].

What exists and how it is labelled (path rule in [AIIMG], **followed**):

| Set | Path (under `basecamp_FE/public/images/`) | What it is | Label shown |
|---|---|---|---|
| Facility renders | `facilities/` (lobby, gym, CrossFit-style area, café, yoga, lockers, 2F recovery rooms, aerial, exterior, top view) | Architectural renders of the building under construction | "Concept render" / "Render ng disenyo" |
| AI images | any `/generated/` folder (destination, membership, programs, visit), `basecamp_FE/public/images/programs/steps/` and `basecamp_FE/public/images/programs/stations/` | AI illustrations or provenance-unverified programme imagery treated as AI until the owner supplies a record; people in them are not members, staff or coaches | "AI-generated image" / "AI-generated na larawan" |
| Real site photos | `facilities/photos/` (does not exist yet: not in the repo) | Future real photos | No label |
| **Unlabelled, provenance unknown** | `programs/program-*.webp`, `basecamp_FE/public/images/programs/classes-hero.jpg`, `basecamp_FE/public/images/hero/hero-training.webp`, `basecamp_FE/public/images/destination/train.webp` (and transform, thrive) | Pictures of training and a finished gym | None. **[TO CONFIRM]**; label or replace before treating them as public proof |

- Resolved 2026-12-02: the social gallery in `basecamp_FE/src/content/defaults.ts` now uses images in `basecamp_FE/public/images/programs/generated/`, so the automatic AI label applies. Programme cards can still use `basecamp_FE/public/images/programs/program-*.webp`; those files remain provenance-unknown and unlabelled.
- Label style: pill top-right of the picture, Geist Mono 11px caps, dark backing rgba(15,17,15,.62); alt text is prefixed to say it is AI or a render (`basecamp_FE/src/styles/ai-label.css`).
- Site note (verbatim, `basecamp_FE/src/i18n/ui.ts`): "Some images are AI-generated illustrations or architectural renders of the building under construction."
- Video: home hero video "NEON" and the facilities walkthrough render video (URLs in [BRAND]). Public labelling is resolved in the current tree: NEON says "Illustrative footage · source unverified" and the facility walkthrough/poster receives the "Concept render" label. NEON's actual source/provenance remains **[TO CONFIRM]**.

Imagery direction (design intent, all planned; quote verbatim):
- "Make it impossible to post a boring photo." (`basecamp_FE/src/data/facilities.ts`)
- "Raw concrete, natural timber and local stone. Shade-first, open-air, and never a mall gym." (`basecamp_FE/src/content/defaults.ts`, story.buildUpdates)
- "Lakes, forest, and mountains, not beaches." (`basecamp_FE/src/data/visit.ts`)
- "Design the sound, light, and atmosphere to feel like a stadium, not a gym." (`basecamp_FE/src/data/facilities.ts`)
- Architecture words [DATA]: Modern Tropical; Glass-Forward Design; steel structure with warm wood accents; palm trees and native planting woven into the architecture; "Tropical brutalist: raw concrete, natural timber, local stone".
- Planned photo moments [DATA]: ice bath pits ("Sculptural concrete, lake backdrop"), sauna glass walls ("Sunset sauna"), scenic open gym decks ("360° views"), finish gates with LED displays. Lake named in the data: Lago Del Rey ("Lakeside training loops", planned).

Rules:
- Subject: training, recovery, the build, the place (freshwater lake, forest, mountain backdrops). Light: early morning or late sun; night training under task lighting. Materials: concrete, timber, stone, steel, glass, palms.
- Never show planned rooms or services as finished without a "Concept render" or "AI-generated image" label, and say "planned" in the caption.
- Never present an AI person as a coach, member or staff member, or put a name or quote under one.
- Avoid beaches, malls, generic stock-gym interiors and city skylines.
- What real content is needed: real build, team and coach photos (Step 2); a professional photo and film shoot including vertical phone video, and a 3D walk-through (Step 3) [GOV27].

### Image-generation briefs (PROPOSED)
Every image made from these briefs must be published with the "AI-generated image" label ("AI-generated na larawan" on /fil). Save the served copy inside a `/generated/` folder so the site's path rule labels it automatically.

**Brief 1: Lake at first light.** Aspect ratio 16:9. Suggested path: `basecamp_FE/media/images/generated-briefs/lake-first-light-16x9.png` (served copy, suggested path: `basecamp_FE/public/images/visit/generated/lake-first-light.webp`). (Both files are not in the repo yet.)
A wide, calm view across a freshwater lake in Camarines Sur, Philippines, just after sunrise. A low concrete edge and a weathered timber deck run along the shore in the foreground; palms and native planting frame the left side; forest and a soft mountain backdrop sit in haze across the water. Light is low, warm and side-on, with mist on the water. Palette: deep green-black shadows close to #151713, warm bone highlights near #f2efe8, muted olive greens near #555d45, no saturated colours. Mood: quiet, early, ready to train. Natural, photographic, eye-level framing with the horizon in the upper third. No people, no text, no logos, no watermarks.

**Brief 2: Materials still life.** Aspect ratio 4:5. Suggested path: `basecamp_FE/media/images/generated-briefs/materials-ice-bath-4x5.png` (served copy, suggested path: `basecamp_FE/public/images/facilities/generated/materials-ice-bath.webp`; caption it as a planned design idea). (Both files are not in the repo yet.)
A close, architectural detail of an outdoor ice bath pit cast in raw board-marked concrete, its rim meeting a bench of natural timber and a wall of local stone. Clear cold water with a faint surface ripple. Hard palm-leaf shadows fall across the concrete; a sliver of lake shows in the background, out of focus. Late-afternoon sun, crisp and directional. Palette: concrete greys and Bone #f2efe8, timber browns, Olive #555d45 foliage, Ink #151713 in the deepest shadow. Mood: calm, tactile, built to last; shade-first and open-air. No people, no text, no logos, no watermarks.

**Brief 3: Lakeside run, vertical.** Aspect ratio 9:16. Suggested path: `basecamp_FE/media/images/generated-briefs/lakeside-run-9x16.png` (served copy, suggested path: `basecamp_FE/public/images/visit/generated/lakeside-run.webp`). A placeholder for social only, until the real vertical video from the shoot exists. (Both files are not in the repo yet.)
One runner seen from behind and slightly to the side, mid-stride on a packed-earth path along a freshwater lake at dawn, face not visible. Plain dark training kit with one small lime accent close to #c6f432 (a shoe detail or a cap). Forest edge on one side, mountains soft in the distance, light mist. Low warm backlight with a rim of light on the runner. Palette: Ink #151713 shadows, Bone #f2efe8 sky, Olive #555d45 greens, the lime accent used once. Mood: effort, early start, outdoors. Framing: runner in the lower third, generous sky and path leading into the frame. No text, no logos, no watermarks, no brand marks on clothing.

Source: [AIIMG], [DATA], [CONTENT], [BRAND], [GOV26], [GOV27], [COMB], [BENCH].

## 6. Channel assets

Handles only; no social templates or profile kit exist in the sources [CONTENT] settings.socials: Instagram @basecampcamsur · Facebook basecampcamsur · X @basecampcamsur · TikTok @basecampcamsurph (no URL set) · YouTube none.

## 7. Do / Don't

Do
- Use the token hexes and the four shipped faces exactly as listed (Gretaros, Poppins, Geist, Geist Mono).
- Keep Bone and Ink as the base; keep Signal for one action and small accents, ideally on Ink.
- Set display headlines in caps; labels in Geist Mono caps; reading copy in Geist.
- Use the white crest on dark and on photos; the green crest at 120px or wider (PROPOSED).
- Label every render and AI image, in both languages; say "planned" next to anything not at launch.
- Build imagery from the real place and materials: freshwater lake, forest, mountain backdrops, concrete, timber, stone, palms.

Don't
- Don't use Signal text on Bone or white (about 1.1:1 contrast).
- Don't recolour, stretch or add effects to the crest, or translate its ribbon.
- Don't show a finished gym, coaches, members or events as real photos; none exist.
- Don't use HYROX, CrossFit or any partner logo or badge (no affiliation or signed partner).
- Don't use beaches, mall-gym interiors or generic stock fitness photos.
- Don't treat the "dark home screen" in [COMB]'s mobile test as a design direction: it was a test-tool artefact.

## 8. Quick tokens (copy-paste)

```css
:root {
  --ink: #151713;
  --graphite: #31352d;   /* --ink-soft */
  --bone: #f2efe8;       /* --paper, page background */
  --stone: #dedad1;      /* --paper-deep */
  --olive: #555d45;      /* --olive-dark */
  --signal: #c6f432;     /* lime accent; primary button fill */
  --white: #ffffff;
  --line: rgba(21, 23, 19, .16);
  --header-height: 106px;
  --shell-max: 1280px;   /* home; 1600px on other pages */
  --font-display: "Gretaros";          /* local OTF, 400, all caps; licence [TO CONFIRM] */
  --font-poppins: "Poppins";           /* 500 nav, 800 section headlines and pills */
  --font-sans: var(--font-geist-sans), Arial, sans-serif;   /* Geist, body */
  --font-geist-mono: "Geist Mono";     /* labels, eyebrows, data */
}
/* Not tokens: logo green #617861 (sampled); dark surfaces #000000; errors #b3261e / #a33b32 / #ff8a73 */
```

## 9. Proof we don't have yet (do not show or imply visually)

- Real photos of the site, build, team, coaches or members.
- Partner, sponsor or supplier logos (none signed); HYROX or CrossFit marks (no affiliation).
- Award, certification, rating or review badges (none exist).
- Opening-date or "open" graphics (no opening date set).
- Measured facility dimensions or equipment counts shown as fact (design figures only).

## 10. Never print (visuals, captions and image prompts)

Benchmark and competitor brands, never named in public copy, alt text, file names shown to users or image prompts, and never used as a visual "in the style of" reference: Thanyapura, Tiger Muay Thai, Unit 27, Body Factory Bali, Wanderlust Fitness Village, Club La Santa, Playitas, Othership, Third Space, OMMO Athletica, Fitness First, Anytime Fitness, Cedo Wellness, Remedy Place, Equinox, 1Rebel, Barry's, SoulCycle, Psycle, Bay Club, Life Time, F45, Solidcore, Orangetheory, David Lloyd, SHA Wellness Clinic, Lanserhof. Internal tools and vendors (hosting, storage, video hosting, payments, AI tools) are not visual or marketing content.

## 11. Source conflicts register

| # | Topic | Source A says | Source B says | Resolution / owner to confirm |
|---|---|---|---|---|
| 1 | Brand book | Brief and repo search: no brand book in either repo | Code comments cite a "brand book 2026" (Canva layouts, screens, photography brief) in [CSS], `programs.css`, `membership.css`, `basecamp_FE/src/data/workout-details.ts` | **[TO CONFIRM]**: owner to supply the file; until then code is the identity authority |
| 2 | Logo green vs Olive | Logo PNG green sampled at #617861 | Token `--olive` #555d45 | Owner call: confirm the logo green and whether it becomes a token |
| 3 | Lime values | Token `--signal` #c6f432 | Footer #c5c744; early-access band #c6da3c | Owner call: consolidate to Signal or name them |
| 4 | Dark surfaces | Token `--ink` #151713 | #000000 for header, footer, mega-menu, early-access band | Owner call |
| 5 | Error reds | #b3261e (log-in forms) | #a33b32 (account forms), #ff8a73 (join flow on dark) | Owner call (technical tidy-up) |
| 6 | Headline face | Gretaros caps on nav-page h1/h2 ([CSS] "homepage display type") | Poppins 800 caps on h2 in Facilities, Membership, Schedule, Visit, About; global h2 in Geist 560 | Owner call: which face is the brand headline |
| 7 | Eyebrow face | Global `.eyebrow`: Geist 700, 11px, .2em | Brand-book sections: Geist Mono 400, 13px, .22em | Owner call |
| 8 | Corner radius | Header buttons radius 0 | Pills 999px; cards 28px; fields 12px (2px on club log-in) | Owner call: no radius rule exists |
| 9 | "Signal only on Ink" | Code comments citing the brand book | Home pillar titles in Signal over photos; primary button Signal-filled on any background | **Wish**; owner call |
| 10 | Gretaros licence | Local OTF shipped on the site | No licence record in either repo | **[TO CONFIRM]** before print, signage or merchandise |
| 11 | Logo rules | No clear-space, minimum-size or lettering-typeface rules anywhere | Section 1 guidance is PROPOSED | Owner to approve or replace |
| 12 | Primary crest | Green crest with ribbon used for structured data | White crest (no ribbon) used on every public page; black only in admin | Owner call: which crest leads on social, print and signage |
| 13 | Gallery and programme-card imagery | Gallery posts now use `/generated/` images and are labelled | Some programme cards still use `programs/program-*.webp` | **Partly resolved 2026-12-02**; gallery fixed, remaining programme images need provenance or a label |
| 14 | Other unlabelled pictures | Station/step folders and `basecamp_FE/public/images/programs/classes-hero.jpg` are included in [AIIMG]'s AI patterns | `basecamp_FE/public/images/hero/hero-training.webp`, `basecamp_FE/public/images/destination/*.webp` and some `basecamp_FE/public/images/programs/program-*.webp` remain outside the rule | **Partly resolved 2026-12-02**; classes hero is publicly labelled, remaining editorial/programme images need provenance or a label |
| 15 | Videos | Home hero video "NEON" and facilities walkthrough render video in [BRAND] | Home hero now says "Illustrative footage · source unverified"; facilities video/poster uses the concept-render label | **Resolved for public labelling 2026-12-02**; NEON source/provenance remains `[TO CONFIRM]` |
