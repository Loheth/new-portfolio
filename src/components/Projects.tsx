"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import ProjectCard, { Project } from "./ProjectCard";

const projects: Project[] = [
  {
    name: "SalesNest AI Platform",
    description:
      "AI-driven sales training system with real-time voice roleplay simulations. Features adaptive conversation AI and performance analytics for sales teams.",
    tags: ["LLMs", "Voice AI", "Python", "React", "Real-time"],
    liveUrl: "https://salesnest.org/",
    githubUrl: undefined,
    icon: "🎙️",
    rarity: "epic",
  },
  {
    name: "Flash AI",
    description:
      "CJIS-compliant evidence intelligence platform used by law enforcement agencies including Whitehall PD. Built in partnership with Dell Technologies.",
    tags: ["CJIS", "Computer Vision", "FastAPI", "Dell", "Law Enforcement"],
    liveUrl: "https://dev.flash-ai.org/sign-in",
    githubUrl: undefined,
    icon: "⚡",
    rarity: "legendary",
  },
  {
    name: "Primalytics AI Zoo System",
    description:
      "Real-time animal tracking system using YOLOv8 + ByteTrack + ResNet embeddings. Tracks 50+ species with sub-second latency.",
    tags: ["YOLOv8", "ByteTrack", "ResNet", "Python", "Real-time CV"],
    liveUrl: "https://primalytics.ai/auth",
    githubUrl: undefined,
    icon: "🦁",
    rarity: "epic",
  },
  {
    name: "Cyber Learning Hub",
    description:
      "Cybersecurity education platform for students featuring interactive modules, quizzes, and gamified security challenges.",
    tags: ["Next.js", "TypeScript", "Education", "Cybersecurity", "Gamification"],
    liveUrl: "https://cyberlearninghub.aiowl.org/",
    githubUrl: undefined,
    icon: "🔐",
    rarity: "rare",
  },
  {
    name: "AI-Powered Video Analyzer",
    description:
      "Offline multimodal video intelligence tool combining object detection, speech transcription, and AI summarization in a single local pipeline.",
    tags: ["Whisper", "YOLO", "OpenCV", "Python", "Multimodal"],
    liveUrl: undefined,
    githubUrl:
      "https://github.com/Loheth/AI-Powered-Video-Analyzer",
    icon: "🎬",
    rarity: "rare",
  },
  {
    name: "Insight Stream",
    description:
      "AI-powered equity research tool using LangChain + OpenAI to aggregate and analyze financial news for intelligent investment insights.",
    tags: ["LangChain", "OpenAI", "Finance", "Python", "NLP"],
    liveUrl: undefined,
    githubUrl:
      "https://github.com/Loheth/AI-Reserach-tool/tree/main/2_news_research_tool_project",
    icon: "📈",
    rarity: "rare",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="relative py-24 px-4" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-8 flex items-center justify-center bg-mc-grass border-2 border-mc-grass-dark">
              <span className="text-sm">📦</span>
            </div>
            <span className="font-pixel text-[10px] text-mc-grass">
              CHAPTER 02
            </span>
          </div>
          <h2 className="section-title text-2xl sm:text-3xl mb-3">
            PROJECTS
          </h2>
          <p className="font-mono text-sm text-mc-text-secondary max-w-xl mx-auto">
            Crafted with precision — each system built to solve real problems at
            scale
          </p>
          <div className="mc-divider max-w-xs mx-auto mt-4" />
        </motion.div>

        {/* Rarity legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {(
            [
              ["COMMON", "text-mc-stone-light border-mc-stone/30"],
              ["RARE", "text-mc-diamond border-mc-diamond/30"],
              ["EPIC", "text-purple-400 border-purple-700/30"],
              ["LEGENDARY", "text-mc-gold border-mc-gold/30"],
            ] as [string, string][]
          ).map(([label, cls]) => (
            <span
              key={label}
              className={`font-pixel text-[8px] px-2 py-1 border ${cls} bg-mc-obsidian/50`}
            >
              ◆ {label}
            </span>
          ))}
        </motion.div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
