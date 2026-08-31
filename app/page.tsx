import Link from "next/link";
import { ArrowRight, Compass, FileCheck, Landmark, Wallet } from "lucide-react";
import Reveal from "@/components/Reveal";
import ContourDivider from "@/components/ContourDivider";
import Counter from "@/components/Counter";
import ListingCard from "@/components/ListingCard";
import LandscapeArt from "@/components/LandscapeArt";
import { listings, stats } from "@/lib/listings";

const FEATURES = [
  {
    icon: Compass,
    title: "Guided walkthroughs",
    body: "Every parcel gets a boots-on-the-ground walk with a local land specialist before you ever sign.",
  },
  {
    icon: FileCheck,
    title: "Title, cleared",
    body: "We run title and survey up front, so what you see in the listing is what closes.",
  },
  {
    icon: Landmark,
    title: "Zoning, explained",
    body: "Plain-language zoning and easement notes for every tract — no county-office runaround.",
  },
  {
    icon: Wallet,
    title: "Financing that fits",
    body: "Owner financing and land-loan partners for parcels that don't fit a bank's usual mold.",
  },
];

export default function Home() {
  const featured = listings.slice(0, 3);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-forest-deep text-sand-light">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-24 pt-16 md:grid-cols-2 md:px-10 md:pb-32 md:pt-20">
          <div>
            <Reveal>
              <p className="eyebrow text-gold">Land &amp; acreage, done right</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-4 font-display text-5xl leading-[1.05] md:text-6xl">
                Ground worth
                <br />
                <span className="italic text-clay-light">standing on.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-md text-sand-light/70">
                Fieldstone finds, verifies, and hands you the paperwork on
                homesites, acreage, and investment land — no surprises at
                closing, no guessing at the county line.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/listings"
                  className="group eyebrow inline-flex items-center gap-2 rounded-full bg-clay px-6 py-3.5 text-sand-light shadow-[0_10px_30px_-10px_rgba(193,98,45,0.8)] transition-transform hover:-translate-y-0.5"
                >
                  Browse listings
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/about"
                  className="eyebrow rounded-full border border-sand-light/25 px-6 py-3.5 text-sand-light/85 transition-colors hover:border-gold hover:text-gold"
                >
                  Our story
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} y={40} className="relative">
            <div className="relative aspect-[4/5] w-full max-w-md justify-self-center overflow-hidden rounded-[28px] shadow-2xl md:justify-self-end">
              <LandscapeArt />
            </div>
            <div className="absolute -bottom-6 left-1/2 w-[85%] -translate-x-1/2 rounded-2xl bg-sand-light p-5 text-charcoal shadow-xl md:left-6 md:translate-x-0">
              <p className="eyebrow text-clay">Featured this week</p>
              <p className="mt-1 font-display text-lg">Ridgeline Meadow</p>
              <p className="mt-1 text-sm text-charcoal/60">
                12.4 acres · Blue Hollow County
              </p>
              <p className="mt-2 font-display text-xl text-forest">$189,000</p>
            </div>
          </Reveal>
        </div>
        <ContourDivider tone="forest" />
      </section>

      {/* STATS STRIP */}
      <section className="border-b border-charcoal/10 bg-sand-light">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-14 md:grid-cols-4 md:px-10">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center md:text-left">
              <p className="font-display text-4xl text-forest">
                <Counter to={s.value} suffix={s.suffix} />
              </p>
              <p className="eyebrow mt-2 text-charcoal/50">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROMO BAND */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
          <Reveal className="relative overflow-hidden rounded-[24px] bg-linear-to-br from-[#3d5a3d] to-[#122a1f] p-8 text-sand-light md:p-10">
            <p className="eyebrow text-gold">On-site, this month</p>
            <p className="mt-3 max-w-sm font-display text-2xl leading-snug">
              Walk three parcels in one afternoon with a Fieldstone specialist.
            </p>
            <p className="mt-3 max-w-sm text-sm text-sand-light/70">
              We&rsquo;ll build a custom route across active listings near you —
              boots, maps, and boundary flags included.
            </p>
            <Link
              href="/contact"
              className="eyebrow mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-5 py-3 text-charcoal transition-transform hover:-translate-y-0.5"
            >
              Book a walkthrough <ArrowRight size={15} />
            </Link>
            <div className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-clay/30 blur-2xl" />
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col justify-between rounded-[24px] bg-gold p-8 text-charcoal md:p-10">
            <div>
              <p className="eyebrow">Owner financing</p>
              <p className="mt-3 font-display text-2xl leading-snug">
                No bank? No problem on select parcels.
              </p>
            </div>
            <p className="mt-6 text-sm text-charcoal/70">
              Terms as low as 10% down, fixed rate, no prepayment penalty.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <div className="grid gap-10 md:grid-cols-2 md:items-end">
            <Reveal>
              <p className="eyebrow text-clay">How we work</p>
              <h2 className="mt-3 font-display text-4xl leading-tight md:text-5xl">
                Land, handled
                <br />
                <span className="italic text-forest">without the guesswork.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-md text-charcoal/65">
                Buying ground is different from buying a house — the diligence
                lives in title, access, and zoning, not square footage. We do
                that work before a parcel ever gets listed.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.08} className="rounded-[20px] bg-sand-light p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-sand-light">
                  <f.icon size={19} />
                </span>
                <h3 className="mt-5 font-display text-lg">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/60">
                  {f.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
        <ContourDivider tone="sand" />
      </section>

      {/* FEATURED LISTINGS */}
      <section className="mx-auto max-w-7xl px-6 py-4 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <p className="eyebrow text-clay">Featured ground</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">
              A few parcels worth a Saturday drive.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/listings"
              className="eyebrow inline-flex items-center gap-2 text-forest hover:text-clay"
            >
              All listings <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((listing, i) => (
            <ListingCard key={listing.slug} listing={listing} index={i} />
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-clay text-sand-light">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:px-10">
          <Reveal>
            <p className="eyebrow text-charcoal/70">Ready when you are</p>
            <h2 className="mt-3 font-display text-4xl leading-tight md:text-5xl">
              Tell us the kind of ground you&rsquo;re after.
            </h2>
            <p className="mt-4 max-w-md text-sand-light/85">
              A few questions about acreage, budget, and what you plan to do
              with it — we&rsquo;ll send back a shortlist within a day.
            </p>
            <Link
              href="/contact"
              className="eyebrow mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-sand-light transition-transform hover:-translate-y-0.5"
            >
              Start the conversation <ArrowRight size={15} />
            </Link>
          </Reveal>
          <Reveal delay={0.12} className="relative">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-[24px] bg-linear-to-br from-[#e08349] to-[#5a2f16] shadow-xl">
              <LandscapeArt />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}