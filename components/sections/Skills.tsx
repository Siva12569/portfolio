"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  Database,
  Monitor,
  Rocket,
  Server,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  tagline: string;
  icon: LucideIcon;
  gradient: string;
  tint: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    tagline: "Pixel-perfect, accessible interfaces",
    icon: Monitor,
    gradient: "from-cyan-500 to-blue-600",
    tint: "bg-cyan-50 text-cyan-700",
    skills: [
      { name: "React.js", level: 95 },
      { name: "JavaScript", level: 95 },
      { name: "HTML5 / CSS3", level: 92 },
      { name: "TypeScript", level: 90 },
      { name: "Redux", level: 85 },
    ],
  },
  {
    title: "Data Visualization",
    tagline: "Turning data into interactive stories",
    icon: BarChart3,
    gradient: "from-orange-500 to-rose-500",
    tint: "bg-orange-50 text-orange-700",
    skills: [
      { name: "D3.js", level: 85 },
      { name: "SVG & Canvas", level: 85 },
      { name: "Interactive Dashboards", level: 88 },
    ],
  },
  {
    title: "Backend",
    tagline: "Scalable services and clean APIs",
    icon: Server,
    gradient: "from-emerald-500 to-teal-600",
    tint: "bg-emerald-50 text-emerald-700",
    skills: [
      { name: "REST APIs", level: 95 },
      { name: "Node.js", level: 93 },
      { name: "Express.js", level: 90 },
      { name: "Microservices", level: 88 },
      { name: "Python", level: 75 },
    ],
  },
  {
    title: "Database",
    tagline: "Reliable, well-modelled data",
    icon: Database,
    gradient: "from-amber-500 to-orange-600",
    tint: "bg-amber-50 text-amber-700",
    skills: [
      { name: "MySQL", level: 88 },
      { name: "MongoDB", level: 85 },
    ],
  },
  {
    title: "DevOps & Tools",
    tagline: "Shipping fast, safely",
    icon: Rocket,
    gradient: "from-violet-500 to-fuchsia-600",
    tint: "bg-violet-50 text-violet-700",
    skills: [
      { name: "Git / GitHub", level: 92 },
      { name: "Performance Opt.", level: 90 },
      { name: "Jest / Testing", level: 85 },
      { name: "CI/CD", level: 82 },
      { name: "Docker", level: 78 },
    ],
  },
];

const additionalTech = [
  "Next.js",
  "Tailwind CSS",
  "GraphQL",
  "WebSockets",
  "Redis",
  "AWS",
  "Nginx",
  "Webpack",
  "Vite",
];

function levelLabel(level: number) {
  if (level >= 90) return "Expert";
  if (level >= 80) return "Advanced";
  return "Proficient";
}

function SkillRow({
  skill,
  gradient,
  index,
}: {
  skill: Skill;
  gradient: string;
  index: number;
}) {
  return (
    <li className="group/row">
      <div className="flex items-baseline justify-between mb-1.5">
        <span className="text-sm font-semibold text-gray-800 group-hover/row:text-gray-950 transition-colors">
          {skill.name}
        </span>
        <span className="text-xs font-medium text-gray-500 tabular-nums">
          <span className="hidden sm:inline mr-1.5 text-gray-400">
            {levelLabel(skill.level)}
          </span>
          {skill.level}%
        </span>
      </div>
      <div
        className="h-1.5 w-full rounded-full bg-gray-100 overflow-hidden"
        role="meter"
        aria-label={`${skill.name} proficiency`}
        aria-valuenow={skill.level}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.15 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </li>
  );
}

