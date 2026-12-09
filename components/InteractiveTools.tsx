"use client";

import React, { useState } from "react";
import { TechIcon } from "@/components/TechIcon";

interface TechGroup {
  category: "frontend" | "backend" | "database" | "design" | "tools";
  categoryLabelId: string;
  categoryLabelEn: string;
  domainNumber: string;
  description: string;
  items: {
    name: string;
    role: string;
    isCore?: boolean;
  }[];
}

const TECH_INDEX_GROUPS: TechGroup[] = [
  {
    category: "frontend",
    categoryLabelId: "Front-End Architecture",
    categoryLabelEn: "Front-End Architecture",
    domainNumber: "01",
    description:
      "Component modularity, server-rendered apps, and responsive UI craft.",
    items: [
      { name: "React.js", role: "Component Architecture", isCore: true },
      { name: "Next.js", role: "App Router & SSR", isCore: true },
      { name: "TypeScript", role: "Static Type Safety", isCore: true },
      { name: "Tailwind CSS", role: "Utility Styling", isCore: true },
      { name: "Vue.js", role: "Reactive Interfaces" },
      { name: "JavaScript", role: "Modern ES6+ Logic", isCore: true },
      { name: "HTML5", role: "Semantic Markup" },
      { name: "CSS3", role: "Layout & Animations" },
    ],
  },
  {
    category: "backend",
    categoryLabelId: "Back-End & Systems",
    categoryLabelEn: "Back-End & Systems",
    domainNumber: "02",
    description:
      "Scalable server environments, REST contracts, and MVC logic.",
    items: [
      { name: "PHP", role: "Server-side Language" },
      { name: "Laravel", role: "MVC Framework", isCore: true },
      { name: "Node.js", role: "Runtime Environment" },
      { name: "REST APIs", role: "Data Architecture", isCore: true },
    ],
  },
  {
    category: "database",
    categoryLabelId: "Database & Cloud",
    categoryLabelEn: "Database & Cloud",
    domainNumber: "03",
    description:
      "Structured relations, row-level security, and persistent stores.",
    items: [
      { name: "MySQL", role: "Relational Database" },
      { name: "Supabase", role: "PostgreSQL & Auth", isCore: true },
      { name: "PostgreSQL", role: "Structured Data", isCore: true },
    ],
  },
  {
    category: "design",
    categoryLabelId: "Design & Tooling",
    categoryLabelEn: "Design & Tooling",
    domainNumber: "04",
    description:
      "User flow prototypes, design tokens, version control, and deployment.",
    items: [
      { name: "Figma", role: "Prototyping & Flow", isCore: true },
      { name: "Design Tokens", role: "Design Guides" },
      { name: "Git", role: "Version Control" },
      { name: "GitHub", role: "Collaborative Code" },
      { name: "Vercel", role: "Cloud Deployment", isCore: true },
      { name: "VS Code", role: "Development Workflow" },
      { name: "Modern Motion Easing", role: "Motion Curves" },
    ],
  },
];

interface InteractiveToolsProps {
  tools?: string[];
}

export default function InteractiveTools({}: InteractiveToolsProps) {
  const [activeTab, setActiveTab] = useState<string>("all");

  const filteredGroups =
    activeTab === "all"
      ? TECH_INDEX_GROUPS
      : TECH_INDEX_GROUPS.filter((group) => group.category === activeTab);

  return (
    <div className="space-y-10 max-w-6xl mx-auto">
      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2 rounded-full text-xs font-mono tracking-wide transition-colors duration-200 cursor-pointer ${
              activeTab === "all"
                ? "bg-amber-400 text-zinc-950 font-bold"
                : "bg-white/[0.03] text-zinc-400 border border-white/[0.08] hover:border-amber-400/40 hover:text-white"
            }`}
          >
            All Domains
          </button>

          {TECH_INDEX_GROUPS.map((group) => {
            const isActive = activeTab === group.category;
            return (
              <button
                key={group.category}
                type="button"
                onClick={() => setActiveTab(group.category)}
                className={`px-4 py-2 rounded-full text-xs font-mono tracking-wide transition-colors duration-200 cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? "bg-amber-400 text-zinc-950 font-bold"
                    : "bg-white/[0.03] text-zinc-400 border border-white/[0.08] hover:border-amber-400/40 hover:text-white"
                }`}
              >
                <span>{group.categoryLabelEn}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? "bg-zinc-950/15 text-zinc-950"
                      : "bg-white/[0.06] text-zinc-400"
                  }`}
                >
                  {group.items.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial Domain Bands (No Nested Boxes, Clean Breathing Room) */}
      <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
        {filteredGroups.map((group) => {
          const gridColsClass =
            group.items.length === 3
              ? "grid-cols-1 sm:grid-cols-3"
              : group.items.length === 4
              ? "grid-cols-1 sm:grid-cols-2"
              : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3";

          return (
            <div
              key={group.category}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              {/* Left Column: Domain Title & Context */}
              <div className="lg:col-span-4 space-y-2.5">
                <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.2em] text-amber-400">
                  <span>{group.domainNumber}</span>
                  <span className="w-4 h-px bg-amber-400/50" />
                  <span className="text-zinc-500">
                    {group.items.length} Technologies
                  </span>
                </div>

                <h4 className="font-sans font-bold text-xl sm:text-2xl text-white tracking-tight">
                  {group.categoryLabelEn}
                </h4>

                <p className="text-sm text-zinc-400 font-sans leading-relaxed max-w-sm">
                  {group.description}
                </p>
              </div>

              {/* Right Column: Spacious, Uncluttered Tech Items */}
              <div className={`lg:col-span-8 grid gap-3 ${gridColsClass}`}>
                {group.items.map((item, i) => (
                  <div
                    key={i}
                    className="group flex items-center gap-3.5 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.045] hover:border-amber-400/30 transition-all duration-200"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#121216] border border-white/[0.08] flex items-center justify-center shrink-0 group-hover:border-amber-400/40 transition-colors">
                      <TechIcon
                        name={item.name}
                        className="w-4 h-4 text-zinc-300 group-hover:text-amber-400 transition-colors"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-sans font-semibold text-zinc-100 group-hover:text-white transition-colors">
                          {item.name}
                        </p>
                        {item.isCore && (
                          <span
                            title="Core Stack"
                            className="w-1.5 h-1.5 rounded-full bg-amber-400/80 shrink-0"
                          />
                        )}
                      </div>
                      <p className="text-xs font-mono text-zinc-400 mt-0.5">
                        {item.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
