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
  return (
    <section id="experience" className="relative section-padding bg-slate-50 border-y border-slate-200/70">
      <div className="container-max relative">
        <SectionHeading
          badge="Experience"
          title="Professional"
          titleHighlight="Journey"
          description="8+ years across product companies, enterprises and international teams in India and France."
        />

        <ol className="relative max-w-4xl mx-auto">
          {/* Timeline rail */}
          <div className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-slate-200" aria-hidden />

          {experiences.map((exp, i) => (
            <motion.li
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="relative pl-8 sm:pl-12 pb-10 last:pb-0"
            >
              {/* Dot */}
              <span
                className={`absolute left-0 sm:left-1 top-6 w-[15px] h-[15px] rounded-full border-[3px] border-white ring-1 ${
                  exp.current ? "bg-blue-600 ring-blue-600" : "bg-slate-300 ring-slate-300"
                }`}
                aria-hidden
              />

              <article className="group rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 hover:border-slate-300 hover:shadow-[0_16px_40px_-24px_rgba(15,23,42,0.25)] transition-all duration-300">
                <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{exp.role}</h3>
                    <p className="text-blue-600 font-medium">{exp.company}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 sm:justify-end">
                    {exp.current && (
                      <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Current
                      </span>
                    )}
                    {exp.international && (
                      <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                        International
                      </span>
                    )}
                  </div>
                </header>

                <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-500 mb-5">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={14} className="text-slate-400" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} className="text-slate-400" />
                    {exp.location} · {exp.type}
                  </span>
                </div>

                <ul className="space-y-2 mb-5">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-sm text-slate-600 leading-relaxed">
                      <span className="mt-2 w-1 h-1 rounded-full bg-slate-400 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs font-medium rounded bg-slate-100 text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
