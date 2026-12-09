"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  Database,
  Monitor,
  Rocket,
  Server,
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
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    tagline: "Pixel-perfect, accessible interfaces",
    icon: Monitor,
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
    skills: [
      { name: "MySQL", level: 88 },
      { name: "MongoDB", level: 85 },
    ],
  },
  {
    title: "DevOps & Tools",
    tagline: "Shipping fast, safely",
    icon: Rocket,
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
  index,
}: {
  skill: Skill;
  index: number;
}) {
  return (
    <li className="group/row">
      <div className="flex items-baseline justify-between mb-1.5">
        <span className="text-sm font-semibold text-slate-800 group-hover/row:text-slate-950 transition-colors">
          {skill.name}
        </span>
        <span className="text-xs font-medium text-slate-500 tabular-nums">
          <span className="hidden sm:inline mr-1.5 text-slate-400">
            {levelLabel(skill.level)}
          </span>
          {skill.level}%
        </span>
      </div>
      <div
        className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden"
        role="meter"
        aria-label={`${skill.name} proficiency`}
        aria-valuenow={skill.level}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          className="h-full rounded-full bg-blue-600"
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
      className="group relative rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 hover:border-slate-300 hover:shadow-[0_16px_40px_-24px_rgba(15,23,42,0.25)] transition-[box-shadow,border-color] duration-300"
    >

      <header className="flex items-start gap-4 mb-6">
        <div
          className="shrink-0 w-11 h-11 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300"
        >
          <Icon className="w-5 h-5" strokeWidth={2} />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-lg text-slate-900 leading-tight">{category.title}</h3>
          <p className="text-sm text-slate-500 mt-0.5">{category.tagline}</p>
        </div>
        <span
          className="shrink-0 px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-xs font-semibold tabular-nums"
          title="Average proficiency"
        >
          {avg}%
        </span>
      </header>

      <ul className="space-y-4">
        {category.skills.map((skill, i) => (
          <SkillRow key={skill.name} skill={skill} index={i} />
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


  return (
    <section
      id="skills"
      className="relative section-padding bg-white"
    >
      <div className="container-max relative">
        <SectionHeading
          badge="Skills"
          title="Technical"
          titleHighlight="Stack"
          description="Expertise across the full stack — from pixel-perfect UIs and D3-powered data visualizations to scalable backend systems."
        />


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
                    : "text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:border-slate-300"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    className="absolute inset-0 rounded-full bg-slate-900"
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
          className="mt-16 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8"
        >
          <p className="flex items-center justify-center gap-2 text-sm text-slate-600 mb-5 uppercase tracking-widest font-semibold">
            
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
                className="px-4 py-2 rounded-full bg-white border border-slate-200 text-sm font-semibold text-slate-600 cursor-default hover:border-blue-300 hover:text-blue-700 hover:shadow-md transition-[color,border-color,box-shadow] duration-300"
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
