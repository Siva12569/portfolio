"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Bot,
  Factory,
  Github,
  Network,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  icon: LucideIcon;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    id: "ai-voice-chat",
    title: "AI Voice Chat Platform",
    category: "Real-time AI",
    description:
      "A real-time conversational AI platform with voice and text support. WebSockets provide low-latency communication, audio streaming enables seamless voice, and a React front-end keeps the experience intuitive.",
    tech: ["React", "TypeScript", "WebSockets", "Node.js", "Audio Streaming"],
    icon: Bot,
    githubUrl: site.github,
    featured: true,
  },
  {
    id: "enterprise-analytics",
    title: "Enterprise Analytics Dashboard",
    category: "Data Visualization",
    description:
      "A business-intelligence platform delivering real-time analytics with D3.js charts. Supports multi-tenant data, role-based access and interactive drill-down reports backed by MongoDB and Redis.",
    tech: ["React", "D3.js", "TypeScript", "Node.js", "MongoDB", "Redis"],
    icon: BarChart3,
    githubUrl: site.github,
    featured: true,
  },
  {
    id: "iot-monitoring",
    title: "IoT Monitoring Platform",
    category: "Industrial IoT",
    description:
      "Monitors thousands of industrial sensors in real time, with anomaly detection, historical trend analysis and automated alerting surfaced through React dashboards.",
    tech: ["React", "Node.js", "MySQL", "WebSockets", "Chart.js"],
    icon: Factory,
    githubUrl: site.github,
  },
  {
    id: "api-gateway",
    title: "Microservices API Gateway",
    category: "Platform & Infrastructure",
    description:
      "A production-ready gateway handling routing, authentication, rate limiting and load balancing for a microservices ecosystem, containerised with Docker for straightforward orchestration.",
    tech: ["Node.js", "Express", "Docker", "Redis", "JWT"],
    icon: Network,
    githubUrl: site.github,
  },
];

function isRealLink(url?: string): url is string {
  return !!url && url !== "#";
}

export function Projects() {
  return (
    <section id="projects" className="section-padding relative bg-white">
      <div className="container-max relative">
        <SectionHeading
          badge="Selected Work"
          title="Featured"
          titleHighlight="Projects"
          description="A selection of systems I've designed and built across AI, analytics, IoT and platform engineering."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group flex flex-col rounded-2xl bg-white border border-slate-200 p-7 hover:border-slate-300 hover:shadow-[0_20px_48px_-28px_rgba(15,23,42,0.3)] transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <Icon size={22} />
                  </div>
                  {project.featured && (
                    <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-blue-50 text-blue-700 border border-blue-100">
                      Featured
                    </span>
                  )}
                </div>

                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  {project.category}
                </p>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{project.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-xs font-medium rounded bg-slate-100 text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(isRealLink(project.githubUrl) || isRealLink(project.liveUrl)) && (
                  <div className="flex items-center gap-5 pt-5 border-t border-slate-100 text-sm font-semibold">
                    {isRealLink(project.githubUrl) && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-700 hover:text-slate-900"
                      >
                        <Github size={16} />
                        Source
                      </a>
                    )}
                    {isRealLink(project.liveUrl) && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700"
                      >
                        Live demo
                        <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:border-slate-400 transition-colors"
          >
            <Github size={17} />
            More on GitHub
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-[#0A66C2] hover:bg-blue-50 transition-colors"
          >
            Recommendations on LinkedIn
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
