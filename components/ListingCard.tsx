"use client";

import { motion } from "framer-motion";
import { MapPin, Ruler } from "lucide-react";
import type { Listing } from "@/lib/listings";

export default function ListingCard({
  listing,
  index = 0,
}: {
  listing: Listing;
  index?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group overflow-hidden rounded-[22px] bg-white shadow-[0_10px_30px_-18px_rgba(32,26,20,0.4)]"
    >
      <div
        className={`relative h-48 w-full overflow-hidden bg-gradient-to-br ${listing.gradient}`}
      >
        <div className="absolute inset-0 opacity-30 mix-blend-overlay [background-image:radial-gradient(circle_at_30%_20%,white,transparent_45%)]" />
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.5 }}
        />
        <span className="eyebrow absolute left-4 top-4 rounded-full bg-charcoal/70 px-3 py-1.5 text-sand-light">
          {listing.type}
        </span>
        <span className="eyebrow absolute bottom-4 right-4 rounded-full bg-gold px-3 py-1.5 text-charcoal">
          {listing.acres} ac
        </span>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl text-charcoal">{listing.name}</h3>
          <span className="whitespace-nowrap font-display text-lg text-clay">
            ${listing.price.toLocaleString()}
          </span>
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-charcoal/50">
          <MapPin size={14} /> {listing.location}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
          {listing.description}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-charcoal/10 pt-4">
          <span className="flex items-center gap-1.5 text-xs text-charcoal/50">
            <Ruler size={14} /> {listing.tag}
          </span>
          <span className="eyebrow text-clay transition-transform group-hover:translate-x-1">
            Details →
          </span>
        </div>
      </div>
    </motion.article>
  );
}