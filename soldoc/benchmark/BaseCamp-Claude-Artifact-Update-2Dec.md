# Artifact update instructions — BaseCamp CamSur remediation, 2 December 2026

Update the existing BaseCamp benchmark artifact in place. Keep its competitor evidence and 1 December comparison baseline frozen, but replace the current BaseCamp working-tree result, the section **“Where BaseCamp CamSur improves, dimension by dimension”**, its remediation register, and its closing methodology/status notes with the verified result below.

## Verified result

- Current defensible pre-launch code score: **84/150**, up from 80/150 before this remediation pass.
- Rank: **11 of 13** in the frozen comparison set.
- Requested targets met: **5 of 15**; **84 of 105 requested target points**.
- Targets met: First screen, Pricing, Content depth, Visual design, and Navigation.
- This is a code/build score, not proof of a live launch or real-world operations.

Do not change a score simply because a change was approved. Approval establishes the existing price list and offer decisions; it does not establish missing people, dates, partners, photos, installed equipment, or live services.

## Where BaseCamp CamSur improves, dimension by dimension

| Dimension | Current | Target | Result and remaining requirement |
|---|---:|---:|---|
| First screen | 7 | 7 | **Target met.** Pre-launch status, offer, Pili location, and membership/visit actions are clear. |
| Programmes explained | 6 | 7 | Programme paths, levels, planned duration/intensity, session structure, and eight stations are explained. Final class lengths, coaches, and real times are still required. |
| Facilities presentation | 6 | 7 | Approved planned counts, measured areas, and two indoor rooms plus the 673 m² outdoor zone are published with status/media labels. Real dated build photos and installed-equipment verification are still required. |
| Pricing | 8 | 8 | **Target met.** Approved PHP/USD prices, inclusions, access, per-day comparisons, and the six-paid-month founding offer are synchronized in English and Filipino. |
| Lead paths and booking | 6 | 7 | Contact, class, group, booking, and payment-fallback flows work in code and state that a request is not a reservation. Public domain, live payment credentials, production KV, and a verified end-to-end paid booking are still required. |
| Schedule and availability | 2 | 7 | Schedule and events UI render honestly as Sample/Planned. Real opening hours, class times, coaches, capacity, and bookable availability are absent. |
| Travel and stay | 5 | 7 | Getting-here, group, camp comparison, and trip-cost planning exist; camps are Phase 2 and enquiry-only. Dates, spots, stay provider, drive times, transfers, and confirmed costs are still required. |
| Trust and proof | 2 | 6 | Unsupported claims and unlabeled concept media were removed. Named coaches/credentials, testimonials, confirmed partners, real dated photos, and operating proof are still absent. |
| Recovery and wellness | 7 | 8 | Launch sauna/ice-bath access, prices, booking, planned advanced services, adjacent disclaimer, and conservative safety guidance are present. Minimum age, session limits, staffing, temperatures, and BaseCamp protocols remain TBC. |
| Community and events | 2 | 6 | The calendar is visible and no longer implies weekly live events. Real dates, times, tickets, capacity, inclusions, and price are still required. |
| Content depth | 7 | 7 | **Target met.** Policies/FAQ plus bilingual first-visit, groups, getting-here, Manila, Singapore, and Jakarta guides are linked through breadcrumbs, sitemap, and llms.txt. |
| Visual design | 7 | 7 | **Target met.** The design system remains polished and responsive; non-real imagery is labelled instead of presented as proof. |
| Navigation | 7 | 7 | **Target met.** Expanded EN/FIL routes, mega menus, phone navigation, guides, breadcrumbs, sitemap, and llms.txt are coherent. |
| Mobile | 6 | 7 | All **78/78** public EN/FIL routes passed at 390×844 with zero status, application, or horizontal-overflow failures; both language menus passed open/visible/focus/Escape/focus-restore checks. Keep 6 because two of eight headless screenshots intermittently omitted isolated fixed-header compositor layers; obtain clean visible-browser or device captures before awarding 7. |
| Brand story | 6 | 7 | Training, recovery, place, and phased ambition are clear without unsupported superlatives. A verified founder/operator identity and named proof are still required. |

