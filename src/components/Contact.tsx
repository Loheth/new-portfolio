"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

const contactLinks = [
  {
    label: "Email",
    value: "loheth@example.com",
    href: "mailto:loheth@example.com",
    icon: "✉️",
    color: "text-mc-emerald",
    borderColor: "border-mc-emerald/30",
    hoverBg: "hover:bg-mc-emerald/10",
    desc: "Best for professional inquiries",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/loheth",
    href: "https://www.linkedin.com/in/loheth/",
    icon: "💼",
    color: "text-mc-diamond",
    borderColor: "border-mc-diamond/30",
    hoverBg: "hover:bg-mc-diamond/10",
    desc: "Let's connect professionally",
  },
  {
    label: "GitHub",
    value: "github.com/Loheth",
    href: "https://github.com/Loheth",
    icon: "🐙",
    color: "text-purple-400",
    borderColor: "border-purple-700/30",
    hoverBg: "hover:bg-purple-900/10",
    desc: "Browse my open source work",
  },
  {
    label: "Portfolio",
    value: "lohethcraft.dev",
    href: "#hero",
    icon: "⛏️",
    color: "text-mc-gold",
    borderColor: "border-mc-gold/30",
    hoverBg: "hover:bg-mc-gold/10",
    desc: "You're already here!",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [copied, setCopied] = useState(false);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section id="contact" className="relative py-24 px-4" ref={ref}>
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-8 flex items-center justify-center bg-mc-diamond/20 border-2 border-mc-diamond/40">
              <span className="text-sm">📡</span>
            </div>
            <span className="font-pixel text-[10px] text-mc-grass">
              CHAPTER 05
            </span>
          </div>
          <h2 className="section-title text-2xl sm:text-3xl mb-3">
            SEND MESSAGE
          </h2>
          <p className="font-mono text-sm text-mc-text-secondary max-w-xl mx-auto">
            Open to new quests, collaborations, and interesting problems to solve
          </p>
          <div className="mc-divider max-w-xs mx-auto mt-4" />
        </motion.div>

        {/* Contact terminal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mc-panel border-2 border-mc-ui-border mb-8 overflow-hidden"
        >
          {/* Terminal header */}
          <div className="flex items-center gap-2 px-4 py-2 bg-mc-obsidian border-b border-mc-ui-border">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 bg-mc-redstone rounded-full" />
              <div className="w-3 h-3 bg-mc-gold rounded-full" />
              <div className="w-3 h-3 bg-mc-emerald rounded-full" />
            </div>
            <span className="font-mono text-xs text-mc-text-secondary ml-2">
              loheth@lohethcraft:~$ contact --status
            </span>
          </div>

          {/* Terminal body */}
          <div className="p-6 font-mono text-sm space-y-2">
            <div className="text-mc-grass">$ whoami</div>
            <div className="text-mc-text-secondary pl-2">
              Loheth — Full Stack AI Engineer, open to opportunities
            </div>
            <div className="text-mc-grass mt-2">$ availability</div>
            <div className="text-mc-emerald pl-2">
              ● ONLINE — Available for full-time roles and contract work
            </div>
            <div className="text-mc-grass mt-2">$ respond_time</div>
            <div className="text-mc-text-secondary pl-2">
              Typically within 24 hours
            </div>
          </div>
        </motion.div>

        {/* Contact cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {contactLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
              className={`group block-card p-5 border-2 ${link.borderColor} ${link.hoverBg} transition-all duration-300 no-underline`}
              style={{ textDecoration: "none" }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center bg-mc-obsidian border border-mc-ui-border text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">
                  {link.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`font-pixel text-[9px] ${link.color} mb-1`}>
                    {link.label}
                  </div>
                  <div className="font-mono text-xs text-mc-text-primary truncate mb-1">
                    {link.value}
                  </div>
                  <div className="font-mono text-[10px] text-mc-text-secondary">
                    {link.desc}
                  </div>
                </div>
                <div
                  className={`font-mono text-xs ${link.color} opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0`}
                >
                  →
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Copy email notice */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-8 text-center"
        >
          <button
            onClick={() => handleCopy("loheth@example.com")}
            className="mc-button mc-button-ghost inline-flex items-center gap-2"
          >
            {copied ? (
              <>
                <span>✓</span> Copied to clipboard!
              </>
            ) : (
              <>
                <span>📋</span> Copy Email Address
              </>
            )}
          </button>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="mt-24 text-center border-t border-mc-ui-border pt-8"
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-4 h-4">
            <div className="w-full h-[45%] bg-mc-grass" />
            <div className="w-full h-[55%] bg-mc-dirt" />
          </div>
          <span className="font-pixel text-[8px] text-mc-text-secondary">
            LohethCraft Portfolio v1.0.0
          </span>
        </div>
        <p className="font-mono text-xs text-mc-text-secondary/60">
          Built with Next.js · TypeScript · Tailwind · Framer Motion
        </p>
        <p className="font-mono text-xs text-mc-text-secondary/40 mt-1">
          © 2025 Loheth. All rights reserved.
        </p>
      </motion.footer>
    </section>
  );
}
