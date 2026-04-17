"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

interface SkillItem {
  name: string;
  level: number;
  icon: string;
  tooltip: string;
}

interface SkillCategory {
  label: string;
  gameLabel: string;
  color: string;
  borderColor: string;
  bgColor: string;
  icon: string;
  items: SkillItem[];
}

const skillCategories: SkillCategory[] = [
  {
    label: "Languages",
    gameLabel: "Tools",
    color: "text-mc-emerald",
    borderColor: "border-mc-emerald/30",
    bgColor: "bg-mc-emerald/5",
    icon: "⛏",
    items: [
      { name: "Python", level: 5, icon: "🐍", tooltip: "Primary weapon" },
      { name: "TypeScript", level: 4, icon: "📘", tooltip: "Sharp and precise" },
      { name: "JavaScript", level: 4, icon: "⚡", tooltip: "Universal tool" },
      { name: "SQL", level: 4, icon: "🗄️", tooltip: "Data pickaxe" },
      { name: "Scala", level: 3, icon: "⚙️", tooltip: "Big data forge" },
      { name: "Bash", level: 3, icon: "💻", tooltip: "System blade" },
    ],
  },
  {
    label: "Frameworks",
    gameLabel: "Weapons",
    color: "text-mc-diamond",
    borderColor: "border-mc-diamond/30",
    bgColor: "bg-mc-diamond/5",
    icon: "⚔️",
    items: [
      { name: "FastAPI", level: 5, icon: "🚀", tooltip: "Diamond sword" },
      { name: "React / Next.js", level: 4, icon: "⚛️", tooltip: "Shield & bow" },
      { name: "LangChain", level: 4, icon: "🔗", tooltip: "Chain sword" },
      { name: "PyTorch", level: 4, icon: "🔥", tooltip: "Fire staff" },
      { name: "Apache Spark", level: 3, icon: "✨", tooltip: "Thunder axe" },
      { name: "Kafka", level: 3, icon: "📨", tooltip: "Messenger arrow" },
    ],
  },
  {
    label: "AI / ML",
    gameLabel: "Magic Items",
    color: "text-mc-gold",
    borderColor: "border-mc-gold/30",
    bgColor: "bg-mc-gold/5",
    icon: "🔮",
    items: [
      { name: "LLMs / RAG", level: 5, icon: "🧠", tooltip: "Tome of wisdom" },
      { name: "Computer Vision", level: 5, icon: "👁️", tooltip: "All-seeing lens" },
      { name: "YOLOv8", level: 4, icon: "🎯", tooltip: "Target rune" },
      { name: "Whisper / TTS", level: 4, icon: "🎤", tooltip: "Voice crystal" },
      { name: "Multi-Agent AI", level: 4, icon: "🤖", tooltip: "Army of golems" },
      { name: "ByteTrack", level: 3, icon: "📍", tooltip: "Tracking beacon" },
    ],
  },
  {
    label: "Cloud & DevOps",
    gameLabel: "Enchanted Gear",
    color: "text-purple-400",
    borderColor: "border-purple-700/30",
    bgColor: "bg-purple-900/5",
    icon: "🛡️",
    items: [
      { name: "AWS", level: 4, icon: "☁️", tooltip: "Sky armor" },
      { name: "GCP", level: 3, icon: "🌤️", tooltip: "Cloud cloak" },
      { name: "Docker", level: 4, icon: "🐳", tooltip: "Container chest" },
      { name: "PostgreSQL", level: 4, icon: "🐘", tooltip: "Elephant vault" },
      { name: "Redis", level: 3, icon: "⚡", tooltip: "Speed potion" },
      { name: "CI/CD", level: 3, icon: "♻️", tooltip: "Automation charm" },
    ],
  },
];

const levelToLabel = (level: number) => {
  const labels = ["", "Novice", "Apprentice", "Journeyman", "Expert", "Master"];
  return labels[level] || "";
};

function InventorySlot({
  item,
  color,
}: {
  item: SkillItem;
  color: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className={`inv-slot w-full aspect-square flex flex-col items-center justify-center gap-1 cursor-default ${
          hovered ? "inv-slot-selected" : ""
        }`}
      >
        <span className="text-xl leading-none">{item.icon}</span>
        <span className={`font-pixel text-[6px] leading-none text-center ${color}`}>
          {"■".repeat(item.level)}
          {"□".repeat(5 - item.level)}
        </span>
      </div>

      {/* Tooltip */}
      {hovered && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-20 pointer-events-none">
          <div className="mc-tooltip text-center min-w-max">
            <div className={`text-[9px] ${color} mb-0.5`}>{item.name}</div>
            <div className="text-[7px] text-mc-text-secondary">
              {levelToLabel(item.level)}
            </div>
            <div className="text-[7px] text-mc-text-secondary italic">
              {item.tooltip}
            </div>
          </div>
        </div>
      )}

      {/* Item name below */}
      <div className="mt-1 text-center">
        <span className="font-mono text-[9px] text-mc-text-secondary leading-none">
          {item.name}
        </span>
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="relative py-24 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-8 flex items-center justify-center bg-mc-gold/20 border-2 border-mc-gold/40">
              <span className="text-sm">🎒</span>
            </div>
            <span className="font-pixel text-[10px] text-mc-grass">
              CHAPTER 04
            </span>
          </div>
          <h2 className="section-title text-2xl sm:text-3xl mb-3">
            INVENTORY
          </h2>
          <p className="font-mono text-sm text-mc-text-secondary max-w-xl mx-auto">
            Hover over items to inspect — every skill earned in production battles
          </p>
          <div className="mc-divider max-w-xs mx-auto mt-4" />
        </motion.div>

        {/* Inventory grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
              className={`mc-panel border-2 ${cat.borderColor} ${cat.bgColor} p-5`}
            >
              {/* Category header */}
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-mc-ui-border">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{cat.icon}</span>
                  <div>
                    <div className={`font-pixel text-[9px] ${cat.color}`}>
                      {cat.gameLabel}
                    </div>
                    <div className="font-mono text-[10px] text-mc-text-secondary">
                      {cat.label}
                    </div>
                  </div>
                </div>
                <span className="font-mono text-[10px] text-mc-text-secondary">
                  {cat.items.length} items
                </span>
              </div>

              {/* Slot grid */}
              <div className="grid grid-cols-6 gap-2">
                {cat.items.map((item) => (
                  <InventorySlot key={item.name} item={item} color={cat.color} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-6 font-mono text-xs text-mc-text-secondary"
        >
          <span>■ = Proficiency level</span>
          <span>Hover slot to inspect</span>
          <span>■■■■■ = Master</span>
        </motion.div>
      </div>
    </section>
  );
}
