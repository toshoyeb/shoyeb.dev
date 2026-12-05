/* The website styles on /websites and the homepage teaser. Each is an archetype,
   not a copy of anyone's site: the preview art in WebsitePreview.astro is drawn
   from scratch, keyed on `id`. Add a style here and give it a preview there.

   `example` is a live site by someone else that shows the style working, so a
   client can try the real thing. Cards credit it by name and open it in a new
   tab; never present one as Shoyeb's own work. */

export type Effort = "Standard" | "Bold";

export interface WebsiteStyle {
  id: string;
  title: string;
  pitch: string;
  goodFor: string;
  effort: Effort;
  timeline: string;
  example: { url: string; by: string };
}

export const websiteStyles: WebsiteStyle[] = [
  {
    id: "world",
    title: "Illustrated world",
    pitch:
      "Your site is a little place to explore: a village, a café or a desk, where every building or object opens a project.",
    goodFor: "Illustrators, cafés, creators",
    effort: "Bold",
    timeline: "3–5 weeks",
    example: { url: "https://lanternwick.framer.website/", by: "Noor Ashby" },
  },
  {
    id: "toy",
    title: "Interactive toy hero",
    pitch:
      "The first screen is something people play with, like water that ripples under the cursor, before they ever scroll.",
    goodFor: "Personal brands, design engineers",
    effort: "Bold",
    timeline: "2–4 weeks",
    example: { url: "https://www.baothiento.com/", by: "Bao To" },
  },
  {
    id: "retro",
    title: "Retro game portfolio",
    pitch:
      "Press start. Each project is a cartridge you slot into a pixel console, with hints and little secrets along the way.",
    goodFor: "Developers, game-adjacent brands",
    effort: "Bold",
    timeline: "3–5 weeks",
    example: { url: "https://arthurchen.net/", by: "Arthur Chen" },
  },
  {
    id: "stage",
    title: "3D exhibition stage",
    pitch:
      "Your work laid out as exhibits on a 3D stage. Visitors unbox them one at a time, with a plain fallback for older phones.",
    goodFor: "Product launches, galleries",
    effort: "Bold",
    timeline: "4–6 weeks",
    example: { url: "https://www.janustiu.com/", by: "Janus Tiu" },
  },
  {
    id: "cv",
    title: "3D CV",
    pitch:
      "A résumé that turns in space as you scroll: experience, skills and links on one object people remember.",
    goodFor: "Job seekers, consultants",
    effort: "Standard",
    timeline: "1–2 weeks",
    example: { url: "https://about.senbuzy.com/", by: "Sen Zheng" },
  },
  {
    id: "explorer",
    title: "Product or property explorer",
    pitch:
      "Hover a floor, a part or a model to pull it out and see the details. Works for buildings, hardware and configurators.",
    goodFor: "Real estate, hardware, configurators",
    effort: "Bold",
    timeline: "3–5 weeks",
    example: { url: "https://solenne-tower-demo.vercel.app/", by: "Lynam Up Media" },
  },
  {
    id: "editorial",
    title: "Editorial studio site",
    pitch:
      "Big, confident type, a live clock and a deep archive. The look of a studio that has nothing to prove.",
    goodFor: "Agencies, creative directors",
    effort: "Standard",
    timeline: "2–3 weeks",
    example: { url: "https://www.danilodemarco.com/", by: "Danilo De Marco" },
  },
  {
    id: "personality",
    title: "Personality-first one-pager",
    pitch:
      "One page with a voice: a cheeky loader, jokes in the copy and a process people actually read to the end.",
    goodFor: "Freelancers, solo founders",
    effort: "Standard",
    timeline: "1–2 weeks",
    example: { url: "https://www.quangdinh.im/", by: "Quang Dinh" },
  },
  {
    id: "explainer",
    title: "Interactive explainer",
    pitch:
      "A long read where the diagrams draw themselves as you scroll, so a hard idea lands in one sitting.",
    goodFor: "SaaS, docs, thought leadership",
    effort: "Standard",
    timeline: "2–4 weeks",
    example: { url: "https://www.makingsoftware.com/", by: "Making Software" },
  },
  {
    id: "shop",
    title: "Shop for makers",
    pitch:
      "A small storefront that feels like your work, not a template: prints, products and checkout in one place.",
    goodFor: "Artists, small D2C brands",
    effort: "Standard",
    timeline: "2–3 weeks",
    example: { url: "https://shutabug.com/", by: "Shutabug" },
  },
];
