"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  titleHighlight?: string;
  description?: string;
  centered?: boolean;
}

export function SectionHeading({
  badge,
  title,
  titleHighlight,
  description,
  centered = true,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`mb-14 ${centered ? "text-center" : ""}`}
    >
      {badge && (
        <div
          className={`flex items-center gap-3 mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 ${
            centered ? "justify-center" : ""
          }`}
        >
          <span className="h-px w-8 bg-blue-600/40" />
          {badge}
          {centered && <span className="h-px w-8 bg-blue-600/40" />}
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-slate-900 leading-tight">
        {title}{" "}
        {titleHighlight && <span className="text-blue-600">{titleHighlight}</span>}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed ${
            centered ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
