"use client";

import { Download, Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/lib/site";

const socialLinks = [
  { icon: Linkedin, href: site.linkedin, label: "LinkedIn" },
  { icon: Github, href: site.github, label: "GitHub" },
  { icon: Mail, href: `mailto:${site.email}`, label: "Email" },
];

const quickLinks = ["About", "Skills", "Experience", "Projects", "Contact"];

export function Footer() {
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="container-max px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr] gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-9 h-9 rounded-lg bg-white text-slate-950 flex items-center justify-center text-sm font-bold">
                SM
              </span>
              <span className="font-semibold text-white">{site.name}</span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm">
              {site.role} building scalable web platforms, data visualizations and modern user
              experiences.
            </p>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0A66C2] text-white text-sm font-semibold hover:bg-[#004182] transition-colors"
            >
              <Linkedin size={16} />
              Connect on LinkedIn
            </a>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">
              Navigate
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollTo(`#${item.toLowerCase()}`)}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-white transition-colors">
                  {site.email}
                </a>
              </li>
              <li>{site.location}</li>
              <li>
                <a
                  href={site.resume}
                  download
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Download size={14} />
                  Download resume
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-md hover:text-white hover:bg-slate-800 transition-colors"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
