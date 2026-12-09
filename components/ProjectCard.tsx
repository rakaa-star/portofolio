"use client";

import React from "react";
import Image from "next/image";
import { ProjectItem } from "@/lib/data";
import { useLanguage } from "@/lib/languageContext";
import SpotlightCard from "@/components/SpotlightCard";

interface ProjectCardProps {
  proj: ProjectItem & { image?: string };
  idx: number;
}

export default function ProjectCard({ proj, idx }: ProjectCardProps) {
  const { t } = useLanguage();
  const projectNumber = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;

  return (
    <SpotlightCard className="h-full">
      {/* Optional Image Preview when project has a real screenshot */}
      {proj.image && (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-950 border-b border-white/[0.08]">
          <Image
            src={proj.image}
            alt={proj.title}
            fill
            className="object-cover object-top grayscale-[15%] opacity-90 brightness-95 group-hover:grayscale-0 group-hover:opacity-100 group-hover:brightness-100 group-hover:scale-[1.03] transition-all duration-500 ease-out"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
          />
        </div>
      )}

      {/* Editorial Content Area */}
      <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between gap-6">
        <div className="space-y-4">
          {/* Header Meta: Category & Index */}
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="uppercase tracking-[0.18em] text-[11px] text-amber-400 font-medium flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400/80 shrink-0" />
              {proj.category}
            </span>
            <span className="text-[11px] text-zinc-500 font-medium px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06]">
              {projectNumber}
            </span>
          </div>

          {/* Title & Full Readable Description */}
          <div className="space-y-2.5">
            <h3 className="text-xl sm:text-2xl font-sans font-bold tracking-tight text-white group-hover:text-amber-400 transition-colors duration-200 leading-snug">
              {proj.title}
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed font-normal">
              {proj.description}
            </p>
          </div>
        </div>

        {/* Footer: Clean Tech Stack & Action Links */}
        <div className="space-y-5 pt-2">
          {/* Minimal Inline Tech Stack */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-mono text-zinc-400">
            {proj.tech.map((techItem, i) => (
              <React.Fragment key={i}>
                <span className="text-zinc-300 group-hover:text-white transition-colors">
                  {techItem}
                </span>
                {i < proj.tech.length - 1 && (
                  <span className="text-amber-400/50">•</span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Action Links Bar */}
          <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between text-xs sm:text-sm">
            <a
              href={proj.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-amber-400 hover:text-amber-300 transition-colors group/link cursor-pointer"
            >
              <span>{t.projects.liveDemo}</span>
              <span className="group-hover/link:translate-x-1 transition-transform">
                →
              </span>
            </a>

            {proj.github && (
              <a
                href={proj.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <span>{t.projects.github}</span>
                <span className="text-amber-400">↗</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
