"use client";

import React, { useState } from "react";
import { TechIcon } from "@/components/TechIcon";

type TechCategory = "frontend" | "backend" | "database" | "design";

interface TechTool {
  name: string;
  role: string;
  category: TechCategory;
  categoryLabel: string;
  isCore?: boolean;
}

const TECH_TOOLS: TechTool[] = [
  // Front-End
  { name: "React.js", role: "Component Architecture", category: "frontend", categoryLabel: "Front-End", isCore: true },
  { name: "Next.js", role: "App Router & SSR", category: "frontend", categoryLabel: "Front-End", isCore: true },
  { name: "Tailwind CSS", role: "Utility Styling", category: "frontend", categoryLabel: "Front-End", isCore: true },
  { name: "JavaScript", role: "Modern ES6+ Logic", category: "frontend", categoryLabel: "Front-End", isCore: true },
  { name: "HTML5", role: "Semantic Markup", category: "frontend", categoryLabel: "Front-End" },
  { name: "CSS3", role: "Layout & Animations", category: "frontend", categoryLabel: "Front-End" },

  // Back-End
  { name: "PHP", role: "Server-side Language", category: "backend", categoryLabel: "Back-End" },
  { name: "Laravel", role: "MVC Framework", category: "backend", categoryLabel: "Back-End", isCore: true },
  { name: "Node.js", role: "Runtime Environment", category: "backend", categoryLabel: "Back-End" },
  { name: "REST APIs", role: "Data Architecture", category: "backend", categoryLabel: "Back-End", isCore: true },

  // Database & Cloud
  { name: "MySQL", role: "Relational Database", category: "database", categoryLabel: "Database" },
  { name: "Supabase", role: "Database & Auth", category: "database", categoryLabel: "Database", isCore: true },

  // Design & Tooling
  { name: "Figma", role: "Prototyping & Flow", category: "design", categoryLabel: "Design & Tools", isCore: true },
  { name: "Stitch", role: "UI Design & Prototyping", category: "design", categoryLabel: "Design & Tools", isCore: true },
  { name: "Antigravity", role: "Agentic AI IDE", category: "design", categoryLabel: "Design & Tools", isCore: true },
  { name: "GitHub", role: "Collaborative Code", category: "design", categoryLabel: "Design & Tools" },
  { name: "Vercel", role: "Cloud Deployment", category: "design", categoryLabel: "Design & Tools", isCore: true },
  { name: "VS Code", role: "Development Workflow", category: "design", categoryLabel: "Design & Tools" },
];

const CATEGORIES: { id: "all" | TechCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Front-End" },
  { id: "backend", label: "Back-End" },
  { id: "database", label: "Database" },
  { id: "design", label: "Design & Tools" },
];

interface InteractiveToolsProps {
  tools?: string[];
}

export default function InteractiveTools({}: InteractiveToolsProps) {
  const [activeCategory, setActiveCategory] = useState<"all" | TechCategory>("all");
  const [selectedTool, setSelectedTool] = useState<TechTool | null>(null);

  const visibleTools =
    activeCategory === "all"
      ? TECH_TOOLS
      : TECH_TOOLS.filter((tool) => tool.category === activeCategory);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Compact Category Filter Strip */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveCategory(cat.id);
                setSelectedTool(null);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors duration-200 cursor-pointer ${
                isActive
                  ? "bg-amber-400 text-zinc-950 font-bold"
                  : "bg-white/[0.03] text-zinc-400 border border-white/[0.08] hover:border-amber-400/40 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Compact Dark-Editorial Icon Matrix */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-3.5 max-w-4xl mx-auto">
        {visibleTools.map((tool) => {
          const isSelected = selectedTool?.name === tool.name;

          return (
            <button
              key={tool.name}
              type="button"
              onMouseEnter={() => setSelectedTool(tool)}
              onMouseLeave={() => setSelectedTool(null)}
              onClick={() =>
                setSelectedTool((prev) => (prev?.name === tool.name ? null : tool))
              }
              aria-label={`${tool.name} — ${tool.role}`}
              className={`group relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center border transition-all duration-200 cursor-pointer ${
                isSelected
                  ? "bg-amber-400/[0.08] border-amber-400/50 -translate-y-1 shadow-[0_10px_24px_-8px_rgba(245,158,11,0.28)]"
                  : "bg-[#101014] border-white/[0.08] hover:border-amber-400/40 hover:bg-[#15151a] hover:-translate-y-1"
              }`}
            >
              {/* Subtle Core Indicator Dot */}
              {tool.isCore && (
                <span
                  aria-hidden="true"
                  className={`absolute top-2 right-2 w-1.5 h-1.5 rounded-full transition-colors ${
                    isSelected ? "bg-amber-400" : "bg-amber-400/40 group-hover:bg-amber-400"
                  }`}
                />
              )}

              <TechIcon
                name={tool.name}
                className="w-6 h-6 sm:w-7 sm:h-7 transition-transform duration-200 group-hover:scale-110"
              />
            </button>
          );
        })}
      </div>

      {/* Live Minimal Readout Strip (Shows Active Tech Name & Role) */}
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.02] border border-white/[0.07] text-xs font-mono min-h-[36px]">
          <span
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              selectedTool ? "bg-amber-400" : "bg-zinc-600"
            }`}
          />
          {selectedTool ? (
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
              <span className="text-white font-semibold">{selectedTool.name}</span>
              <span className="text-zinc-600">—</span>
              <span className="text-zinc-300">{selectedTool.role}</span>
              <span className="text-zinc-600 hidden sm:inline">•</span>
              <span className="text-amber-400/90 hidden sm:inline">
                {selectedTool.categoryLabel}
              </span>
            </div>
          ) : (
            <span className="text-zinc-500">
              Hover or tap an icon to inspect stack details ({visibleTools.length} tools)
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
