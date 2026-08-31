"use client";

import { motion } from "framer-motion";

export default function ContourDivider({
  tone = "sand",
  flip = false,
}: {
  tone?: "sand" | "forest" | "charcoal";
  flip?: boolean;
}) {
  const strokeColor =
    tone === "forest" ? "#f2e8d5" : tone === "charcoal" ? "#c1622d" : "#1b3a2b";

  const lines = [
    "M0,40 C 150,10 300,70 450,40 C 600,10 750,70 900,40 C 1050,10 1200,70 1440,40",
    "M0,55 C 150,25 300,85 450,55 C 600,25 750,85 900,55 C 1050,25 1200,85 1440,55",
    "M0,70 C 150,40 300,100 450,70 C 600,40 750,100 900,70 C 1050,40 1200,100 1440,70",
  ];

  return (
    <div
      className={`w-full overflow-hidden leading-none ${flip ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="w-full h-[60px] md:h-[90px]"
      >
        {lines.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke={strokeColor}
            strokeWidth={1.4}
            strokeOpacity={0.35 + i * 0.18}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: i * 0.15, ease: "easeInOut" }}
          />
        ))}
      </svg>
    </div>
  );
}