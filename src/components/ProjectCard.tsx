"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface Project {
  name: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  icon: string;
  rarity: "common" | "rare" | "epic" | "legendary";
}

const rarityConfig = {
  common: {
    border: "border-mc-stone",
    glow: "hover:shadow-[0_0_20px_rgba(127,127,127,0.2)]",
    badge: "bg-mc-stone/20 text-mc-stone-light border-mc-stone/30",
    label: "COMMON",
    accent: "text-mc-stone-light",
  },
  rare: {
    border: "border-mc-diamond/30",
    glow: "hover:shadow-diamond",
    badge: "bg-mc-diamond/10 text-mc-diamond border-mc-diamond/30",
    label: "RARE",
    accent: "text-mc-diamond",
  },
  epic: {
    border: "border-purple-700/40",
    glow: "hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]",
    badge: "bg-purple-900/20 text-purple-400 border-purple-700/30",
    label: "EPIC",
    accent: "text-purple-400",
  },
  legendary: {
    border: "border-mc-gold/30",
    glow: "hover:shadow-gold",
    badge: "bg-mc-gold/10 text-mc-gold border-mc-gold/30",
    label: "LEGENDARY",
    accent: "text-mc-gold",
  },
};

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const rarity = rarityConfig[project.rarity];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={`relative flex flex-col bg-mc-ui-panel border-2 ${rarity.border} ${rarity.glow} transition-all duration-300 overflow-hidden group`}
      style={{
        transform: hovered ? "translateY(-6px) scale(1.01)" : "translateY(0)",
        boxShadow: hovered
          ? "6px 8px 0px rgba(0,0,0,0.7)"
          : "4px 4px 0px rgba(0,0,0,0.5)",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
    >
      {/* Block shine overlay */}
      <div className="absolute inset-0 bg-block-shine pointer-events-none opacity-60" />

      {/* Rarity banner */}
      <div className="absolute top-0 right-0 z-10">
        <span
          className={`block font-pixel text-[7px] px-2 py-1 border-l border-b ${rarity.badge}`}
        >
          {rarity.label}
        </span>
      </div>

      {/* Card header */}
      <div className="p-5 pb-3 border-b border-mc-ui-border">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 flex items-center justify-center bg-mc-obsidian border border-mc-ui-border text-2xl flex-shrink-0">
            {project.icon}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-pixel text-[10px] text-mc-text-primary leading-relaxed mb-1 pr-10">
              {project.name}
            </h3>
            <p className="font-mono text-xs text-mc-text-secondary leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="px-5 py-3 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span key={tag} className="tech-tag">
            {tag}
          </span>
        ))}
      </div>

      {/* CTA buttons */}
      <div className="mt-auto p-5 pt-3 flex gap-2">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-mc-grass/90 border border-mc-grass-dark hover:bg-mc-grass transition-colors font-mono text-xs text-white font-semibold"
          >
            <span className="text-[10px]">▶</span> Live Demo
          </a>
        ) : (
          <div className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-mc-stone-dark/40 border border-mc-stone-dark font-mono text-xs text-mc-text-secondary cursor-not-allowed">
            <span className="text-[10px]">🔒</span> Private
          </div>
        )}
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-mc-ui-dark border border-mc-ui-border hover:border-mc-diamond/40 hover:bg-mc-diamond/5 transition-colors font-mono text-xs text-mc-text-secondary hover:text-mc-diamond"
          >
            <svg
              className="w-3 h-3"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
            GitHub
          </a>
        ) : (
          <div className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-mc-ui-dark border border-mc-ui-border font-mono text-xs text-mc-text-secondary/50 cursor-not-allowed">
            <span>⌀</span> No Repo
          </div>
        )}
      </div>
    </motion.div>
  );
}

export type { Project };
