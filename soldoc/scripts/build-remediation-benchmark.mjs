import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(?:([A-Za-z]:))/, "$1"));
const soldoc = path.resolve(here, "..");
const source = path.resolve(process.argv[2] || path.join(soldoc, "benchmark", "BaseCamp-Site-Benchmark-Rerated-2Dec-data.json"));
const output = path.resolve(process.argv[3] || path.join(soldoc, "benchmark", "BaseCamp-Site-Benchmark-Remediation-2Dec-data.json"));
const mobileScore = Number(process.argv[4] || 7);

if (![6, 7].includes(mobileScore)) throw new Error("Mobile score must be 6 or 7.");

const data = JSON.parse(await readFile(source, "utf8"));
const scores = [7, 6, 6, 8, 6, 2, 5, 2, 7, 2, 7, 7, 7, mobileScore, 6];
const targets = [7, 7, 7, 8, 7, 7, 7, 6, 8, 6, 7, 7, 7, 7, 7];
const total = scores.reduce((sum, score) => sum + score, 0);
const targetTotal = targets.reduce((sum, score) => sum + score, 0);
const targetCount = scores.filter((score, index) => score >= targets[index]).length;

if (data.dimensions?.length !== 15) throw new Error("Expected the 15-dimension benchmark schema.");
const basecamp = data.sites?.find((site) => site.k === "basecamp");
if (!basecamp) throw new Error("BaseCamp row is missing from the benchmark data.");
basecamp.url = "current working tree (pre-launch; not deployed)";
basecamp.scores = scores;

data.meta = {
  title: "BaseCamp Benchmark Remediation",
  lede: `BaseCamp CamSur re-scored on 2 December 2026 after the approved remediation pass. The defensible code score is ${total}/150, up from 80. ${targetCount} of 15 requested dimension targets are met; the remaining gap is tied to named owner facts, real-world proof, or live production configuration rather than copy that can safely be invented.`,
  run_note: "Current working tree on the dev branch. Competitor scores and evidence remain frozen from the 1 December run. BaseCamp was checked with TypeScript, ESLint, the Filipino type generator, a production build, a 390 x 844 route audit, representative mobile screenshots, and strict BrandBrain validation. It is still pre-launch and not deployed, so this is a code score.",
};

