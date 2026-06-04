"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  Download,
  Mail,
  ArrowDown,
  Github,
  Linkedin,
  Briefcase,
  MapPin,
  Sparkles,
} from "lucide-react";

const floatingTechIcons = [
  { label: "React", icon: "⚛️", x: "-8%", y: "15%", delay: 0 },
  { label: "Node.js", icon: "🟢", x: "92%", y: "10%", delay: 0.2 },
  { label: "TypeScript", icon: "📘", x: "-5%", y: "65%", delay: 0.4 },
  { label: "Python", icon: "🐍", x: "88%", y: "60%", delay: 0.6 },
  { label: "MongoDB", icon: "🍃", x: "8%", y: "88%", delay: 0.8 },
  { label: "Docker", icon: "🐳", x: "85%", y: "85%", delay: 1.0 },
];

export function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-br from-white via-blue-50/50 to-indigo-50/30"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* Animated orbs */}
      <motion.div
        className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-gradient-to-br from-blue-300/30 via-transparent to-transparent rounded-full blur-3xl"
        animate={{
          y: [0, 100, 0],
          x: [0, 50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute -bottom-32 -right-32 w-[700px] h-[700px] bg-gradient-to-tl from-indigo-300/20 via-purple-300/20 to-transparent rounded-full blur-3xl"
        animate={{
          y: [0, -80, 0],
          x: [0, -50, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating tech icons with emoji */}
      {floatingTechIcons.map(({ label, icon, x, y, delay }) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: delay + 0.5, duration: 0.6, type: "spring" }}
          style={{ left: x, top: y }}
          className="absolute hidden lg:flex items-center gap-2 px-3 py-2 rounded-2xl text-xs font-bold border border-gray-200/80 bg-white/60 backdrop-blur-lg shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 cursor-default"
        >
          <span className="text-lg">{icon}</span>
          <span className="text-gray-800">{label}</span>
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: delay,
            }}
            className="w-1 h-1 rounded-full bg-blue-500"
          />
        </motion.div>
      ))}

      <div className="relative z-10 container-max px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          {/* Status Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-300 backdrop-blur-sm mb-8 shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            <motion.span
              className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-lg shadow-green-500/50"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span>Open to Opportunities</span>
          </motion.div>

          {/* Main Heading - Stylish */}
          <motion.div variants={itemVariants} className="mb-8">
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-gray-900 mb-4 tracking-tight leading-tight">
              Hi, I&apos;m{" "}
              <motion.span
                className="inline-block"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
              >
                <span className="relative">
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 blur-2xl opacity-30"
                    animate={{ opacity: [0.2, 0.4, 0.2] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  />
                  <span className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Shiva Mottu
                  </span>
                </span>
              </motion.span>
            </h1>
          </motion.div>

          {/* Animated Role - Enhanced */}
          <motion.div
            variants={itemVariants}
            className="mb-8 h-16 flex items-center justify-center"
          >
            <div className="relative px-8 py-4 rounded-2xl border-2 border-transparent bg-gradient-to-r from-blue-50 to-indigo-50 backdrop-blur-xl shadow-xl">
              {/* Animated border gradient */}
              <motion.div
                className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-0 group-hover:opacity-20 blur"
                animate={{ opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <div className="relative">
                <TypeAnimation
                  sequence={[
                    "Senior Software Engineer",
                    2500,
                    "Full Stack Developer",
                    2500,
                    "React & Node.js Specialist",
                    2500,
                    "System Architect",
                    2500,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
                />
              </div>
            </div>
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-gray-700 max-w-3xl mx-auto mb-6 leading-relaxed font-medium"
          >
            Building scalable, high-performance applications with clean code and user-centric design. 8+ years of crafting solutions that matter.
          </motion.p>

          {/* Info Cards */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12 flex-wrap"
          >
            {[
              { icon: MapPin, label: "Telangana, India", color: "from-blue-500 to-cyan-500" },
              { icon: Briefcase, label: "8+ Years Experience", color: "from-indigo-500 to-blue-500" },
              { icon: Sparkles, label: "Always Learning", color: "from-purple-500 to-pink-500" },
            ].map(({ icon: Icon, label, color }, idx) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + idx * 0.1 }}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-xl bg-gradient-to-r ${color} bg-opacity-10 border border-gray-200 backdrop-blur-sm shadow-md hover:shadow-lg transition-all hover:scale-105`}
              >
                <Icon size={18} className={`text-transparent bg-gradient-to-r ${color} bg-clip-text`} />
                <span className="text-sm font-semibold text-gray-800">{label}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons - Premium Style */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 flex-wrap"
          >
            <motion.a
              href="/resume.pdf"
              download
              whileHover={{ scale: 1.08, y: -4 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-4 text-base font-bold rounded-2xl text-white overflow-hidden shadow-xl hover:shadow-2xl transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 group-hover:from-blue-700 group-hover:via-indigo-700 group-hover:to-purple-700 transition-all duration-300" />
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-blue-400 to-purple-400 blur-xl transition-opacity duration-300"
                animate={{ opacity: [0, 0.1, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <div className="relative flex items-center gap-2 justify-center">
                <Download size={20} />
                <span>Download Resume</span>
              </div>
            </motion.a>

            <motion.button
              onClick={() => scrollTo("#projects")}
              whileHover={{ scale: 1.08, y: -4 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-4 text-base font-bold rounded-2xl text-gray-900 overflow-hidden border-2 border-gray-900 hover:border-indigo-600 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-indigo-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">View My Projects</div>
            </motion.button>

            <motion.button
              onClick={() => scrollTo("#contact")}
              whileHover={{ scale: 1.08, y: -4 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-4 text-base font-bold rounded-2xl bg-white text-gray-900 border-2 border-gray-200 hover:border-indigo-300 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-100 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
              <div className="relative flex items-center gap-2">
                <Mail size={20} />
                <span>Get in Touch</span>
              </div>
            </motion.button>
          </motion.div>

          {/* Social Links - Enhanced */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-3 mb-16"
          >
            {[
              { icon: Github, href: "https://github.com/shivamottu", label: "GitHub", color: "from-gray-700 to-gray-900" },
              { icon: Linkedin, href: "https://linkedin.com/in/shivamottu", label: "LinkedIn", color: "from-blue-600 to-blue-800" },
              { icon: Mail, href: "mailto:shivamottu@gmail.com", label: "Email", color: "from-red-500 to-pink-600" },
            ].map(({ icon: Icon, href, label, color }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.15, y: -6 }}
                whileTap={{ scale: 0.9 }}
                className="group relative w-14 h-14 rounded-2xl flex items-center justify-center overflow-hidden shadow-lg hover:shadow-2xl transition-all"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${color}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <Icon size={24} className="relative text-white transition-transform group-hover:scale-110" />
              </motion.a>
            ))}
          </motion.div>

          {/* Scroll Indicator */}
          <motion.button
            onClick={() => scrollTo("#about")}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="flex flex-col items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors"
            aria-label="Scroll down"
          >
            <span className="text-xs font-bold uppercase tracking-widest">Explore</span>
            <motion.div
              animate={{ y: [0, 10, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-blue-600"
            >
              <ArrowDown size={24} strokeWidth={3} />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>

      {/* Code Window - Premium Style */}
      <motion.div
        initial={{ opacity: 0, x: 100, y: 50 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="absolute right-8 bottom-20 hidden xl:block"
      >
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="relative"
        >
          {/* Glow effect */}
          <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />

          {/* Code card */}
          <div className="relative w-96 bg-gradient-to-br from-gray-900 to-gray-950 backdrop-blur-xl p-6 shadow-2xl border border-gray-800 rounded-2xl overflow-hidden">
            {/* Top bar */}
            <div className="flex items-center gap-2 mb-5 pb-4 border-b border-gray-700">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span className="ml-auto text-xs text-gray-400 font-mono">SeniorSWE.js</span>
            </div>

            {/* Code */}
            <div className="font-mono text-sm space-y-1.5 text-left">
              <p><span className="text-purple-400">const</span> <span className="text-blue-300">me</span> = {`{`}</p>
              <p className="pl-4"><span className="text-green-400">name</span>: <span className="text-amber-300">&quot;Shiva Mottu&quot;</span>,</p>
              <p className="pl-4"><span className="text-green-400">role</span>: <span className="text-amber-300">&quot;Senior Software Engineer&quot;</span>,</p>
              <p className="pl-4"><span className="text-green-400">expertise</span>: [</p>
              <p className="pl-8"><span className="text-amber-300">&quot;React&quot;</span>, <span className="text-amber-300">&quot;Node.js&quot;</span>,</p>
              <p className="pl-8"><span className="text-amber-300">&quot;TypeScript&quot;</span>, <span className="text-amber-300">&quot;AWS&quot;</span></p>
              <p className="pl-4">],</p>
              <p className="pl-4"><span className="text-green-400">passionate</span>: <span className="text-green-400">true</span></p>
              <p>{`}`}</p>
              <motion.p
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="text-cyan-400 font-bold"
              >
                ▊
              </motion.p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
