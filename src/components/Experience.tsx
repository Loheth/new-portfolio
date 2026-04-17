"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const quests = [
  {
    company: "AI Owl",
    role: "Full Stack AI Engineer",
    period: "2023 — Present",
    status: "ACTIVE",
    statusColor: "text-mc-emerald",
    statusBg: "bg-mc-emerald/10 border-mc-emerald/30",
    icon: "🦉",
    xp: "4200 XP",
    achievements: [
      "Architected Flash AI — CJIS-compliant evidence intelligence platform (law enforcement)",
      "Built Primalytics: real-time YOLOv8 + ByteTrack animal tracking system at zoo scale",
      "Developed Cyber Learning Hub: gamified cybersecurity education for students",
      "Deployed SalesNest AI: real-time voice roleplay simulation for sales training",
      "Led full-stack development across React, FastAPI, Python, AWS, GCP",
    ],
    tech: ["Python", "FastAPI", "React", "Next.js", "YOLOv8", "AWS", "GCP", "LLMs"],
    borderColor: "border-mc-emerald/30",
    accentColor: "text-mc-emerald",
  },
  {
    company: "Amadeus Software Labs",
    role: "Software Engineer — Data & AI",
    period: "2022 — 2023",
    status: "COMPLETED",
    statusColor: "text-mc-gold",
    statusBg: "bg-mc-gold/10 border-mc-gold/30",
    icon: "✈️",
    xp: "2800 XP",
    achievements: [
      "Developed data pipelines and AI features for global travel tech systems",
      "Built and deployed ML models for demand forecasting and pricing optimization",
      "Contributed to backend microservices handling millions of daily transactions",
      "Worked with cross-functional teams across Europe and India",
    ],
    tech: ["Python", "Scala", "Spark", "Kafka", "SQL", "ML", "Microservices"],
    borderColor: "border-mc-gold/30",
    accentColor: "text-mc-gold",
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="relative py-24 px-4" ref={ref}>
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-8 flex items-center justify-center bg-mc-gold/20 border-2 border-mc-gold/40">
              <span className="text-sm">⚔️</span>
            </div>
            <span className="font-pixel text-[10px] text-mc-grass">
              CHAPTER 03
            </span>
          </div>
          <h2 className="section-title text-2xl sm:text-3xl mb-3">
            QUESTS COMPLETED
          </h2>
          <p className="font-mono text-sm text-mc-text-secondary max-w-xl mx-auto">
            Professional experience — battles fought, systems shipped
          </p>
          <div className="mc-divider max-w-xs mx-auto mt-4" />
        </motion.div>

        {/* Quest cards */}
        <div className="space-y-8">
          {quests.map((quest, i) => (
            <motion.div
              key={quest.company}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`relative mc-panel border-2 ${quest.borderColor} p-6 overflow-hidden`}
            >
              {/* Background shimmer */}
              <div
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%)",
                }}
              />

              {/* Quest header */}
              <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-5">
                <div className="w-14 h-14 flex items-center justify-center bg-mc-obsidian border-2 border-mc-ui-border text-3xl flex-shrink-0">
                  {quest.icon}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className={`font-pixel text-[11px] ${quest.accentColor}`}>
                      {quest.company}
                    </h3>
                    <span
                      className={`font-pixel text-[7px] px-2 py-0.5 border ${quest.statusBg} ${quest.statusColor}`}
                    >
                      ● {quest.status}
                    </span>
                  </div>
                  <p className="font-mono text-sm text-mc-text-primary mb-1">
                    {quest.role}
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-mc-text-secondary">
                      🕐 {quest.period}
                    </span>
                    <span className="font-pixel text-[8px] text-mc-gold">
                      +{quest.xp}
                    </span>
                  </div>
                </div>
              </div>

              {/* Achievement list */}
              <div className="mb-4 space-y-2">
                {quest.achievements.map((ach, j) => (
                  <motion.div
                    key={j}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.15 + j * 0.05 }}
                    className="flex items-start gap-2"
                  >
                    <span className={`mt-1 text-[10px] ${quest.accentColor} flex-shrink-0`}>
                      ▸
                    </span>
                    <span className="font-mono text-xs text-mc-text-secondary leading-relaxed">
                      {ach}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-mc-ui-border">
                {quest.tech.map((t) => (
                  <span key={t} className="tech-tag">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
