"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import ListingCard from "@/components/ListingCard";
import { listings, type Listing } from "@/lib/listings";

const FILTERS: Array<Listing["type"] | "All"> = [
  "All",
  "Homesite",
  "Recreational",
  "Agricultural",
  "Investment",
];

export default function ListingsClient() {
  const [active, setActive] = useState<(typeof FILTERS)[number]>("All");

  const filtered = useMemo(
    () =>
      active === "All" ? listings : listings.filter((l) => l.type === active),
    [active]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`eyebrow relative rounded-full px-5 py-2.5 transition-colors ${
              active === f
                ? "text-sand-light"
                : "text-charcoal/60 hover:text-charcoal"
            }`}
          >
            {active === f && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-full bg-forest"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative">{f}</span>
          </button>
        ))}
      </div>

      <motion.p
        key={active}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-4 text-sm text-charcoal/50"
      >
        {filtered.length} parcel{filtered.length === 1 ? "" : "s"} available
      </motion.p>

      <motion.div
        layout
        className="mt-8 grid gap-6 pb-24 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((listing, i) => (
          <ListingCard key={listing.slug} listing={listing} index={i} />
        ))}
      </motion.div>
    </div>
  );
}