data.summary = {
  gaps: [
    {
      title: "The timetable still has no facts to publish.",
      text: "Schedule pages are now explicitly Planned or Sample and no longer imply live availability. The booking window, checkout hold and class-cancellation cut-off are published, but every opening hour, class time, coach and capacity remains TBA. Real values are required to move Schedule from 2 toward its target of 7.",
    },
    {
      title: "Honest renders are not real-world proof.",
      text: "Unknown or generated media is labelled, medical and affiliation claims were removed, and planned equipment counts are presented as plans. Trust remains 2 because there are no named coaches, testimonials, confirmed partners, real facility photos, or dated construction updates.",
    },
    {
      title: "Travel and events need dates, places and availability.",
      text: "Camps are now clearly Phase 2 and enquiry-only, with published package prices and no invented coach, provider or stay claims. Travel still lacks confirmed drive times, transfer costs and an accommodation partner; events still lack dates, tickets and inclusions.",
    },
    {
      title: "Production services are not live.",
      text: "The request paths work in code, but NEXT_PUBLIC_SITE_URL is localhost, payment credentials are absent, production KV is not configured, and no live deployment was verified. Those items cap Lead paths and booking at 6.",
    },
  ],
  strengths: "BaseCamp now publishes approved PHP and USD prices, applies the 30% founding rate to six paid months only, explains launch versus planned recovery, provides code-backed booking rules, and offers a full English and Filipino content path. Facilities have approved planned specifications, the recovery page connects access, prices, safety and booking, and three bilingual race-preparation guides deepen the travel funnel. The site also labels non-real media and avoids unsupported medical, affiliation, staffing and availability claims.",
  rerate: {
    title: `Remediation result, 2 December 2026: 80 to ${total}/150 (code only)`,
    items: [
      `<strong>Facilities presentation, 5 to 6.</strong> Planned training and recovery specifications are now published with status labels, and the indoor/outdoor layout conflict is resolved. A 7 still requires real construction or completed-facility photos and installed-equipment verification.`,
      `<strong>Pricing, 7 to 8.</strong> The owner-approved rates are published consistently in English and Filipino, with inclusions, per-day comparisons, recovery access and a six-paid-month founding entitlement capped at 100. Live checkout and the remaining contract terms prevent a 9.`,
      `<strong>Recovery and wellness, 6 to 7.</strong> The page now puts the medical disclaimer beside the service status, shows launch access and prices, distinguishes planned therapies, and includes a conservative safety and contrast-use guide. Participation age and operating limits remain TBC.`,
      `<strong>Content depth, 6 to 7.</strong> Code-backed policy and FAQ answers plus bilingual Manila, Singapore and Jakarta preparation guides create a useful pre-launch content base. A larger dated editorial library and complete owner policies are needed for 8.`,
      mobileScore === 7
        ? `<strong>Mobile, 6 to 7.</strong> The phone hero no longer downloads the landscape video at 600 px and below. All 78 public EN/FIL routes passed a 390 x 844 status, application-error and horizontal-overflow audit, and representative screenshots were visually checked.`
        : `<strong>Mobile remains 6.</strong> All 78 public EN/FIL routes passed the 390 x 844 automated status and overflow audit and the phone hero no longer downloads the landscape video, but representative visual/interaction evidence was not sufficient to award 7.`,
      `<strong>Claims and status cleanup.</strong> Remaining medical outcomes, bare HYROX wording, premature schedule/camp availability, unsupported coach/provider statements, and unlabeled concept media were removed or corrected in both languages. This improves integrity without manufacturing proof points.`,
      `<strong>Rank: 11 of 13.</strong> BaseCamp is above CWC / VisitCamSur (79) and Fitness First PH (81), but below the next competitor tier. A one-point difference is noise; the material remaining gap is evidence and live operations.`,
      `<strong>Targets met: ${targetCount} of 15 (${total}/${targetTotal} target points).</strong> First screen, Pricing, Content depth, Visual design and Navigation meet their requested targets${mobileScore === 7 ? ", and Mobile now meets its target" : ""}. The report does not count TBA content as completed.`,
    ],
  },
};

