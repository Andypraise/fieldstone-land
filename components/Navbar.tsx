"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Mountain } from "lucide-react";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Listings" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-forest-deep/95 backdrop-blur border-b border-white/5"
          : "bg-forest-deep"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-clay text-sand-light">
            <Mountain size={18} strokeWidth={2.5} />
          </span>
          <span className="font-display text-xl italic text-sand-light">
            Fieldstone
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-9">
          {LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  className="eyebrow text-sand-light/80 hover:text-sand-light transition-colors"
                >
                  {link.label}
                </Link>
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-2 left-0 right-0 h-[2px] bg-gold"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/contact"
            className="eyebrow rounded-full border border-sand-light/30 px-5 py-2.5 text-sand-light/90 transition-colors hover:border-gold hover:text-gold"
          >
            Talk to us
          </Link>
          <Link
            href="/listings"
            className="eyebrow rounded-full bg-clay px-5 py-2.5 text-sand-light shadow-[0_6px_20px_-6px_rgba(193,98,45,0.7)] transition-transform hover:-translate-y-0.5 hover:bg-clay-light"
          >
            View Land
          </Link>
        </div>

        <button
          className="md:hidden text-sand-light"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-forest-deep"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-2.5 font-display text-lg text-sand-light/90"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-3">
                <Link
                  href="/listings"
                  onClick={() => setOpen(false)}
                  className="eyebrow inline-block rounded-full bg-clay px-5 py-2.5 text-sand-light"
                >
                  View Land
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}