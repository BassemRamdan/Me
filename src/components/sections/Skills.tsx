"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Code2,
  Brain,
  Layers,
  Eye,
  Rocket,
  MessageSquare,
  Sparkles,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";
import { SKILLS, SkillCategory } from "@/data/skills";
import { staggerContainer, fadeUp, scaleIn } from "@/lib/motion";

const ICON_MAP: Record<string, React.ComponentType<{ size?: number }>> = {
  Code2,
  Brain,
  Layers,
  Eye,
  Rocket,
  MessageSquare,
};

const CATEGORY_COLORS: Record<string, { accent: string; bg: string; border: string; glow: string }> = {
  "dl-nlp": { accent: "#38BDF8", bg: "rgba(56, 189, 248, 0.08)", border: "rgba(56, 189, 248, 0.25)", glow: "rgba(56, 189, 248, 0.14)" },
  cv: { accent: "#D4AF37", bg: "rgba(212, 175, 55, 0.08)", border: "rgba(212, 175, 55, 0.25)", glow: "rgba(212, 175, 55, 0.14)" },
  "agents-rag": { accent: "#34D399", bg: "rgba(52, 211, 153, 0.08)", border: "rgba(52, 211, 153, 0.25)", glow: "rgba(52, 211, 153, 0.14)" },
  ml: { accent: "#A78BFA", bg: "rgba(167, 139, 250, 0.08)", border: "rgba(167, 139, 250, 0.25)", glow: "rgba(167, 139, 250, 0.14)" },
  "mlops-backend": { accent: "#F472B6", bg: "rgba(244, 114, 182, 0.08)", border: "rgba(244, 114, 182, 0.25)", glow: "rgba(244, 114, 182, 0.14)" },
  programming: { accent: "#E5C158", bg: "rgba(229, 193, 88, 0.08)", border: "rgba(229, 193, 88, 0.25)", glow: "rgba(229, 193, 88, 0.14)" },
};

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [expandedId, setExpandedId] = useState<string | null>("dl-nlp");

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="skills"
      ref={ref}
      className="section-padding"
      style={{
        background: "transparent",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "70vw",
          height: "40vh",
          background: "radial-gradient(ellipse, rgba(56, 189, 248, 0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", position: "relative" }}>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          style={{ marginBottom: 48, textAlign: "center" }}
        >
          <motion.div
            variants={fadeUp}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 16px",
              borderRadius: 999,
              background: "rgba(212,175,55,0.08)",
              border: "1px solid rgba(212,175,55,0.22)",
              fontSize: "0.76rem",
              fontWeight: 600,
              color: "var(--accent)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            <Sparkles size={13} /> Engineering Capabilities
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="font-heading"
            style={{
              fontSize: "clamp(2rem, 3.8vw, 3rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "var(--text-primary)",
              margin: "0 0 12px",
            }}
          >
            Technical <span className="gradient-text">Stack &amp; Depth</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            style={{
              color: "var(--text-secondary)",
              fontSize: "0.95rem",
              maxWidth: 600,
              margin: "0 auto 20px",
              lineHeight: 1.65,
            }}
          >
            Core competencies spanning Deep Learning architectures, Dense Vision &amp; MLOps, Agentic RAG systems, and modern web serving.
          </motion.p>

          <motion.div variants={fadeUp} className="ink-divider" style={{ margin: "0 auto" }} />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: 22,
            alignItems: "start",
          }}
          className="skills-category-grid"
        >
          {SKILLS.map((category, index) => (
            <SkillCategoryCard
              key={category.id}
              category={category}
              index={index}
              isExpanded={expandedId === category.id}
              onToggle={() => toggleExpand(category.id)}
            />
          ))}
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .skills-category-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function SkillCategoryCard({
  category,
  index,
  isExpanded,
  onToggle,
}: {
  category: SkillCategory;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const Icon = ICON_MAP[category.icon] || Code2;
  const theme = CATEGORY_COLORS[category.id] || CATEGORY_COLORS.ml;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      variants={scaleIn}
      transition={{ delay: index * 0.05 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="bento-surface"
      style={{
        border: `1px solid ${isHovered || isExpanded ? theme.border : "var(--border)"}`,
        borderRadius: "var(--radius-xl)",
        overflow: "hidden",
        position: "relative",
        boxShadow: isHovered || isExpanded
          ? `0 20px 48px rgba(0,0,0,0.5), 0 0 0 1px ${theme.glow}`
          : "none",
        transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
        transform: isHovered ? "translateY(-4px)" : "none",
      }}
    >
      <div
        style={{
          height: 3,
          background: `linear-gradient(90deg, ${theme.accent}, ${theme.accent}35, transparent)`,
        }}
      />

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        style={{
          width: "100%",
          textAlign: "left",
          background: "transparent",
          border: "none",
          padding: "26px 26px 22px",
          cursor: "pointer",
          color: "inherit",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 13,
              background: theme.bg,
              border: `1px solid ${theme.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: theme.accent,
            }}
          >
            <Icon size={22} />
          </div>

          <div
            className="font-mono-num"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "4px 11px",
              borderRadius: 999,
              background: theme.bg,
              border: `1px solid ${theme.border}`,
              color: theme.accent,
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "0.04em",
            }}
          >
            <span>{category.skills.length} TOOLS</span>
            <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.22 }}>
              <ChevronDown size={14} />
            </motion.div>
          </div>
        </div>

        <h3
          className="font-heading"
          style={{
            fontWeight: 700,
            fontSize: "1.18rem",
            color: "var(--text-primary)",
            margin: "0 0 8px",
            lineHeight: 1.25,
          }}
        >
          {category.label}
        </h3>

        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "0.84rem",
            lineHeight: 1.6,
            margin: "0 0 14px",
          }}
        >
          {category.description}
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontSize: "0.76rem",
            fontWeight: 600,
            color: theme.accent,
          }}
        >
          <span>{isExpanded ? "Hide stack details" : "Inspect stack"}</span>
          <ArrowUpRight size={13} style={{ transform: isExpanded ? "rotate(90deg)" : "none", transition: "transform 0.2s" }} />
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0, marginTop: 0 }}
              animate={{ height: "auto", opacity: 1, marginTop: 16 }}
              exit={{ height: 0, opacity: 0, marginTop: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: "hidden" }}
            >
              <div style={{ paddingTop: 14, borderTop: "1px solid var(--border)", display: "flex", flexWrap: "wrap", gap: 6 }}>
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                      padding: "4px 10px",
                      background: theme.bg,
                      border: `1px solid ${theme.border}`,
                      borderRadius: 999,
                      fontSize: "0.73rem",
                      fontWeight: 500,
                      color: "var(--text-primary)",
                    }}
                  >
                    <span style={{ width: 4, height: 4, borderRadius: "50%", background: theme.accent }} />
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </motion.div>
  );
}