const cards = [
  {
    now: "The first screen states the pre-launch status, offer and Pili location, with membership and visit actions.",
    acts: ["<strong>Target met.</strong> Keep the opening status tied to the configured launch phase.", "Add real operating availability or a verified rating only when it exists; neither is invented in this pass."],
  },
  {
    now: "Start Here, Foundations, the coached group format, open gym, and eight station pages explain level, planned duration, intensity and session structure.",
    acts: ["<strong>Code complete.</strong> Unsupported coach-led and result-tracked promises were removed.", "<strong>Blocked by owner facts.</strong> Confirm final class lengths, coach assignments and real session times to reach 7."],
  },
  {
    now: "The facility plan shows measured areas and approved planned equipment counts, with every concept image or video labelled and every room status explicit.",
    acts: ["<strong>Code complete.</strong> Resolved the indoor rooms plus 673 m2 outdoor-zone wording and corrected lifestyle/Phase 2 status.", "<strong>Blocked by proof.</strong> Replace renders with dated construction/completion photos and confirm installed equipment to reach 7."],
  },
  {
    now: "Approved prices, inclusions, status, per-day comparisons, recovery access and the six-month founding offer are published in EN/FIL.",
    acts: ["<strong>Target met.</strong> Founding is 30% off for six paid membership months, capped at 100; it no longer renews indefinitely.", "Live checkout plus complete freeze/refund terms would be needed for 9."],
  },
  {
    now: "Contact, class, group, booking and payment-fallback paths are usable in code; requests disclose that they do not confirm a booking.",
    acts: ["<strong>Code complete.</strong> Corrected class context, reply promises, visitor payment messaging and request routes.", "<strong>Blocked by production.</strong> Configure the public domain, payment providers and production KV, then verify a live paid/confirmed booking to reach 7."],
  },
  {
    now: "The timetable and events UI render, but all opening hours, session times, coaches and capacities remain TBA and are now labelled Sample/Planned on the first screen.",
    acts: ["<strong>Integrity fixed.</strong> Removed premature availability, weekly-competition and unsupported service claims.", "<strong>Blocked by owner facts.</strong> Supply real hours, class times, coaches and capacities to reach 7."],
  },
  {
    now: "Getting-here, groups, camp comparisons and trip-cost planning are available; camps are Phase 2 and enquiry-only.",
    acts: ["<strong>Code complete.</strong> Removed unconfirmed stay, coach, physio/massage and shuttle/provider claims.", "<strong>Blocked by owner facts.</strong> Confirm camp dates/spots, accommodation, drive times, transfer prices and travel costs to reach 7."],
  },
  {
    now: "The site is transparent about concepts and planned services, but coach, partner and testimonial collections are empty and no real facility photo set exists.",
    acts: ["<strong>Integrity fixed.</strong> Labels and claim rules now cover the class hero, facility video/poster, home video and generated station media.", "<strong>Blocked by proof.</strong> Named coaches, credentials, testimonials, confirmed partners and dated real photos are required to reach 6."],
  },
  {
    now: "Recovery shows launch sauna/ice-bath access, member and single/bundle prices, booking route, planned advanced services, adjacent disclaimer and conservative safety guidance.",
    acts: ["<strong>Code complete.</strong> Membership benefits no longer imply access to planned therapy zones.", "<strong>Blocked by operating facts.</strong> Confirm minimum age, session limits, staffing and BaseCamp-specific temperatures/protocols to reach 8."],
  },
  {
    now: "The event calendar component is visible, but all formats remain planned and have no dates, tickets or inclusions.",
    acts: ["<strong>Code complete.</strong> The page no longer implies weekly live events.", "<strong>Blocked by owner facts.</strong> Publish the first real dated events with time, capacity, inclusions and price to reach 6."],
  },
  {
    now: "First-visit, groups, getting-here, policies, expanded FAQ and three bilingual hybrid-race preparation guides form a coherent content base.",
    acts: ["<strong>Target met.</strong> Guides, breadcrumbs, sitemap entries and llms.txt are live in the code.", "Complete no-show, freeze, wider refund, under-18 and recovery rules to progress toward 8."],
  },
  {
    now: "The custom visual system remains polished, responsive and consistent; non-real visuals are labelled instead of presented as proof.",
    acts: ["<strong>Target met.</strong> Representative phone screens and the generated PDFs receive a visual QA pass in this run.", "Real photography would improve credibility without changing the design system."],
  },
  {
    now: "Mega menus, phone navigation, localized routes, nested guide breadcrumbs, sitemap and llms.txt expose the expanded content structure.",
    acts: ["<strong>Target met.</strong> Guide routes are linked in both languages and no route failed the phone audit.", "A future live usability test can support an 8; it is not claimed from code alone."],
  },
  {
    now: mobileScore === 7 ? "The landscape hero video is suppressed on phones, and all 78 public routes passed a 390 x 844 route audit plus representative screenshot review." : "The landscape hero video is suppressed on phones; all 78 public routes and both EN/FIL menu interactions passed at 390 x 844.",
    acts: mobileScore === 7 ? ["<strong>Target met.</strong> No bad status, application error or page-level horizontal overflow was found.", "Keep the audit in CI and add true-device interaction testing before launch."] : ["<strong>Partly complete.</strong> Automated route coverage, overflow checks, and menu focus/open/close behaviour are clean.", "Two of eight headless captures intermittently omit isolated fixed-header compositor layers; obtain clean visible-browser or device captures before awarding 7."],
  },
  {
    now: "About and Why CamSur explain training, recovery, place and phased ambition without first-in-market or unsupported superlative claims.",
    acts: ["<strong>Code complete.</strong> Removed world-class, elite, first, guaranteed-result and unsupported staffing language.", "<strong>Blocked by proof.</strong> Add a real founder/operator identity and named facts that support the story to reach 7."],
  },
];

