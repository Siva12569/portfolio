"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  highlights: string[];
  tags: string[];
  current?: boolean;
  international?: boolean;
  gradient: string;
}

const experiences: ExperienceItem[] = [
  {
    id: "soulax",
    company: "Soulax Software Pvt Ltd",
    role: "Senior Software Engineer",
    period: "June 2025 – Present",
    location: "Hyderabad, India",
    type: "Full-time",
    current: true,
    gradient: "from-blue-500 to-cyan-500",
    highlights: [
      "Leading end-to-end application development for enterprise clients",
      "Architecting and optimizing React-based front-end systems for performance",
      "Delivering client-focused solutions with measurable business impact",
      "Driving performance optimization initiatives across the stack",
    ],
    tags: ["React", "Node.js", "TypeScript", "Microservices"],
  },
  {
    id: "citridot",
    company: "Citridot Solutions",
    role: "Senior Software Engineer",
    period: "June 2024 – June 2025",
    location: "India",
    type: "Full-time",
    gradient: "from-indigo-500 to-purple-500",
    highlights: [
      "Designed and built scalable full-stack applications for clients",
      "Implemented RESTful APIs and microservices architecture",
      "Mentored junior developers and conducted technical reviews",
      "Improved CI/CD pipelines reducing deployment time by 40%",
    ],
    tags: ["React", "Node.js", "REST APIs", "CI/CD"],
  },
  {
    id: "coforge",
    company: "Coforge",
    role: "Senior Software Engineer",
    period: "June 2022 – January 2024",
    location: "India",
    type: "Full-time",
    gradient: "from-green-500 to-emerald-500",
    highlights: [
      "Built and maintained large-scale enterprise applications",
      "Collaborated with cross-functional teams across multiple time zones",
      "Developed reusable component libraries using React and TypeScript",
      "Optimized database queries resulting in 60% performance improvement",
    ],
    tags: ["React", "TypeScript", "MySQL", "MongoDB", "Node.js"],
  },
  {
    id: "paris-media",
    company: "Paris Media One",
    role: "Senior Full Stack Engineer",
    period: "May 2021 – May 2022",
    location: "France",
    type: "Full-time",
    international: true,
    gradient: "from-orange-500 to-red-500",
    highlights: [
      "Built interactive React dashboards for media analytics platforms",
      "Integrated Machine Learning APIs for content recommendation engines",
      "Developed scalable Node.js microservices handling millions of events",
      "Worked with MySQL and MongoDB for data persistence and analytics",
    ],
    tags: ["React", "Node.js", "ML APIs", "MySQL", "MongoDB", "Microservices"],
  },
  {
    id: "msa-france",
    company: "MSA France",
    role: "Full Stack Engineer",
    period: "April 2020 – September 2020",
    location: "France",
    type: "Full-time",
    international: true,
    gradient: "from-pink-500 to-rose-500",
    highlights: [
      "Developed analytics dashboards using React and D3.js",
      "Built Node.js backend services for data processing pipelines",
      "Created interactive data visualizations for agricultural analytics",
      "Collaborated with French engineering teams on agile projects",
    ],
    tags: ["React", "Node.js", "D3.js", "Analytics"],
  },
  {
    id: "axelta",
    company: "Axelta Systems",
    role: "Software Web Developer",
    period: "June 2016 – July 2019",
    location: "India",
    type: "Full-time",
    gradient: "from-teal-500 to-cyan-500",
    highlights: [
      "Developed IoT monitoring systems and data pipeline solutions",
      "Built React dashboards for real-time sensor data visualization",
      "Created data pipelines for IoT device telemetry processing",
      "Mentored junior developers and established coding best practices",
    ],
    tags: ["React", "IoT", "Data Pipelines", "JavaScript", "Node.js"],
  },
];

