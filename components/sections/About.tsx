"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  Users,
  Zap,
  Award,
  TrendingUp,
  Lightbulb,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const highlights = [
  {
    icon: Code2,
    title: "Full Stack Expert",
    description:
      "Deep expertise in React, Node.js, TypeScript, and modern web technologies.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Globe,
    title: "International Experience",
    description:
      "Delivered enterprise solutions across India and France at scale.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Zap,
    title: "Performance Driven",
    description:
      "Optimized systems achieving 60%+ performance gains and handling millions of events.",
    color: "from-orange-500 to-yellow-500",
  },
  {
    icon: Users,
    title: "Tech Leader",
    description:
      "Mentored teams, led architectural decisions, and shipped products end-to-end.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Lightbulb,
    title: "Innovator",
    description:
      "Built AI-powered dashboards, ML integrations, and real-time analytics systems.",
    color: "from-indigo-500 to-purple-500",
  },
  {
    icon: TrendingUp,
    title: "Results-Driven",
    description:
      "Delivered 40% faster CI/CD pipelines and scaled systems for millions of users.",
    color: "from-rose-500 to-pink-500",
  },
];

const stats = [
  { end: 8, suffix: "+", label: "Years Experience", icon: <Award size={20} /> },
  { end: 20, suffix: "+", label: "Projects Delivered", icon: <Code2 size={20} /> },
  { end: 5, suffix: "", label: "Companies", icon: <Globe size={20} /> },
  { end: 2, suffix: "", label: "Countries", icon: <TrendingUp size={20} /> },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export function About() {
  return (
    <section id="about" className="relative section-padding overflow-hidden bg-gradient-to-b from-white via-blue-50/30 to-white">
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [0, 50, 0], x: [0, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity }}
          className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-300/20 to-cyan-300/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, -50, 0], x: [0, -30, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute bottom-1/4 right-0 w-80 h-80 bg-gradient-to-br from-indigo-300/20 to-purple-300/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container-max relative">
        <SectionHeading
          badge="About Me"
          title="Passionate about"
          titleHighlight="building great software"
          description="Senior engineer with 8+ years crafting scalable, high-performance solutions that drive real business impact."
        />

        {/* Stats Grid - Enhanced */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20"
        >
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={itemVariants}>
              <AnimatedCounter
                end={stat.end}
                suffix={stat.suffix}
                label={stat.label}
                icon={stat.icon}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content - Two Column */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">
          {/* Left - Bio with Enhanced Styling */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Subtle background glow */}
            <div className="absolute -inset-8 bg-gradient-to-r from-blue-100/30 via-indigo-100/20 to-transparent rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative">
              <motion.h3 
                className="text-4xl font-bold text-gray-900 mb-8 leading-tight"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                Building software that{" "}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  scales & inspires
                </span>
              </motion.h3>
              
              <div className="space-y-6 text-gray-700 leading-relaxed">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-lg"
                >
                  I&apos;m a{" "}
                  <span className="text-gray-900 font-bold">
                    Senior Software Engineer
                  </span>{" "}
                  with 8+ years of hands-on experience building enterprise-grade applications that solve real business challenges.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="text-lg"
                >
                  My expertise spans{" "}
                  <span className="font-semibold text-blue-700">
                    React, Node.js, TypeScript, and cloud infrastructure
                  </span>
                  . I&apos;ve led performance optimization initiatives, built scalable systems handling millions of events, and shipped products across startups and enterprises.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="text-lg"
                >
                  Beyond code, I mentor engineers, architect solutions, and thrive in collaborative environments. My international experience across{" "}
                  <span className="font-semibold text-indigo-700">
                    India and France
                  </span>{" "}
                  brings diverse perspectives to every challenge I tackle.
                </motion.p>
              </div>

              {/* Skills Tags */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="mt-10 flex flex-wrap gap-2"
              >
                {[
                  "React",
                  "Node.js",
                  "TypeScript",
                  "AWS",
                  "Performance",
                  "Scalability",
                  "Leadership",
                  "System Design",
                ].map((tag, idx) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + idx * 0.04 }}
                    whileHover={{ y: -2, scale: 1.05 }}
                    className="px-4 py-2 text-sm font-semibold rounded-full bg-white border border-gray-200 text-gray-700 cursor-default hover:border-blue-400 hover:shadow-md transition-all duration-300"
                  >
                    {tag}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Highlight Cards Grid with Better Styling */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {highlights.map(({ icon: Icon, title, description, color }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="group relative"
              >
                {/* Animated glow on hover */}
                <motion.div
                  className={`absolute -inset-1 rounded-2xl bg-gradient-to-br ${color} opacity-0 group-hover:opacity-25 blur-xl transition-all duration-500`}
                  whileHover={{ blur: 20 }}
                />

                {/* Card */}
                <div className={`relative bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden`}>
                  {/* Top gradient accent */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${color}`} />
                  
                  <div className="relative">
                    {/* Icon */}
                    <motion.div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 shadow-lg`}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon size={20} className="text-white" />
                    </motion.div>

                    {/* Content */}
                    <h4 className="font-bold text-gray-900 mb-2 text-base">
                      {title}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
