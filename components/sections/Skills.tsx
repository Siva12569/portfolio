"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface Skill {
  name: string;
  level: number;
  color: string;
}

interface SkillCategory {
  title: string;
  emoji: string;
  gradient: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    emoji: "🎨",
    gradient: "from-cyan-500 to-blue-500",
    skills: [
      { name: "React.js", level: 95, color: "from-cyan-500 to-blue-500" },
      { name: "TypeScript", level: 90, color: "from-blue-500 to-indigo-500" },
      { name: "JavaScript", level: 95, color: "from-yellow-400 to-orange-500" },
      { name: "Redux", level: 85, color: "from-purple-500 to-violet-500" },
      { name: "HTML5 / CSS3", level: 92, color: "from-orange-500 to-red-500" },
    ],
  },
  {
    title: "Backend",
    emoji: "⚙️",
    gradient: "from-green-500 to-emerald-500",
    skills: [
      { name: "Node.js", level: 93, color: "from-green-500 to-emerald-500" },
      { name: "Express.js", level: 90, color: "from-gray-500 to-gray-600" },
      { name: "REST APIs", level: 95, color: "from-blue-500 to-cyan-500" },
      { name: "Microservices", level: 88, color: "from-indigo-500 to-purple-500" },
      { name: "Python", level: 75, color: "from-yellow-500 to-blue-500" },
    ],
  },
  {
    title: "Database",
    emoji: "🗄️",
    gradient: "from-orange-500 to-amber-500",
    skills: [
      { name: "MySQL", level: 88, color: "from-orange-500 to-amber-500" },
      { name: "MongoDB", level: 85, color: "from-green-500 to-emerald-500" },
    ],
  },
  {
    title: "DevOps & Tools",
    emoji: "🚀",
    gradient: "from-purple-500 to-pink-500",
    skills: [
      { name: "Git / GitHub", level: 92, color: "from-gray-700 to-gray-900" },
      { name: "CI/CD", level: 82, color: "from-blue-500 to-cyan-500" },
      { name: "Docker", level: 78, color: "from-sky-500 to-blue-500" },
      { name: "Jest / Testing", level: 85, color: "from-red-500 to-rose-500" },
      { name: "Performance Opt.", level: 90, color: "from-purple-500 to-pink-500" },
    ],
  },
];

// Innovative Skill Card Component - Premium Gem Style
function SkillBox({ skill, index }: { skill: Skill; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
      animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.5, rotate: -15 }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      whileHover={{ scale: 1.1, y: -8 }}
      className="relative group cursor-pointer"
    >
      {/* Enhanced Animated Glow Effect */}
      <motion.div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-25 blur-2xl transition-all duration-500`}
        whileHover={{ blur: 25 }}
      />
      <motion.div
        className={`absolute -inset-1 rounded-2xl bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-15 blur-lg transition-all duration-500`}
      />

      {/* Main Card - Premium Gradient with Minimal Border */}
      <motion.div 
        className={`relative h-32 rounded-2xl bg-gradient-to-br ${skill.color} overflow-hidden border border-white/20`}
        animate={{ boxShadow: "0 4px 12px rgba(0, 0, 0, 0.06)" }}
        whileHover={{ boxShadow: "0 12px 24px rgba(0, 0, 0, 0.12)" }}
        transition={{ duration: 0.3 }}
      >
        {/* Shimmer Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Inner Content */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/90 to-white/80 backdrop-blur-xl flex flex-col items-center justify-center">
          
          {/* Animated Circular Progress Ring */}
          <svg
            className="absolute w-24 h-24 transform -rotate-90"
            viewBox="0 0 100 100"
          >
            {/* Background Circle - Subtle */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#f0f0f0"
              strokeWidth="1.5"
              opacity="0.6"
            />
            {/* Animated Progress Circle */}
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="url(#grad)"
              strokeWidth="2.5"
              strokeDasharray={2 * Math.PI * 45}
              initial={{ strokeDashoffset: 2 * Math.PI * 45 }}
              animate={inView ? { strokeDashoffset: 2 * Math.PI * 45 * (1 - skill.level / 100) } : { strokeDashoffset: 2 * Math.PI * 45 }}
              transition={{ duration: 1.3, delay: index * 0.08, ease: "easeOut" }}
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </svg>

          {/* Level Percentage - Center */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
            transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
            className="text-center z-10"
          >
            <motion.span
              className={`block text-4xl font-black bg-gradient-to-r ${skill.color} bg-clip-text text-transparent`}
              animate={inView ? { scale: [1, 1.08, 1] } : {}}
              transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2.5 }}
            >
              {skill.level}
            </motion.span>
            <span className="text-xs font-bold text-gray-400 mt-0.5 uppercase tracking-wider">level</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Skill Name Below */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
        transition={{ delay: index * 0.08 + 0.2, duration: 0.5 }}
        className="mt-3.5 text-center"
      >
        <p className="font-bold text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-300">
          {skill.name}
        </p>
      </motion.div>

      {/* Floating Particles - Enhanced */}
      {inView && (
        <>
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute w-1 h-1 rounded-full bg-gradient-to-br ${skill.color}`}
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{
                x: Math.cos((i / 4) * Math.PI * 2) * 40,
                y: Math.sin((i / 4) * Math.PI * 2) * 40,
                opacity: [0, 0.5, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                delay: i * 0.35,
              }}
              style={{ left: "50%", top: "50%", marginLeft: "-2px", marginTop: "-2px" }}
            />
          ))}
        </>
      )}
    </motion.div>
  );
}

export function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  };

  const categoryVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="skills" className="relative section-padding overflow-hidden bg-gradient-to-b from-white via-blue-50/30 to-white">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-blue-300/20 to-cyan-300/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, -30, 0], x: [0, -20, 0] }}
          transition={{ duration: 18, repeat: Infinity }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-indigo-300/20 to-purple-300/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container-max relative">
        <SectionHeading
          badge="Technical Skills"
          title="My"
          titleHighlight="Tech Stack"
          description="Expertise across the full stack — from pixel-perfect UIs to scalable backend systems."
        />

        {/* Skills Grid by Category */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="space-y-16"
        >
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              variants={categoryVariants}
              className="group"
            >
              {/* Category Header with Icon */}
              <div className="flex items-center gap-4 mb-8">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.15 }}
                  transition={{ duration: 0.7 }}
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center text-3xl shadow-lg`}
                >
                  {category.emoji}
                </motion.div>
                <div>
                  <h3 className="font-bold text-2xl text-gray-900">
                    {category.title}
                  </h3>
                  <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mt-2" />
                </div>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBox
                    key={skill.name}
                    skill={skill}
                    index={skillIndex}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Tech Stack - Floating Badges */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-20 pt-12 border-t border-gray-200"
        >
          <p className="text-center text-sm text-gray-600 mb-6 uppercase tracking-widest font-semibold">
            Also Experienced With
          </p>
          <motion.div
            className="flex flex-wrap justify-center gap-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              "D3.js",
              "WebSockets",
              "Redis",
              "AWS",
              "Nginx",
              "GraphQL",
              "Webpack",
              "Vite",
              "Tailwind CSS",
              "Next.js",
            ].map((tech, i) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ y: -3 }}
                className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm font-semibold text-gray-600 cursor-default hover:border-blue-300 hover:text-gray-900 transition-all duration-300 shadow-sm hover:shadow-md"
              >
                {tech}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
