"use client";

import { motion } from "framer-motion";
import { BarChart3, Code2, Globe, Lightbulb, TrendingUp, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const highlights = [
  {
    icon: Code2,
    title: "Full Stack Engineering",
    description: "React, TypeScript and Node.js systems built for scale and maintainability.",
  },
  {
    icon: BarChart3,
    title: "Data Visualization",
    description: "Interactive D3.js dashboards that turn complex data into clear decisions.",
  },
  {
    icon: TrendingUp,
    title: "Performance",
    description: "60% faster queries and 40% faster deployments through targeted optimization.",
  },
  {
    icon: Users,
    title: "Technical Leadership",
    description: "Mentoring engineers, leading reviews and owning architecture end-to-end.",
  },
  {
    icon: Globe,
    title: "International Delivery",
    description: "Shipped products with distributed teams across India and France.",
  },
  {
    icon: Lightbulb,
    title: "Product Mindset",
    description: "ML integrations, real-time analytics and IoT platforms with measurable impact.",
  },
];

const stats = [
  { end: 8, suffix: "+", label: "Years experience" },
  { end: 20, suffix: "+", label: "Projects delivered" },
  { end: 6, suffix: "", label: "Companies" },
  { end: 2, suffix: "", label: "Countries" },
];

export function About() {
  return (
    <section id="about" className="relative section-padding bg-slate-50 border-y border-slate-200/70">
      <div className="container-max relative">
        <SectionHeading
          badge="About"
          title="Engineering software that"
          titleHighlight="delivers impact"
          description="Senior engineer with 8+ years building scalable, high-performance products for startups and enterprises."
        />

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 rounded-2xl overflow-hidden border border-slate-200 mb-16">
          {stats.map((stat) => (
            <AnimatedCounter key={stat.label} end={stat.end} suffix={stat.suffix} label={stat.label} />
          ))}
        </div>

        <div className="grid lg:grid-cols-[1fr_1.15fr] gap-12 lg:gap-16 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold text-slate-900 mb-6 tracking-tight">
              Hi, I&apos;m Shiva — I build products people rely on.
            </h3>
            <div className="space-y-5 text-slate-600 leading-relaxed">
              <p>
                I&apos;m a <span className="font-semibold text-slate-900">Senior Software Engineer</span>{" "}
                with more than eight years of hands-on experience delivering enterprise-grade
                applications that solve real business problems.
              </p>
              <p>
                My work spans{" "}
                <span className="font-semibold text-slate-900">
                  React, TypeScript, Node.js, D3.js and cloud infrastructure
                </span>
                . I&apos;ve led performance initiatives, built systems that process millions of
                events, and shipped analytics platforms used to make daily business decisions.
              </p>
              <p>
                Beyond code, I mentor engineers, drive architectural decisions and enjoy close
                collaboration with product and design. Working across{" "}
                <span className="font-semibold text-slate-900">India and France</span> has shaped
                how I communicate, plan and deliver with distributed teams.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {["System Design", "Performance", "Scalability", "Mentoring", "Agile Delivery"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-sm font-medium rounded-md bg-white border border-slate-200 text-slate-700"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Highlights */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map(({ icon: Icon, title, description }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
                className="group rounded-xl bg-white border border-slate-200 p-5 hover:border-blue-200 hover:shadow-[0_12px_32px_-16px_rgba(37,99,235,0.25)] transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Icon size={19} />
                </div>
                <h4 className="font-semibold text-slate-900 mb-1.5">{title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
