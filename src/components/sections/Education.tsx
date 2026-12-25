"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  Calendar,
  MapPin,
  Award,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Cpu,
} from "lucide-react";
import { staggerContainer, fadeUp, scaleIn } from "@/lib/motion";

const COURSES = [
  "Deep Learning",
  "Natural Language Processing",
  "Computer Vision",
  "AI Platforms",
  "Cloud Computing",
  "Machine Learning",
  "Data Mining",
  "Algorithms & Data Structures",
  "Database Systems",
];

const HUAWEI_ETA_MODULES = [
  "Neural Networks & Deep Learning Track",
  "Computer Vision & NLP Foundations",
  "Huawei AI Workflow Architecture",
  "80 Intensive Training Hours · Aug 2026",
];

const NTI_ML_MODULES = [
  "Supervised & Unsupervised Modeling",
  "Feature Engineering & Evaluation Metrics",
  "Capstone: AI Student Impact (Streamlit)",
  "90h Technical + 30h Freelancing · Aug–Sep 2025",
];

export default function Education() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const degreeProgress = 68;

  return (
    <section
      id="education"
      ref={ref}
      className="section-padding"
      style={{ background: "transparent", position: "relative", overflow: "hidden" }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 60% 60% at 50% 50%, black 0%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 60% at 50% 50%, black 0%, transparent 80%)",
          opacity: 0.25,
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", position: "relative" }}>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          style={{ marginBottom: 52, textAlign: "center" }}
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
            Academic &amp; Specialized Training
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-heading"
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "var(--text-primary)",
              margin: "0 0 16px",
            }}
          >
            Education &amp; <span className="gradient-text">Academy Honors</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="ink-divider" style={{ margin: "0 auto" }} />
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(330px, 1fr))",
            gap: 24,
            alignItems: "stretch",
          }}
          className="edu-grid"
        >
          {/* Card 1: Alexandria National University */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ delay: 0.08 }}
          >
            <div
              className="bento-surface"
              style={{
                height: "100%",
                borderRadius: "var(--radius-xl)",
                overflow: "hidden",
                transition: "all 0.3s",
                display: "flex",
                flexDirection: "column",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(212,175,55,0.4)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
              }}
            >
              <div style={{ height: 3, background: "linear-gradient(90deg, var(--accent), transparent)" }} />
              <div style={{ padding: "30px 28px", flex: 1, display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 20 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 13,
                      background: "var(--accent-muted)",
                      border: "1px solid rgba(212,175,55,0.28)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--accent)",
                      flexShrink: 0,
                    }}
                  >
                    <GraduationCap size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading" style={{ fontWeight: 700, fontSize: "1.14rem", color: "var(--text-primary)", margin: "0 0 4px", lineHeight: 1.3 }}>
                      Alexandria National University
                    </h3>
                    <p style={{ color: "var(--accent)", fontWeight: 600, fontSize: "0.82rem", margin: "0 0 4px" }}>
                      B.Sc. Computer Science
                    </p>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.8rem", margin: 0, display: "flex", alignItems: "center", gap: 5 }}>
                      <BookOpen size={12} /> Intelligent Systems Track
                    </p>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20, padding: "10px 14px", background: "rgba(255,255,255,0.025)", borderRadius: 10, border: "1px solid var(--border)" }}>
                  <span style={{ color: "var(--text-secondary)", fontSize: "0.78rem", display: "flex", alignItems: "center", gap: 5 }}>
                    <MapPin size={12} style={{ color: "var(--accent)" }} /> Alexandria
                  </span>
                  <span style={{ color: "var(--text-secondary)", fontSize: "0.78rem", display: "flex", alignItems: "center", gap: 5 }}>
                    <Calendar size={12} style={{ color: "var(--accent)" }} /> Class of 2028
                  </span>
                  <span className="font-mono-num" style={{ color: "var(--accent)", fontSize: "0.78rem", fontWeight: 700 }}>
                    GPA 3.14 / 4.0
                  </span>
                </div>

                <div style={{ marginBottom: 22 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
                    <span style={{ color: "var(--text-secondary)", fontSize: "0.76rem" }}>Third-Year Undergraduate</span>
                    <span className="font-mono-num" style={{ color: "var(--accent)", fontSize: "0.76rem", fontWeight: 600 }}>
                      {degreeProgress}%
                    </span>
                  </div>
                  <div style={{ height: 6, background: "var(--surface)", borderRadius: 999, overflow: "hidden" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${degreeProgress}%` } : {}}
                      transition={{ delay: 0.35, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                      style={{ height: "100%", background: "linear-gradient(90deg, var(--accent), #e8c43a)", borderRadius: 999 }}
                    />
                  </div>
                </div>

                <div style={{ marginTop: "auto" }}>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600, marginBottom: 10 }}>
                    Core Coursework
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {COURSES.map((c) => (
                      <span key={c} className="skill-pill" style={{ fontSize: "0.72rem", padding: "3px 9px" }}>
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: NTI / Huawei ETA — AI Track (2026) */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ delay: 0.14 }}
          >
            <div
              className="bento-surface"
              style={{
                height: "100%",
                borderRadius: "var(--radius-xl)",
                overflow: "hidden",
                transition: "all 0.3s",
                display: "flex",
                flexDirection: "column",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(56, 189, 248, 0.45)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
              }}
            >
              <div style={{ height: 3, background: "linear-gradient(90deg, #38BDF8, transparent)" }} />
              <div style={{ padding: "30px 28px", flex: 1, display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 20 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 13,
                      background: "rgba(56, 189, 248, 0.12)",
                      border: "1px solid rgba(56, 189, 248, 0.3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#38BDF8",
                      flexShrink: 0,
                    }}
                  >
                    <Cpu size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading" style={{ fontWeight: 700, fontSize: "1.14rem", color: "var(--text-primary)", margin: "0 0 4px", lineHeight: 1.3 }}>
                      NTI / Huawei ETA Track
                    </h3>
                    <p style={{ color: "#38BDF8", fontWeight: 600, fontSize: "0.82rem", margin: "0 0 4px" }}>
                      MCIT · CREATIVA · NTI &amp; Huawei
                    </p>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.8rem", margin: 0 }}>
                      Artificial Intelligence (AI) Specialization
                    </p>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20, padding: "10px 14px", background: "rgba(56, 189, 248, 0.06)", borderRadius: 10, border: "1px solid rgba(56, 189, 248, 0.22)" }}>
                  <span className="font-mono-num" style={{ color: "#38BDF8", fontSize: "0.78rem", fontWeight: 700, display: "flex", alignItems: "center", gap: 5 }}>
                    <Award size={13} /> Score: 88.5%
                  </span>
                  <span style={{ color: "var(--text-secondary)", fontSize: "0.78rem", display: "flex", alignItems: "center", gap: 5 }}>
                    <Clock size={12} style={{ color: "#38BDF8" }} /> 80 Hours · Aug 2026
                  </span>
                </div>

                <div style={{ marginBottom: 22 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
                    <span style={{ color: "var(--text-secondary)", fontSize: "0.76rem" }}>ETA Academy Track</span>
                    <span style={{ color: "#38BDF8", fontSize: "0.76rem", fontWeight: 700, display: "flex", alignItems: "center", gap: 4 }}>
                      <CheckCircle2 size={12} /> Certified
                    </span>
                  </div>
                  <div style={{ height: 6, background: "var(--surface)", borderRadius: 999, overflow: "hidden" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: "100%" } : {}}
                      transition={{ delay: 0.45, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                      style={{ height: "100%", background: "linear-gradient(90deg, #38BDF8, #60a5fa)", borderRadius: 999 }}
                    />
                  </div>
                </div>

                <div style={{ marginTop: "auto" }}>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600, marginBottom: 10 }}>
                    Program Highlights
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                    {HUAWEI_ETA_MODULES.map((m) => (
                      <div key={m} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <CheckCircle2 size={13} style={{ color: "#38BDF8", flexShrink: 0 }} />
                        <span style={{ color: "var(--text-secondary)", fontSize: "0.8rem" }}>{m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: NTI - ITIDA ML Training (2025) */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ delay: 0.2 }}
          >
            <div
              className="bento-surface"
              style={{
                height: "100%",
                borderRadius: "var(--radius-xl)",
                overflow: "hidden",
                transition: "all 0.3s",
                display: "flex",
                flexDirection: "column",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(52, 211, 153, 0.45)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
              }}
            >
              <div style={{ height: 3, background: "linear-gradient(90deg, #34D399, transparent)" }} />
              <div style={{ padding: "30px 28px", flex: 1, display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 20 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 13,
                      background: "rgba(52, 211, 153, 0.12)",
                      border: "1px solid rgba(52, 211, 153, 0.3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#34D399",
                      flexShrink: 0,
                    }}
                  >
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading" style={{ fontWeight: 700, fontSize: "1.14rem", color: "var(--text-primary)", margin: "0 0 4px", lineHeight: 1.3 }}>
                      NTI – ITIDA Summer Diploma
                    </h3>
                    <p style={{ color: "#34D399", fontWeight: 600, fontSize: "0.82rem", margin: "0 0 4px" }}>
                      National Telecommunication Institute
                    </p>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.8rem", margin: 0 }}>
                      Machine Learning Program (120 Hours)
                    </p>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20, padding: "10px 14px", background: "rgba(52, 211, 153, 0.06)", borderRadius: 10, border: "1px solid rgba(52, 211, 153, 0.22)" }}>
                  <span className="font-mono-num" style={{ color: "#34D399", fontSize: "0.78rem", fontWeight: 700, display: "flex", alignItems: "center", gap: 5 }}>
                    <Award size={13} /> Score: 96% Distinction
                  </span>
                  <span style={{ color: "var(--text-secondary)", fontSize: "0.78rem", display: "flex", alignItems: "center", gap: 5 }}>
                    <Clock size={12} style={{ color: "#34D399" }} /> 120 Hours
                  </span>
                </div>

                <div style={{ marginBottom: 22 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
                    <span style={{ color: "var(--text-secondary)", fontSize: "0.76rem" }}>Training Status</span>
                    <span style={{ color: "#34D399", fontSize: "0.76rem", fontWeight: 700, display: "flex", alignItems: "center", gap: 4 }}>
                      <CheckCircle2 size={12} /> 100% Completed
                    </span>
                  </div>
                  <div style={{ height: 6, background: "var(--surface)", borderRadius: 999, overflow: "hidden" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: "100%" } : {}}
                      transition={{ delay: 0.5, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                      style={{ height: "100%", background: "linear-gradient(90deg, #34D399, #6ee7b7)", borderRadius: 999 }}
                    />
                  </div>
                </div>

                <div style={{ marginTop: "auto" }}>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600, marginBottom: 10 }}>
                    Modules Covered
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                    {NTI_ML_MODULES.map((m) => (
                      <div key={m} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <CheckCircle2 size={13} style={{ color: "#34D399", flexShrink: 0 }} />
                        <span style={{ color: "var(--text-secondary)", fontSize: "0.8rem" }}>{m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .edu-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
