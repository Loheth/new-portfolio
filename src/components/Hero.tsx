"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const TYPING_TEXT = "Building AI Systems Block by Block";

export default function Hero() {
  const [displayed, setDisplayed] = useState("");
  const [cursorOn, setCursorOn] = useState(true);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= TYPING_TEXT.length) {
        setDisplayed(TYPING_TEXT.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 60);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const blink = setInterval(() => setCursorOn((v) => !v), 530);
    return () => clearInterval(blink);
  }, []);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-20 pb-16"
    >
      {/* Floating grass block decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${10 + i * 16}%`,
              top: `${15 + (i % 3) * 25}%`,
              width: 20 + (i % 3) * 12,
              height: 20 + (i % 3) * 12,
              opacity: 0.06 + i * 0.02,
            }}
            animate={{
              y: [0, -12, 0],
              rotate: [0, (i % 2 === 0 ? 1 : -1) * 5, 0],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.7,
            }}
          >
            <div className="w-full h-full">
              <div className="w-full h-[40%] bg-mc-grass" />
              <div className="w-full h-[60%] bg-mc-dirt" />
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        {/* Tag line */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-flex items-center gap-2 font-mono text-xs text-mc-grass border border-mc-grass/30 bg-mc-grass/10 px-3 py-1.5">
            <span className="w-2 h-2 bg-mc-emerald animate-pulse-slow" />
            v1.0.0 — Available for Hire
          </span>
        </motion.div>

        {/* Main title */}
        <motion.div variants={itemVariants} className="mb-4">
          <h1 className="font-pixel text-mc-emerald leading-relaxed">
            <span className="block text-xl sm:text-2xl lg:text-3xl mb-2 text-glow-green">
              LohethCraft
            </span>
            <span className="block text-sm sm:text-base lg:text-lg text-mc-text-primary/80">
              {displayed}
              <span
                className={`inline-block w-[2px] h-[1em] bg-mc-emerald ml-0.5 align-middle transition-opacity ${
                  cursorOn ? "opacity-100" : "opacity-0"
                }`}
              />
            </span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="font-mono text-sm sm:text-base text-mc-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          <span className="text-mc-diamond">Full Stack AI Engineer</span>
          {" · "}
          <span className="text-mc-gold">Systems Builder</span>
          {" · "}
          <span className="text-mc-grass-light">ML + Backend Engineer</span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a href="#about" className="mc-button px-6 py-3">
            <span className="mr-2">⛏</span> Enter Portfolio
          </a>
          <a href="#projects" className="mc-button mc-button-secondary px-6 py-3">
            <span className="mr-2">📦</span> View Projects
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mc-button mc-button-ghost px-6 py-3"
          >
            <span className="mr-2">📄</span> Download Resume
          </a>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          variants={itemVariants}
          className="mt-16 grid grid-cols-3 gap-4 max-w-lg mx-auto"
        >
          {[
            { label: "Projects", value: "6+", color: "text-mc-emerald" },
            { label: "Years Exp", value: "3+", color: "text-mc-diamond" },
            { label: "Systems Built", value: "∞", color: "text-mc-gold" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="mc-panel p-4 text-center pixel-border"
            >
              <div className={`font-pixel text-lg ${stat.color}`}>
                {stat.value}
              </div>
              <div className="font-mono text-[10px] text-mc-text-secondary mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="font-mono text-[10px] text-mc-text-secondary">
          scroll down
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-mc-grass/60 to-transparent" />
      </motion.div>
    </section>
  );
}