const references = [
  "Unit 27 for first-screen proof and immediacy",
  "Tiger Muay Thai for programme depth and session choices",
  "Third Space for facility proof and club-level specifications",
  "Tiger Muay Thai for complete price and duration grids",
  "OMMO Athletica for live class booking and payment",
  "OMMO Athletica for a real-time bookable timetable",
  "Tiger Muay Thai for travel, stay and transfer planning",
  "Unit 27 for coach history, ratings and real-world proof",
  "Othership for recovery explanation and safety framing",
  "Club La Santa for dated camps and events",
  "Othership for first-visit and educational content depth",
  "Unit 27 for a visually decisive conversion path",
  "Third Space for deep but usable information architecture",
  "Unit 27 for proven phone usability",
  "Tiger Muay Thai for a long-running destination-training story",
];

data.improve_intro = `Where BaseCamp CamSur improves, dimension by dimension. The requested target total is ${targetTotal}/150; the current defensible code score is ${total}/150. Each card distinguishes completed code work from facts or production evidence that cannot be safely fabricated.`;
data.improve = cards.map((card, index) => ({ d: index, target: targets[index], now: card.now, acts: card.acts, ref: references[index] }));

if (data.pages) {
  data.pages.intro = "The expanded EN/FIL structure now includes first-visit, policy, groups, getting-here and three race-preparation guides. Coaches remains intentionally unbuilt because the real line-up and credentials have not been supplied.";
  const guides = data.pages.items?.find((item) => item.name === "Guides");
  if (guides) {
    guides.path = "/visit/guides";
    guides.why = "<strong>Done 2 Dec.</strong> Built in EN and FIL with evergreen Manila, Singapore and Jakarta hybrid-race preparation guides, nested breadcrumbs, sitemap coverage and llms.txt entries. No unsupported event date or affiliation is claimed.";
  }
  const policies = data.pages.items?.find((item) => item.name === "Booking rules and policies");
  if (policies) policies.why = "<strong>Partly done 2 Dec.</strong> Published the code-backed 14-day booking window, 15-minute checkout hold and 12-hour class cancellation cut-off in EN/FIL. No-show, freeze, wider refund, participation-age and recovery limits remain TBC.";
  data.pages.items = (data.pages.items || []).filter((item) => item.name === "Coaches");
}

