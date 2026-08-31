import Reveal from "@/components/Reveal";
import ContourDivider from "@/components/ContourDivider";
import ListingsClient from "./ListingsClient";

export default function ListingsPage() {
  return (
    <div>
      <section className="bg-forest-deep text-sand-light">
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-16 md:px-10 md:pt-20">
          <Reveal>
            <p className="eyebrow text-gold">Available now</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-4 max-w-2xl font-display text-5xl leading-[1.05] md:text-6xl">
              Every parcel we&rsquo;d
              <span className="italic text-clay-light"> walk ourselves.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-lg text-sand-light/70">
              Filter by what you&rsquo;re after — a homesite, hunting ground,
              tillable acreage, or a parcel to hold and watch grow.
            </p>
          </Reveal>
        </div>
        <ContourDivider tone="forest" />
      </section>

      <section className="mx-auto max-w-7xl px-6 pt-14 md:px-10">
        <ListingsClient />
      </section>
    </div>
  );
}