## What was fixed in this pass

1. **Published pricing and founding logic**
   - Synchronized the owner-approved PHP/USD price list across English, Filipino, llms.txt, benchmark, and BrandBrain.
   - Made the founding offer exactly **30% off for the first six paid membership months**, capped at **100 founding members**, with no lifetime rate.
   - Updated checkout logic to count paid founding months, return to standard pricing after six, block duplicate pending founding checkouts, and reserve cap capacity across recent paid/pending checkouts.

2. **Claims, status, and media integrity**
   - Removed unsupported medical/injury outcomes, guaranteed-result language, elite-coaching/staffing implications, first-in-market claims, and bare affiliation-style HYROX/CrossFit wording.
   - Standardized **HYROX-style** and **CrossFit-style** language.
   - Labelled unknown/generative imagery as AI-generated/illustrative and facility footage/posters as concept renders; kept unverified source labels where provenance is not known.

3. **Schedule, camps, facilities, and recovery**
   - Marked the schedule Sample/Planned and camps Phase 2/enquiry-only on the first visible cards.
   - Removed unconfirmed coach, stay, shuttle, massage, and physiotherapy promises.
   - Published approved planned facility counts and clarified two indoor rooms plus a 673 m² outdoor training zone.
   - Separated launch sauna/ice bath from planned advanced recovery and made access, pricing, booking, disclaimer, and conservative safety guidance adjacent and explicit.

4. **Policies, content, and bilingual coverage**
   - Published code-backed rules: 14-day booking window, 15-minute checkout hold, 12-hour eligible-class cancellation cut-off, waitlist path, and recovery access/pricing.
   - Preserved non-waivable Philippine consumer rights while leaving undecided commercial rules TBC.
   - Added bilingual guide hubs and evergreen Manila, Singapore, and Jakarta preparation guides.

5. **Mobile and report quality**
   - Prevented the landscape home hero video from downloading at 600 px and below.
   - Hardened the 78-route mobile audit and EN/FIL menu interaction assertions; captured eight representative 390×844 screenshots.
   - Regenerated the benchmark and BrandBrain. The benchmark has 0 builder warnings; BrandBrain strict audit has **0 errors and 0 warnings**.

## Validation completed

- TypeScript: passed.
- ESLint: passed.
- Filipino type generation: passed, 672 overrides generated.
- Production build: passed, **109/109** static pages generated.
- Mobile route audit: **78/78** passed at 390×844; 0 overflow/application/status failures; EN/FIL menu interaction assertions passed.
- BrandBrain strict audit: **0 errors, 0 warnings** across seven knowledge files.
- Benchmark PDF: 20 pages, no blank/image-only pages; every page rendered to PNG and visually inspected.
- BrandBrain PDF: 49 pages, no blank/image-only pages; every page rendered to PNG and visually inspected.

## Keep these blockers explicit

- Opening date and hours; real class times, coaches, capacity, and final lengths.
- Coach profiles, testimonials, partners, member proof, and dated real facility/construction photos.
- Dated events with time, capacity, tickets, inclusions, and price.
- Camp dates/spots, accommodation partner, transfer details, drive times, and verified travel costs.
- No-show, freeze, wider refund, under-18 participation, and BaseCamp-specific recovery limits/protocols.
- Verified public phone and legal operator identity.
- Production domain, live PayMongo/PayPal credentials, production KV, deployment verification, and a real paid-booking test.

End the artifact with this status line:

> **Remediation result, 2 December 2026:** BaseCamp CamSur is 84/150, rank 11 of 13, with 5 of 15 requested targets met. Every safe code/content fix in scope is complete; remaining target gaps require owner facts, real-world proof, clean device captures, or live production configuration and were not fabricated.