data.fixes_intro = "Remediation register checked against the current working tree. Done 2 Dec means the code and both language paths were corrected and validated. Partial or Waiting identifies the exact evidence still required; approval alone is not used to invent a date, person, partner, photo or operating fact.";
data.fixes = [
  { priority: "High", problem: "Prices were still governed as Proposed in BrandBrain while public pages called them published.", where: "BrandBrain authority, public/llms.txt and all price surfaces", fix: "Recorded the owner's approval in BrandBrain and synchronized exact published EN/FIL rates.", status: "Done 2 Dec" },
  { priority: "High", problem: "The founding price could renew indefinitely despite the six-month public offer.", where: "src/lib/payments/founding.ts and payment/account copy", fix: "Count paid founding membership months and apply the discounted rate to at most six; standard price follows.", status: "Done 2 Dec" },
  { priority: "High", problem: "Medical and injury outcomes remained on station pages.", where: "src/data/workout-details.ts and FIL mirror", fix: "Reworded as neutral technique/form cues without protection, fixing or outcome promises.", status: "Done 2 Dec" },
  { priority: "High", problem: "Class, facility and home media could look like real completed-facility proof without a label.", where: "central image/media labelling plus hero and mega-menu renderers", fix: "Labelled unknown/generative class imagery and concept render video/posters wherever displayed.", status: "Done 2 Dec" },
  { priority: "High", problem: "Bare HYROX wording and unsupported coach/result claims could imply affiliation or staffed delivery.", where: "training, programs and FIL copy", fix: "Standardized HYROX-style/CrossFit-style language and removed coach-led, elite coaching and result-tracked claims until evidenced.", status: "Done 2 Dec" },
  { priority: "High", problem: "Schedule and camp first screens implied live availability and confirmed services.", where: "schedule metadata/pages, camps metadata/hero and booking options", fix: "Marked schedule Sample/Planned and camps Phase 2/enquiry-only in the same card; removed unsupported coach, massage and physio promises.", status: "Done 2 Dec" },
  { priority: "High", problem: "Planned facilities and recovery could be read as available at launch.", where: "facilities data, lifestyle, recovery, membership benefits", fix: "Separated launch sauna/ice bath from planned therapies, made cafe/lifestyle and longer-stay status explicit, and added adjacent safety/access/pricing guidance.", status: "Done 2 Dec" },
  { priority: "High", problem: "Facility presentation lacked useful specifications and contradicted itself about being indoors/outdoors.", where: "src/data/facilities.ts and /facilities/training", fix: "Published approved planned counts and the two-indoor-room plus 673 m2 outdoor-zone layout.", status: "Done 2 Dec" },
  { priority: "High", problem: "Booking and policy pages hid code-backed rules behind TBC language.", where: "/membership/policies, /terms and FAQ", fix: "Published the 14-day booking window, 15-minute checkout hold, 12-hour cancellation cut-off, waitlist path and recovery access/pricing; preserved statutory consumer rights.", status: "Done 2 Dec" },
  { priority: "Medium", problem: "Content depth stopped at first-visit and policy pages.", where: "/visit/guides and /fil/visit/guides", fix: "Added an EN/FIL guide hub and evergreen Manila, Singapore and Jakarta preparation guides with breadcrumbs and sitemap coverage.", status: "Done 2 Dec" },
  { priority: "Medium", problem: "The phone homepage still downloaded a landscape hero video and mobile evidence was code-only.", where: "HomeHeroMedia, useDeferredHeroVideo and mobile route audit", fix: `Suppressed the video at 600 px and below; ${mobileScore === 7 ? "78/78 routes passed automated checks and representative screenshots passed visual review" : "78/78 routes and both EN/FIL menu interactions passed, but two of eight headless screenshots intermittently omitted isolated fixed-header compositor layers"}.`, status: mobileScore === 7 ? "Done 2 Dec" : "Partly done" },
  { priority: "Medium", problem: "The event data existed but the calendar was not visible.", where: "/schedule/events", fix: "Rendered the calendar honestly with TBA dates and planned status.", status: "Done 2 Dec" },
  { priority: "Medium", problem: "Consumer-facing refund language could be read as removing statutory remedies.", where: "/terms and /membership/policies", fix: "Clarified provider timing and preserved non-waivable Philippine consumer rights; wider commercial terms remain TBC.", status: "Done 2 Dec" },
  { priority: "High", problem: "The public domain, live payments and production storage are not configured.", where: "environment/deployment", fix: "Set NEXT_PUBLIC_SITE_URL, live PayMongo/PayPal credentials and production KV, then execute an end-to-end paid booking.", status: "Waiting on deployment" },
  { priority: "High", problem: "Schedule, proof and community targets require real operating evidence.", where: "content collections and admin data", fix: "Supply opening hours, class times/capacities/coaches, dated events, testimonials, partners and real dated photos.", status: "Waiting on owner facts" },
  { priority: "Medium", problem: "Travel cannot reach target without specific trip inventory.", where: "visit/camps/getting-here", fix: "Confirm camp dates/spots, stay provider, drive times, transfers and travel-cost figures.", status: "Waiting on owner facts" },
  { priority: "Medium", problem: "Some operating and contract rules are not decided.", where: "policies/terms/recovery", fix: "Confirm no-show, freeze, wider refund, under-18 participation and recovery limits.", status: "Waiting on owner facts" },
  { priority: "Medium", problem: "The public phone, legal operator and installed-equipment proof remain unverified.", where: "contact/privacy/facilities", fix: "Provide verified identity/contact data and dated installation evidence before publishing them as facts.", status: "Waiting on owner facts" },
];

