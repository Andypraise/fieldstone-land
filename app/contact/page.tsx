import { Mail, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import ContourDivider from "@/components/ContourDivider";
import ContactForm from "./ContactForm";

const INFO = [
  { icon: MapPin, label: "Office", value: "212 Ridgeline Road, Blue Hollow County" },
  { icon: Phone, label: "Call or text", value: "(555) 018-2290" },
  { icon: Mail, label: "Email", value: "hello@fieldstoneland.co" },
];

export default function ContactPage() {
  return (
    <div>
      <section className="bg-forest-deep text-sand-light">
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-16 md:px-10 md:pt-20">
          <Reveal>
            <p className="eyebrow text-gold">Get in touch</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-4 max-w-2xl font-display text-5xl leading-[1.05] md:text-6xl">
              Let&rsquo;s find your
              <span className="italic text-clay-light"> ground.</span>
            </h1>
          </Reveal>
        </div>
        <ContourDivider tone="forest" />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-[1fr_1.3fr]">
          <div>
            <Reveal>
              <p className="eyebrow text-clay">Reach us directly</p>
              <h2 className="mt-3 font-display text-3xl">
                We keep it to a small team on purpose.
              </h2>
            </Reveal>

            <div className="mt-8 space-y-5">
              {INFO.map((item, i) => (
                <Reveal key={item.label} delay={0.06 * i} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-sand-light">
                    <item.icon size={17} />
                  </span>
                  <div>
                    <p className="eyebrow text-charcoal/45">{item.label}</p>
                    <p className="mt-1 text-charcoal/80">{item.value}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.24} className="mt-10 rounded-[20px] bg-sand p-6">
              <p className="eyebrow text-clay">Office hours</p>
              <p className="mt-2 text-sm text-charcoal/65">
                Monday – Friday, 8am – 6pm. Saturday walkthroughs by
                appointment.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}