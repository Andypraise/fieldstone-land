import Reveal from "@/components/Reveal";
import ContourDivider from "@/components/ContourDivider";
import LandscapeArt from "@/components/LandscapeArt";

const TIMELINE = [
  {
    year: "2011",
    title: "Started with one county",
    body: "Two founders, a truck, and a hand-drawn map of parcels nobody else wanted to walk.",
  },
  {
    year: "2015",
    title: "Built the title desk in-house",
    body: "Tired of six-week waits, we brought title and survey coordination under one roof.",
  },
  {
    year: "2019",
    title: "Crossed into three states",
    body: "Word of mouth carried us past the county line, then the state line.",
  },
  {
    year: "Today",
    title: "12 counties, one standard",
    body: "Every parcel gets the same walk-it-first diligence, no matter the price point.",
  },
];

const TEAM = [
  { name: "Marion Cade", role: "Founder & Land Specialist", tone: "from-[#3d5a3d] to-[#122a1f]" },
  { name: "Theo Wren", role: "Title & Closing", tone: "from-[#c1622d] to-[#5a2f16]" },
  { name: "Priya Solano", role: "Zoning & Survey", tone: "from-[#7c8a5c] to-[#2b3a1b]" },
  { name: "Dax Fenwick", role: "Buyer Relations", tone: "from-[#d9a441] to-[#8a5a1b]" },
];

export default function AboutPage() {
  return (
    <div>
      <section className="bg-forest-deep text-sand-light">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-16 pt-16 md:grid-cols-2 md:px-10 md:pt-20">
          <div>
            <Reveal>
              <p className="eyebrow text-gold">Since 2011</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-4 font-display text-5xl leading-[1.05] md:text-6xl">
                We walk every
                <br />
                <span className="italic text-clay-light">acre we sell.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-md text-sand-light/70">
                Fieldstone started because two friends kept getting burned by
                listings that looked nothing like the ground itself. So we
                built the company we wished existed.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2} y={40}>
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[24px] shadow-xl">
              <LandscapeArt />
            </div>
          </Reveal>
        </div>
        <ContourDivider tone="forest" />
      </section>

      {/* TIMELINE */}
      <section className="mx-auto max-w-4xl px-6 py-20 md:px-10">
        <Reveal>
          <p className="eyebrow text-clay">Our path</p>
          <h2 className="mt-3 font-display text-4xl">A slow, deliberate build.</h2>
        </Reveal>

        <div className="relative mt-14 border-l border-charcoal/15 pl-8">
          {TIMELINE.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.08} className="relative mb-12 last:mb-0">
              <span className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full bg-clay ring-4 ring-sand-light" />
              <p className="eyebrow text-forest">{t.year}</p>
              <h3 className="mt-2 font-display text-2xl">{t.title}</h3>
              <p className="mt-2 max-w-lg text-charcoal/65">{t.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <ContourDivider tone="sand" />

      {/* TEAM */}
      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <Reveal>
            <p className="eyebrow text-clay">The people</p>
            <h2 className="mt-3 max-w-lg font-display text-4xl">
              A small team that answers the phone.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.08} className="group">
                <div
                  className={`aspect-[3/4] overflow-hidden rounded-[20px] bg-gradient-to-br ${member.tone} transition-transform duration-300 group-hover:-translate-y-1.5`}
                />
                <p className="mt-4 font-display text-lg">{member.name}</p>
                <p className="text-sm text-charcoal/55">{member.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}