data.decisions_intro = "Approved decisions have been applied. Open rows are factual inputs or production state that cannot be replaced by a generic approval.";
data.decisions = [
  { status: "Settled", topic: "Published prices", note: "The existing PHP/USD price set and early-camp discount are owner-approved and published, not Proposed." },
  { status: "Settled", topic: "Founding offer", note: "30% off for six paid membership months, capped at 100 founding members. No lifetime rate." },
  { status: "Settled", topic: "Recovery launch scope", note: "Sauna and ice bath at launch; advanced recovery services remain Planned." },
  { status: "Settled", topic: "Facility layout", note: "Two indoor training rooms plus a 673 m2 outdoor training zone; no all-under-one-roof claim." },
  { status: "Settled", topic: "Camps and stay", note: "Camps are Phase 2 and enquiry-only; stay/provider and transfers remain unnamed until confirmed." },
  { status: "Open", topic: "Opening date and hours", note: "Required for schedule, visit and structured data. No date or hour was invented." },
  { status: "Open", topic: "Class times, coaches, capacities and final lengths", note: "Required to replace the sample timetable and move Programmes/Schedule/Trust." },
  { status: "Open", topic: "Coach profiles, testimonials, partners and real photos", note: "Required proof for the Trust target." },
  { status: "Open", topic: "Dated events", note: "Dates, times, tickets, capacity and inclusions are required for the Community target." },
  { status: "Open", topic: "Camp and travel facts", note: "Dates, spots, accommodation, transfers, drive times and costs are required for the Travel target." },
  { status: "Open", topic: "Remaining policies", note: "No-show, freeze, wider refund, under-18 participation and recovery-session limits remain TBC." },
  { status: "Open", topic: "Production launch", note: "Real domain, live payment credentials, production KV and deployment verification are absent." },
  { status: "Open", topic: "Verified public identity", note: "Confirm phone number and legal operator name before publication." },
];

data.method = [
  ...(data.method || []).slice(0, 8).filter((item) => !/Visual design and mobile for BaseCamp were judged from the code/i.test(item)),
  "Remediation, 2 December 2026: the current working tree was rescored against the unchanged 15-dimension anchors and frozen competitor evidence. No competitor was re-read or re-scored.",
  "Owner approval in this task was accepted for the existing prices and offer decisions. It was not treated as evidence for missing people, dates, partners, photos, installed equipment or live operations.",
  "Validation includes TypeScript, ESLint, Filipino type generation, a production build, strict BrandBrain audit, 78-route mobile emulation and representative phone screenshots. PDF outputs were rendered to PNG and visually inspected.",
  `The result is ${total}/150 and ${targetCount} of 15 targets met. Scores remain capped wherever the target requires real-world facts or a live end-to-end service.`,
];

if (data.market) {
  data.market.intro = `Three Philippine sites remain in the frozen comparison. BaseCamp's approved Php 3,150 founding rate is at chain level while its Php 4,500 standard monthly rate remains below the cited Manila boutique plans. BaseCamp's current code score is ${total}; this comparison does not claim a live offering before deployment.`;
  const ownRow = data.market.table?.rows?.[data.market.table.own_row];
  if (ownRow) {
    ownRow[2] = "Php 800 / Php 3,150 / Php 4,500";
    ownRow[3] = "Approved published rates; pre-launch code only";
    ownRow[4] = String(total);
  }
}

if (data.info?.rows) {
  const cancellation = data.info.rows.find((row) => row[0] === "Cancellation policy");
  if (cancellation) cancellation[1][0] = 1;
}

if (data.seo) {
  data.seo.intro = "BaseCamp was checked from the current local build; competitor rows remain frozen from 1 December.";
  data.seo.note = "Speed was not measured. BaseCamp now exposes 78 public EN/FIL routes including the guide hub and three localized guides. Canonicals still resolve to localhost until NEXT_PUBLIC_SITE_URL is set in production.";
  if (data.seo.rows?.[0]) {
    data.seo.rows[0].site = "BaseCamp (current local build, 2 Dec)";
    data.seo.rows[0].sitemap = "78";
  }
}

const normalizeDashes = (value) => {
  if (typeof value === "string") return value.replace(/[\u2010-\u2015\u2212]/g, "-").replace(/\u00ad/g, "");
  if (Array.isArray(value)) return value.map(normalizeDashes);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, normalizeDashes(item)]));
  return value;
};

await writeFile(output, `${JSON.stringify(normalizeDashes(data), null, 2)}\n`, "utf8");
console.log(`Wrote ${output}`);
console.log(`Score ${total}/150; ${targetCount}/15 targets met; mobile ${mobileScore}/10.`);