function CategoryCard({ category, index }: { category: SkillCategory; index: number }) {
  const Icon = category.icon;
  const avg = Math.round(
    category.skills.reduce((sum, s) => sum + s.level, 0) / category.skills.length
  );

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={{ y: -6 }}
      className="group relative rounded-3xl bg-white/90 backdrop-blur-xl border border-gray-200/80 p-6 sm:p-7 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.12)] hover:shadow-[0_20px_40px_-16px_rgba(59,130,246,0.25)] hover:border-blue-200 transition-[box-shadow,border-color] duration-300"
    >
      {/* Top accent line */}
      <div
        className={`absolute inset-x-6 top-0 h-px bg-gradient-to-r ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
      />

      <header className="flex items-start gap-4 mb-6">
        <div
          className={`shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center shadow-lg shadow-gray-900/10 group-hover:scale-105 group-hover:rotate-3 transition-transform duration-300`}
        >
          <Icon className="w-6 h-6 text-white" strokeWidth={2} />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-lg text-gray-900 leading-tight">{category.title}</h3>
          <p className="text-sm text-gray-500 mt-0.5">{category.tagline}</p>
        </div>
        <span
          className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold tabular-nums ${category.tint}`}
          title="Average proficiency"
        >
          {avg}%
        </span>
      </header>

      <ul className="space-y-4">
        {category.skills.map((skill, i) => (
          <SkillRow key={skill.name} skill={skill} gradient={category.gradient} index={i} />
        ))}
      </ul>
    </motion.article>
  );
}

export function Skills() {
  const [active, setActive] = useState<string>("All");
  const filters = ["All", ...skillCategories.map((c) => c.title)];
  const visible =
    active === "All" ? skillCategories : skillCategories.filter((c) => c.title === active);

  const totalSkills = skillCategories.reduce((n, c) => n + c.skills.length, 0);
  const expertCount = skillCategories.flatMap((c) => c.skills).filter((s) => s.level >= 90).length;

  return (
    <section
      id="skills"
      className="relative section-padding overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white"
    >
      {/* Background: soft grid + glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgb(226 232 240 / 0.6) 1px, transparent 1px), linear-gradient(to bottom, rgb(226 232 240 / 0.6) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
        <motion.div
          animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-10 left-0 w-80 h-80 bg-gradient-to-br from-blue-300/25 to-cyan-200/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, -30, 0], x: [0, -20, 0] }}
          transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-violet-300/25 to-orange-200/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container-max relative">
        <SectionHeading
          badge="Technical Skills"
          title="My"
          titleHighlight="Tech Stack"
          description="Expertise across the full stack — from pixel-perfect UIs and D3-powered data visualizations to scalable backend systems."
        />

        {/* Summary stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-3 max-w-xl mx-auto mb-10 rounded-2xl bg-white/80 backdrop-blur border border-gray-200/80 divide-x divide-gray-200/80 shadow-sm"
        >
          {[
            { value: skillCategories.length, label: "Domains" },
            { value: totalSkills, label: "Core skills" },
            { value: expertCount, label: "Expert level" },
          ].map((stat) => (
            <div key={stat.label} className="py-4 text-center">
              <div className="text-2xl font-black text-gray-900 tabular-nums">{stat.value}</div>
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Category filter */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {filters.map((f) => {
            const isActive = f === active;
            return (
              <button
                key={f}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(f)}
                className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
                  isActive
                    ? "text-white"
                    : "text-gray-600 hover:text-gray-900 bg-white border border-gray-200 hover:border-gray-300"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md shadow-blue-500/25"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{f}</span>
              </button>
            );
          })}
        </div>

        {/* Category cards */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((category, i) => (
              <CategoryCard key={category.title} category={category} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Additional tech */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 rounded-3xl border border-dashed border-gray-300 bg-white/60 backdrop-blur p-6 sm:p-8"
        >
          <p className="flex items-center justify-center gap-2 text-sm text-gray-600 mb-5 uppercase tracking-widest font-semibold">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            Also Experienced With
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {additionalTech.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ y: -3 }}
                className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm font-semibold text-gray-600 cursor-default hover:border-blue-300 hover:text-blue-700 hover:shadow-md transition-[color,border-color,box-shadow] duration-300"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