export function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="experience" className="relative section-padding bg-gradient-to-b from-white via-blue-50/30 to-white overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [0, 40, 0], x: [0, -30, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-40 -right-32 w-80 h-80 bg-gradient-to-br from-blue-300/20 to-indigo-300/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, -40, 0], x: [0, 30, 0] }}
          transition={{ duration: 22, repeat: Infinity }}
          className="absolute -bottom-32 -left-32 w-96 h-96 bg-gradient-to-br from-purple-300/20 to-pink-300/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container-max relative">
        <SectionHeading
          badge="Work History"
          title="My Professional"
          titleHighlight="Journey"
          description="8+ years across startups, enterprises, and international companies in India and France."
        />

        {/* Two-Sided Timeline Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="relative"
        >
          {/* Center Timeline Line */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5">
            <div className="h-full bg-gradient-to-b from-transparent via-blue-300/40 to-transparent" />
          </div>

          <div className="space-y-12 lg:space-y-16">
            {experiences.map((exp, i) => {
              const isEven = i % 2 === 0;

              return (
                <motion.div
                  key={exp.id}
                  variants={itemVariants}
                  className={`relative flex items-center ${
                    isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Left/Right Content */}
                  <div className="w-full lg:w-1/2 px-0 lg:px-8">
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="group relative"
                    >
                      {/* Gradient Background Glow */}
                      <div
                        className={`absolute -inset-1 rounded-3xl bg-gradient-to-br ${exp.gradient} opacity-0 group-hover:opacity-20 blur-2xl transition-all duration-500`}
                      />

                      {/* Card */}
                      <div className="relative bg-white border border-gray-200 p-8 rounded-3xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
                        {/* Top Gradient Bar */}
                        <div
                          className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${exp.gradient}`}
                        />

                        {/* Header */}
                        <div className="mb-5">
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <div>
                              <h3 className="font-bold text-xl text-gray-900">
                                {exp.company}
                              </h3>
                              <p className={`font-semibold text-base mt-1 bg-gradient-to-r ${exp.gradient} bg-clip-text text-transparent`}>
                                {exp.role}
                              </p>
                            </div>
                            <div className="flex gap-2 flex-wrap justify-end">
                              {exp.current && (
                                <motion.span
                                  animate={{ scale: [1, 1.05, 1] }}
                                  transition={{ duration: 2, repeat: Infinity }}
                                  className="px-3 py-1 text-xs font-bold rounded-full bg-green-100 text-green-700 border border-green-300"
                                >
                                  Current
                                </motion.span>
                              )}
                              {exp.international && (
                                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-indigo-100 text-indigo-700 border border-indigo-300">
                                  🌍 International
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Meta Info */}
                          <div className="space-y-1 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <Calendar size={14} className={`text-transparent bg-gradient-to-r ${exp.gradient} bg-clip-text`} />
                              <span>{exp.period}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin size={14} className={`text-transparent bg-gradient-to-r ${exp.gradient} bg-clip-text`} />
                              <span>{exp.location}</span>
                            </div>
                          </div>
                        </div>

                        {/* Highlights */}
                        <div className="space-y-2.5 mb-6">
                          {exp.highlights.map((highlight, j) => (
                            <motion.div
                              key={j}
                              initial={{ opacity: 0, x: -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: j * 0.05 }}
                              className="flex items-start gap-3"
                            >
                              <div
                                className={`w-2 h-2 rounded-full mt-2 shrink-0 bg-gradient-to-r ${exp.gradient}`}
                              />
                              <p className="text-sm text-gray-700 leading-relaxed">
                                {highlight}
                              </p>
                            </motion.div>
                          ))}
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200">
                          {exp.tags.map((tag, idx) => (
                            <motion.span
                              key={tag}
                              initial={{ opacity: 0, scale: 0.8 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: idx * 0.03 }}
                              className={`px-3 py-1 text-xs font-semibold rounded-lg bg-gradient-to-r ${exp.gradient} bg-opacity-10 text-gray-700 border border-gray-200 hover:border-gray-300 transition-colors`}
                            >
                              {tag}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Center Timeline Dot */}
                  <div className="hidden lg:flex justify-center items-center w-0 relative">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2, type: "spring" }}
                      className={`w-6 h-6 rounded-full border-4 border-white bg-gradient-to-br ${exp.gradient} shadow-lg relative z-10`}
                    >
                      {exp.current && (
                        <motion.div
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute inset-0 rounded-full border-2 border-current opacity-50"
                        />
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
