"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const traits = [
  {
    icon: "🧠",
    label: "AI & ML Engineering",
    desc: "LLMs, computer vision, NLP, multi-agent systems, production ML pipelines",
  },
  {
    icon: "⚙️",
    label: "Backend Systems",
    desc: "Scalable APIs, microservices, real-time data processing, cloud infrastructure",
  },
  {
    icon: "🔗",
    label: "Full Stack Development",
    desc: "End-to-end product delivery from data layer to polished UI",
  },
  {
    icon: "🚀",
    label: "Production Deployments",
    desc: "CJIS-compliant systems, law enforcement platforms, enterprise integrations",
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-24 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-8 flex items-center justify-center bg-mc-dirt border-2 border-mc-dirt-dark">
              <span className="text-sm">📖</span>
            </div>
            <span className="font-pixel text-[10px] text-mc-grass">
              CHAPTER 01
            </span>
          </div>
          <h2 className="section-title text-2xl sm:text-3xl mb-3">
            ABOUT ME
          </h2>
          <div className="mc-divider max-w-xs mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mc-panel p-6 pixel-border"
          >
            <div className="flex items-center gap-2 mb-5 pb-3 border-b border-mc-ui-border">
              <div className="w-3 h-3 bg-mc-emerald" />
              <span className="font-pixel text-[9px] text-mc-text-secondary">
                player.bio
              </span>
            </div>

            <div className="space-y-4 font-mono text-sm text-mc-text-secondary leading-relaxed">
              <p>
                I&apos;m{" "}
                <span className="text-mc-emerald font-semibold">Loheth</span> — a
                Full Stack AI Engineer who architects systems that sit at the
                intersection of{" "}
                <span className="text-mc-diamond">machine learning</span>,{" "}
                <span className="text-mc-gold">backend engineering</span>, and{" "}
                <span className="text-mc-grass-light">
                  production infrastructure
                </span>
                .
              </p>
              <p>
                I&apos;ve shipped CJIS-compliant evidence intelligence platforms
                used by law enforcement, real-time AI animal tracking systems,
                and voice-driven sales training simulators — all in production.
              </p>
              <p>
                Whether it&apos;s a fine-tuned LLM pipeline, a multi-agent
                orchestration system, or a high-throughput REST API, I build
                things that work at scale.
              </p>
              <p>
                Currently building at{" "}
                <span className="text-mc-emerald">AI Owl</span> as a Full Stack
                AI Engineer. Previously at{" "}
                <span className="text-mc-gold">Amadeus Software Labs</span> (Data
                & AI).
              </p>
            </div>

            {/* HP/XP bars */}
            <div className="mt-6 space-y-3">
              {[
                { label: "AI/ML", value: 92, color: "bg-mc-diamond" },
                { label: "Backend", value: 88, color: "bg-mc-emerald" },
                { label: "Full Stack", value: 85, color: "bg-mc-gold" },
              ].map((bar) => (
                <div key={bar.label} className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-mc-text-secondary w-16">
                    {bar.label}
                  </span>
                  <div className="flex-1 xp-bar h-3">
                    <motion.div
                      className={`xp-fill ${bar.color}`}
                      initial={{ width: "0%" }}
                      animate={isInView ? { width: `${bar.value}%` } : {}}
                      transition={{ duration: 1.2, delay: 0.5 }}
                    />
                  </div>
                  <span className="font-mono text-[10px] text-mc-text-secondary w-8">
                    {bar.value}%
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Trait cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {traits.map((trait, i) => (
              <motion.div
                key={trait.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="block-card p-4 hover:border-mc-grass/40 transition-all cursor-default group"
              >
                <div className="text-2xl mb-3">{trait.icon}</div>
                <h3 className="font-pixel text-[9px] text-mc-grass mb-2 leading-relaxed">
                  {trait.label}
                </h3>
                <p className="font-mono text-xs text-mc-text-secondary leading-relaxed">
                  {trait.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
