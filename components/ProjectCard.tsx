"use client";

import React from "react";
import Image from "next/image";
import { ProjectItem } from "@/lib/data";
import { useLanguage } from "@/lib/languageContext";
import SpotlightCard from "@/components/SpotlightCard";
import { TechIcon } from "@/components/TechIcon";

interface ProjectCardProps {
  proj: ProjectItem & { image?: string };
  idx: number;
}

function ProjectPreviewCanvas({
  proj,
  idx,
  projectNumber,
}: {
  proj: ProjectItem;
  idx: number;
  projectNumber: string;
}) {
  const titleLower = proj.title.toLowerCase();
  const isEcommerce = titleLower.includes("commerce") || idx === 0;
  const isAi = titleLower.includes("ai") || titleLower.includes("writing") || idx === 1;
  const isLearning = titleLower.includes("learning") || titleLower.includes("edtech") || idx === 2;

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#141418] via-[#0e0e11] to-[#09090b] p-5 sm:p-6 flex items-center justify-center overflow-hidden select-none">
      {/* Subtle Architectural Dot Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(#ffffff10_1px,transparent_1px)] [background-size:18px_18px] opacity-60 pointer-events-none"
      />

      {/* Ambient Gold Spotlight Behind Mockup */}
      <div
        aria-hidden="true"
        className="absolute -right-10 -bottom-10 w-52 h-52 rounded-full bg-amber-500/[0.08] blur-3xl pointer-events-none group-hover:bg-amber-500/[0.15] transition-colors duration-500"
      />

      {/* Subtle Giant Watermark Number */}
      <span
        aria-hidden="true"
        className="absolute -left-2 -bottom-5 font-sans font-black text-[110px] leading-none text-white/[0.025] tracking-tighter pointer-events-none group-hover:text-amber-400/[0.04] transition-colors duration-500"
      >
        {projectNumber}
      </span>

      {/* Top Floating Category & Status */}
      <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between z-20">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-black/70 border border-white/[0.1] text-amber-400 backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          {proj.category}
        </span>

        <span className="text-[10px] font-mono text-zinc-400 px-2 py-0.5 rounded-full bg-black/60 border border-white/[0.08] backdrop-blur-md">
          #{projectNumber}
        </span>
      </div>

      {/* Bespoke Domain-Specific Miniature UI Showcase */}
      <div className="relative z-10 w-full max-w-[92%] mt-5 transition-transform duration-500 ease-out group-hover:scale-[1.03] group-hover:-translate-y-0.5">
        {isEcommerce ? (
          /* 01: E-Commerce Analytics Dashboard Mockup */
          <div className="rounded-xl bg-[#0b0b0e]/95 border border-white/[0.1] p-3.5 shadow-2xl space-y-3">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-zinc-700" />
                <span className="w-2 h-2 rounded-full bg-zinc-700" />
                <span className="text-[10px] font-mono text-zinc-400 ml-1">
                  analytics.overview
                </span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded">
                +24.8%
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-2">
                <div className="text-[9px] font-mono text-zinc-500">Revenue</div>
                <div className="text-xs font-mono font-bold text-white mt-0.5">$48.2k</div>
              </div>
              <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-2">
                <div className="text-[9px] font-mono text-zinc-500">Orders</div>
                <div className="text-xs font-mono font-bold text-amber-400 mt-0.5">1,420</div>
              </div>
              <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-2">
                <div className="text-[9px] font-mono text-zinc-500">Stock</div>
                <div className="text-xs font-mono font-bold text-emerald-400 mt-0.5">98.4%</div>
              </div>
            </div>

            {/* Mini Bar Chart */}
            <div className="flex items-end gap-1.5 h-11 pt-1 px-1">
              {[42, 68, 54, 85, 62, 94, 78, 100].map((h, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-t-sm transition-all duration-500 ${
                    i === 7 || i === 5
                      ? "bg-amber-400"
                      : "bg-white/[0.12] group-hover:bg-amber-400/40"
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        ) : isAi ? (
          /* 02: AI Writing Assistant Split Editor Mockup */
          <div className="rounded-xl bg-[#0b0b0e]/95 border border-white/[0.1] p-3.5 shadow-2xl space-y-2.5">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
              <span className="text-[10px] font-mono text-zinc-400 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                prompt-engine.md
              </span>
              <span className="text-[9px] font-mono text-amber-400/90 bg-amber-400/10 border border-amber-400/20 px-1.5 py-0.5 rounded">
                AI Stream
              </span>
            </div>

            <div className="grid grid-cols-12 gap-2.5">
              <div className="col-span-4 rounded-lg bg-white/[0.02] border border-white/[0.06] p-2 space-y-1.5">
                <div className="h-1.5 w-3/4 rounded bg-amber-400/50" />
                <div className="h-1.5 w-full rounded bg-white/10" />
                <div className="h-1.5 w-5/6 rounded bg-white/10" />
                <div className="h-1.5 w-2/3 rounded bg-white/10" />
              </div>
              <div className="col-span-8 rounded-lg bg-white/[0.03] border border-white/[0.08] p-2.5 space-y-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-mono text-amber-400">✦</span>
                  <div className="h-2 w-2/3 rounded bg-white/25" />
                </div>
                <div className="space-y-1.5">
                  <div className="h-1.5 w-full rounded bg-white/10" />
                  <div className="h-1.5 w-11/12 rounded bg-white/10" />
                  <div className="h-1.5 w-4/5 rounded bg-amber-400/30" />
                </div>
              </div>
            </div>
          </div>
        ) : isLearning ? (
          /* 03: Interactive Learning Hub Course & Quiz Mockup */
          <div className="rounded-xl bg-[#0b0b0e]/95 border border-white/[0.1] p-3.5 shadow-2xl space-y-3">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
              <span className="text-[10px] font-mono text-zinc-400">
                module-04 / interactive-quiz
              </span>
              <span className="text-[10px] font-mono text-amber-400">84% Done</span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 rounded-lg bg-amber-400/[0.08] border border-amber-400/25">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-amber-400 text-zinc-950 text-[9px] font-bold flex items-center justify-center">
                    ▶
                  </span>
                  <span className="text-[10px] font-sans font-medium text-white">
                    Component State & Reactivity
                  </span>
                </div>
                <span className="text-[9px] font-mono text-amber-400">12:40</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-emerald-400/20 text-emerald-400 text-[9px] flex items-center justify-center">
                    ✓
                  </span>
                  <span className="text-[10px] font-sans text-zinc-400">
                    Timed Assessment Quiz
                  </span>
                </div>
                <span className="text-[9px] font-mono text-emerald-400">95/100</span>
              </div>
            </div>
          </div>
        ) : (
          /* 04: FinTech Portfolio & Asset Tracker Mockup */
          <div className="rounded-xl bg-[#0b0b0e]/95 border border-white/[0.1] p-3.5 shadow-2xl space-y-3">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
              <span className="text-[10px] font-mono text-zinc-400">
                net-worth.tracker
              </span>
              <span className="text-[10px] font-mono text-emerald-400">+12.4% YTD</span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[9px] font-mono text-zinc-500">Total Balance</div>
                <div className="text-sm font-mono font-bold text-white">$124,850.00</div>
              </div>
              <div className="flex items-center gap-1">
                <span className="px-2 py-0.5 rounded bg-amber-400/15 text-amber-400 text-[9px] font-mono">
                  IDX 45%
                </span>
                <span className="px-2 py-0.5 rounded bg-white/[0.06] text-zinc-300 text-[9px] font-mono">
                  ETF 35%
                </span>
              </div>
            </div>

            <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden flex">
              <div className="h-full bg-amber-400 w-[45%]" />
              <div className="h-full bg-emerald-400/70 w-[35%]" />
              <div className="h-full bg-zinc-500 w-[20%]" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjectCard({ proj, idx }: ProjectCardProps) {
  const { t } = useLanguage();
  const projectNumber = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
  const visibleTech = proj.tech.slice(0, 4);
  const extraTechCount = Math.max(0, proj.tech.length - 4);

  return (
    <SpotlightCard className="h-full">
      {/* ===================================================================== */}
      {/* TOP SHOWCASE STAGE: REAL SCREENSHOT OR BESPOKE MINIATURE UI MOCKUP    */}
      {/* ===================================================================== */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-950 border-b border-white/[0.08]">
        {proj.image ? (
          <>
            <Image
              src={proj.image}
              alt={proj.title}
              fill
              className="object-cover object-top grayscale-[15%] opacity-90 brightness-95 group-hover:grayscale-0 group-hover:opacity-100 group-hover:brightness-100 group-hover:scale-[1.03] transition-all duration-500 ease-out"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
            />
            <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between z-10">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-black/75 border border-white/[0.1] text-amber-400 backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                {proj.category}
              </span>
              <span className="text-[10px] font-mono text-zinc-300 px-2 py-0.5 rounded-full bg-black/75 border border-white/[0.1] backdrop-blur-md">
                #{projectNumber}
              </span>
            </div>
          </>
        ) : (
          <ProjectPreviewCanvas
            proj={proj}
            idx={idx}
            projectNumber={projectNumber}
          />
        )}
      </div>

      {/* ===================================================================== */}
      {/* BOTTOM CONTENT AREA: CLEAR HIERARCHY & ICON-BACKED TECH PILLS         */}
      {/* ===================================================================== */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
        <div className="space-y-2.5">
          <h3 className="text-xl font-sans font-bold tracking-tight text-white group-hover:text-amber-400 transition-colors duration-200 leading-snug">
            {proj.title}
          </h3>
          <p className="text-zinc-400 text-sm leading-relaxed font-normal">
            {proj.description}
          </p>
        </div>

        {/* Footer: Tech Stack Pills with Icons & Action Links */}
        <div className="space-y-5 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            {visibleTech.map((techItem, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08] text-zinc-200 group-hover:border-white/[0.14] transition-colors"
              >
                <TechIcon name={techItem} className="w-3.5 h-3.5 shrink-0" />
                <span>{techItem}</span>
              </span>
            ))}

            {extraTechCount > 0 && (
              <span className="inline-flex items-center justify-center text-[11px] font-mono font-semibold px-2.5 py-1 rounded-lg bg-amber-400/10 border border-amber-400/25 text-amber-400">
                +{extraTechCount}
              </span>
            )}
          </div>

          {/* Action Links Bar */}
          <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between text-xs sm:text-sm">
            <a
              href={proj.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-amber-400 hover:text-amber-300 transition-colors group/link cursor-pointer"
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
                <TechIcon name="github" className="w-3.5 h-3.5" />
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
