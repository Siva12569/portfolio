"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Download,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { site } from "@/lib/site";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const metrics = [
  { value: "8+", label: "Years building production software" },
  { value: "6", label: "Companies across 2 countries" },
  { value: "60%", label: "Query performance improvement" },
  { value: "40%", label: "Faster CI/CD deployments" },
];

const coreStack = ["React", "TypeScript", "Node.js", "D3.js", "Microservices", "AWS"];

export function Hero() {
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16 bg-white"
    >
      {/* Subtle background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgb(15 23 42 / 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgb(15 23 42 / 0.04) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 80% 60% at 50% 30%, black 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 60% at 50% 30%, black 40%, transparent 100%)",
          }}
        />
        <div className="absolute -top-40 right-[-10%] w-[640px] h-[640px] rounded-full bg-blue-100/60 blur-3xl" />
      </div>

      <div className="relative container-max w-full px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-14 lg:gap-16 items-center">
          {/* Left: intro */}
          <div>
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="inline-flex items-center gap-2 pl-2 pr-3 py-1 rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 text-xs font-semibold mb-7"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to senior & lead engineering roles
            </motion.div>

            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.05]"
            >
              {site.name}
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-4 text-xl sm:text-2xl font-medium text-slate-600"
            >
              {site.role}
              <span className="block mt-1 text-lg sm:text-xl text-blue-600">
                Full Stack · Data Visualization · Distributed Systems
              </span>
            </motion.p>

            <motion.p
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl"
            >
              I design and build scalable web platforms — from performant React front-ends and
              D3-powered analytics dashboards to Node.js microservices handling millions of
              events — for enterprises and product teams in India and France.
            </motion.p>

            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={15} className="text-slate-400" />
                {site.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Briefcase size={15} className="text-slate-400" />
                {site.yearsExperience} years experience
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe size={15} className="text-slate-400" />
                India · France
              </span>
            </motion.div>

            <motion.div
              custom={5}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <button
                onClick={() => scrollTo("#experience")}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold shadow-sm shadow-blue-600/20 hover:bg-blue-700 transition-colors"
              >
                View Experience
                <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
              <a
                href={site.resume}
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-300 bg-white text-slate-800 font-semibold hover:border-slate-400 hover:bg-slate-50 transition-colors"
              >
                <Download size={18} />
                Download Resume
              </a>
              <div className="flex items-center gap-1 ml-1">
                {[
                  { icon: Linkedin, href: site.linkedin, label: "LinkedIn" },
                  { icon: Github, href: site.github, label: "GitHub" },
                  { icon: Mail, href: `mailto:${site.email}`, label: "Email" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    className="w-11 h-11 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: profile card */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-slate-200 to-slate-100" />
            <div className="relative rounded-2xl bg-white p-7 shadow-[0_24px_48px_-24px_rgba(15,23,42,0.18)]">
              <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center text-lg font-bold">
                  SM
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Currently
                  </p>
                  <p className="font-semibold text-slate-900 truncate">{site.role}</p>
                  <p className="text-sm text-slate-500 truncate">{site.currentCompany}</p>
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-px bg-slate-100 rounded-xl overflow-hidden my-6">
                {metrics.map((m) => (
                  <div key={m.label} className="bg-white p-4">
                    <dt className="sr-only">{m.label}</dt>
                    <dd className="text-2xl font-bold text-slate-900 tabular-nums">{m.value}</dd>
                    <p className="mt-1 text-xs leading-snug text-slate-500">{m.label}</p>
                  </div>
                ))}
              </dl>

              <p className="text-xs font-medium uppercase tracking-wider text-slate-400 mb-3">
                Core stack
              </p>
              <div className="flex flex-wrap gap-2">
                {coreStack.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-[#0A66C2] text-white text-sm font-semibold hover:bg-[#004182] transition-colors"
              >
                <Linkedin size={16} />
                Connect on LinkedIn
              </a>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
