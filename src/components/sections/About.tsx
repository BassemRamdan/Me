"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Brain, Code2, Cpu, Rocket, BookOpen, Award, ShieldCheck, Layers } from "lucide-react";
import { staggerContainer, fadeUp, slideInLeft, slideInRight } from "@/lib/motion";

const STATS = [
  { label: "Verified AI & CS Repos", value: "18+", icon: Brain },
  { label: "Official Certificates", value: "5", icon: Award },
  { label: "Automated Pytest Cases", value: "80+", icon: ShieldCheck },
  { label: "Core AI/Web Stack", value: "30+", icon: Code2 },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      className="section-padding"
      style={{ background: "transparent", position: "relative", overflow: "hidden" }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "50%",
          right: "-10%",
          transform: "translateY(-50%)",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(212,175,55,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          style={{ marginBottom: 56 }}
        >
          <motion.p
            variants={fadeUp}
            style={{
              color: "var(--accent)",
              fontWeight: 600,
              fontSize: "0.8rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            About Me
          </motion.p>
          <motion.div variants={fadeUp} style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <h2
              className="font-heading"
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--text-primary)",
                margin: 0,
              }}
            >
              Engineering Tested <span className="gradient-text">AI Systems</span>
            </h2>
          </motion.div>
          <motion.div variants={fadeUp} className="ink-divider" style={{ marginTop: 18 }} />
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 48,
            alignItems: "start",
          }}
          className="about-grid"
        >
          {/* Left — narrative card */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <div
              className="bento-surface"
              style={{
                borderRadius: "var(--radius-xl)",
                padding: 38,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: 3,
                  background: "linear-gradient(90deg, var(--accent), var(--accent-cyan), transparent)",
                }}
              />

              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: "var(--accent-muted)",
                    border: "1px solid rgba(212,175,55,0.22)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--accent)",
                  }}
                >
                  <BookOpen size={18} />
                </div>
                <h3
                  className="font-heading"
                  style={{ fontWeight: 600, fontSize: "1.12rem", color: "var(--text-primary)", margin: 0 }}
                >
                  From Models to Production Pipelines
                </h3>
              </div>

              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: 18, fontSize: "0.95rem" }}>
                I&apos;m a third-year <strong style={{ color: "var(--text-primary)" }}>Computer Science</strong> undergraduate at Alexandria National University specializing in <strong style={{ color: "var(--accent)" }}>Intelligent Systems</strong> (Class of 2028, GPA <span className="font-mono-num">3.14/4.0</span>).
              </p>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: 18, fontSize: "0.95rem" }}>
                My focus has evolved beyond standalone notebooks into <strong style={{ color: "var(--text-primary)" }}>tested, production-grade AI engineering</strong>: leading multitask <span style={{ color: "var(--accent-cyan)" }}>AraBERTv02</span> cross-lingual NLP models with Next.js + Groq RAG studios, shipping <span style={{ color: "var(--accent)" }}>YOLO11s</span> Computer Vision MLOps services via FastAPI, Docker &amp; MLflow, and enforcing strict leakage-free validation contracts.
              </p>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "0.95rem" }}>
                I also build <strong style={{ color: "var(--text-primary)" }}>safety-gated AI agents</strong> (such as CloudBot for AWS EC2 with SHA confirmation gates and ChromaDB RAG) alongside freelance Java/MySQL desktop systems for local businesses.
              </p>
            </div>
          </motion.div>

          {/* Right — 4 specialization cards */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            style={{ display: "flex", flexDirection: "column", gap: 16 }}
          >
            {[
              {
                icon: Layers,
                title: "Multitask NLP & Transformers",
                accent: "#38bdf8",
                body: "Led M4 Shared AraBERTv02-Large + DialectHead cutting trainable weights by 49.7% (99.89% LID, 70.24% sentiment) alongside from-scratch PyTorch Transformers and 9,602-entry Arabizi normalization.",
              },
              {
                icon: Cpu,
                title: "Computer Vision & MLOps",
                accent: "#d4af37",
                body: "Engineered Retail Vision (YOLO11s @ 960px, 0.8726 mAP@0.5 across 2,935 held-out test images) with dHash deduplication, EXIF-safe preprocessing, MLflow, Docker, and drift monitoring.",
              },
              {
                icon: ShieldCheck,
                title: "Agentic AI & RAG Guardrails",
                accent: "#34d399",
                body: "Built CloudBot and bilingual Groq/BM25 RAG assistants enforcing deterministic Python policy allowlists, SHA-hashed human confirmation workflows, and verifiable source citations.",
              },
              {
                icon: Rocket,
                title: "Full-Stack AI & Software Engineering",
                accent: "#a78bfa",
                body: "Deliver tested backends and UIs with FastAPI, Next.js 15/16, TypeScript, Streamlit, pytest suites, and relational Java/MySQL freelance systems.",
              },
            ].map(({ icon: Icon, title, accent, body }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: 24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.08 + i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="bento-surface"
                style={{
                  display: "flex",
                  gap: 16,
                  padding: "18px 22px",
                  borderRadius: "var(--radius-md)",
                  transition: "border-color 0.25s, transform 0.25s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = `${accent}55`;
                  (e.currentTarget as HTMLElement).style.transform = "translateX(4px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                  (e.currentTarget as HTMLElement).style.transform = "none";
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    background: `${accent}15`,
                    border: `1px solid ${accent}33`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: accent,
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                >
                  <Icon size={17} />
                </div>
                <div>
                  <h4
                    className="font-heading"
                    style={{ fontWeight: 600, fontSize: "0.96rem", color: "var(--text-primary)", marginBottom: 4 }}
                  >
                    {title}
                  </h4>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.84rem", lineHeight: 1.6, margin: 0 }}>
                    {body}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 20,
            marginTop: 56,
          }}
          className="stats-grid"
        >
          {STATS.map(({ label, value, icon: Icon }) => (
            <motion.div
              key={label}
              variants={fadeUp}
              className="bento-surface"
              style={{
                padding: "26px 20px",
                borderRadius: "var(--radius-lg)",
                textAlign: "center",
                transition: "border-color 0.25s, transform 0.25s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(212,175,55,0.35)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLElement).style.transform = "none";
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 11,
                  background: "var(--accent-muted)",
                  border: "1px solid rgba(212,175,55,0.22)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--accent)",
                  margin: "0 auto 14px",
                }}
              >
                <Icon size={19} />
              </div>
              <p
                className="font-heading font-mono-num"
                style={{ fontSize: "2rem", fontWeight: 700, color: "var(--accent)", margin: 0, lineHeight: 1 }}
              >
                {value}
              </p>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.82rem", marginTop: 8 }}>
                {label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
