import Link from "next/link";
import { Mountain, AtSign, Compass, Mail } from "lucide-react";
import ContourDivider from "./ContourDivider";

export default function Footer() {
  return (
    <footer className="bg-forest-deep text-sand-light">
      <ContourDivider tone="forest" />

      <div className="mx-auto max-w-7xl px-6 pb-12 pt-2 md:px-10">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-clay">
                <Mountain size={18} strokeWidth={2.5} />
              </span>

              <span className="font-display text-xl italic">
                Fieldstone
              </span>
            </div>

            <p className="mt-4 max-w-xs text-sm text-sand-light/60">
              We help people find ground worth standing on — acreage,
              homesites, and land investments across the region.
            </p>

            {/* Social Icons */}
            <div className="mt-5 flex gap-3">
              {[Compass, AtSign, Mail].map((Icon, i) => (
                <Link
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-sand-light/70 transition-colors hover:border-gold hover:text-gold"
                  aria-label="social link"
                >
                  <Icon size={16} />
                </Link>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <p className="eyebrow text-gold">Explore</p>

            <ul className="mt-4 space-y-2 text-sm text-sand-light/70">
              <li>
                <Link href="/" className="hover:text-sand-light">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/listings" className="hover:text-sand-light">
                  Listings
                </Link>
              </li>

              <li>
                <Link href="/about" className="hover:text-sand-light">
                  About
                </Link>
              </li>

              <li>
                <Link href="/contact" className="hover:text-sand-light">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Parcels */}
          <div>
            <p className="eyebrow text-gold">Parcels</p>

            <ul className="mt-4 space-y-2 text-sm text-sand-light/70">
              <li>Homesites</li>
              <li>Recreational acreage</li>
              <li>Agricultural land</li>
              <li>Investment parcels</li>
            </ul>
          </div>

          {/* Visit */}
          <div>
            <p className="eyebrow text-gold">Visit</p>

            <ul className="mt-4 space-y-2 text-sm text-sand-light/70">
              <li>212 Ridgeline Road</li>
              <li>Blue Hollow County</li>
              <li>hello@fieldstoneland.co</li>
              <li>(555) 018-2290</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-sand-light/40 md:flex-row">
          <p>
            © {new Date().getFullYear()} Fieldstone Land Co. All rights
            reserved.
          </p>

          <p>Design concept — not a licensed brokerage.</p>
        </div>
      </div>
    </footer>
  );
}