"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="rounded-[24px] bg-sand-light p-8 shadow-[0_20px_50px_-30px_rgba(32,26,20,0.5)] md:p-10">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center py-10 text-center"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest text-sand-light">
              <Check size={26} />
            </span>
            <h3 className="mt-5 font-display text-2xl">Message sent.</h3>
            <p className="mt-2 max-w-xs text-charcoal/60">
              A Fieldstone specialist will follow up within one business day.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="First name" placeholder="Jordan" />
              <Field label="Last name" placeholder="Reyes" />
            </div>
            <Field label="Email" placeholder="jordan@email.com" type="email" />
            <Field label="Phone" placeholder="(555) 018-2290" type="tel" />
            <div>
              <label className="eyebrow text-charcoal/50">
                What are you looking for?
              </label>
              <textarea
                rows={4}
                placeholder="Acreage, budget, county, timeline..."
                className="mt-2 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-clay"
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="eyebrow inline-flex items-center gap-2 rounded-full bg-clay px-6 py-3.5 text-sand-light shadow-[0_10px_30px_-10px_rgba(193,98,45,0.8)]"
            >
              Send message <ArrowRight size={15} />
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label className="eyebrow text-charcoal/50">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-clay"
      />
    </div>
  );
}