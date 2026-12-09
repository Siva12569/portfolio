"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const education = [
  {
    id: "masters",
    degree: "Master of Science",
    field: "Computer Science",
    institution: "Université Côte d'Azur",
    location: "Nice, France",
    period: "2020 – 2021",
    description:
      "Advanced studies in software engineering and distributed systems.",
    highlights: ["Distributed Systems", "Machine Learning", "Software Architecture"],
  },
  {
    id: "bachelors",
    degree: "Bachelor of Technology",
    field: "Computer Science & Engineering",
    institution: "Jawaharlal Nehru Technological University",
    location: "Hyderabad, India",
    period: "2012 – 2016",
    description:
      "Foundations in algorithms, data structures, databases and software development.",
    highlights: ["Algorithms & Data Structures", "Database Systems", "Web Technologies"],
  },
];

const certifications = [
  { title: "Python Certification", issuer: "HackerRank" },
  { title: "JavaScript Certification", issuer: "edX" },
];

export function Education() {
  return (
    <section id="education" className="section-padding relative bg-slate-50 border-y border-slate-200/70">
      <div className="container-max">
        <SectionHeading
          badge="Education"
          title="Academic"
          titleHighlight="Background"
          description="Formal education complemented by continuous learning and industry certifications."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {education.map((edu, i) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="rounded-2xl border border-slate-200 bg-white p-7 hover:border-slate-300 hover:shadow-[0_16px_40px_-24px_rgba(15,23,42,0.25)] transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <GraduationCap size={21} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="font-semibold text-slate-900 text-lg leading-tight">
                      {edu.degree}
                    </h3>
                    <span className="text-sm text-slate-500 tabular-nums">{edu.period}</span>
                  </div>
                  <p className="text-blue-600 font-medium text-sm mt-0.5">{edu.field}</p>
                  <p className="mt-2 text-sm text-slate-700 font-medium">{edu.institution}</p>
                  <p className="text-sm text-slate-500 inline-flex items-center gap-1">
                    <MapPin size={13} /> {edu.location}
                  </p>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{edu.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {edu.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-2 py-0.5 text-xs font-medium rounded bg-slate-100 text-slate-600"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7"
        >
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
            Certifications
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="flex items-center gap-3 rounded-xl bg-white border border-slate-200 px-4 py-3"
              >
                <Award size={18} className="text-amber-500 shrink-0" />
                <div className="min-w-0">
                  <p className="font-medium text-slate-900 text-sm">{cert.title}</p>
                  <p className="text-xs text-slate-500">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
