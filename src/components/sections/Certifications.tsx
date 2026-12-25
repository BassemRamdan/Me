"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Award,
  X,
  Eye,
  GraduationCap,
  Cpu,
  FileCheck,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { staggerContainer, fadeUp, scaleIn } from "@/lib/motion";

export type CertItem = {
  id: string;
  issuer: string;
  title: string;
  subtitle?: string;
  date?: string;
  description: string;
  icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>;
  color: string;
  imageSrc: string;
  skills: string[];
};

const CERTS: CertItem[] = [
  {
    id: "nti-huawei-ai",
    issuer: "MCIT · CREATIVA · NTI & Huawei (ETA)",
    title: "Artificial Intelligence (AI) Track",
    subtitle: "Egyptian Talent Academy · 80 Hours (Score: 88.5%)",
    date: "Aug 2026",
    description:
      "Official joint NTI & Huawei Egyptian Talent Academy certificate awarded under MCIT & CREATIVA for completing the 80-hour intensive Artificial Intelligence program with 88.5% score.",
    icon: Cpu,
    color: "#38BDF8",
    imageSrc: "/certs/nti-huawei-ai.jpeg",
    skills: ["Artificial Intelligence", "Huawei ETA", "80 Hours", "Score: 88.5%", "NTI & CREATIVA"],
  },
  {
    id: "nti-ml",
    issuer: "ITIDA & NTI – National Telecommunication Institute",
    title: "Machine Learning Program",
    subtitle: "Summer Training Diploma · 120 Hours (Score: 96%)",
    date: "Aug – Sep 2025",
    description:
      "Official 120-hour intensive summer training diploma awarded by ITIDA and NTI covering Machine Learning algorithms, feature engineering, statistical modeling, and 30h freelancing with a 96% distinction score.",
    icon: GraduationCap,
    color: "#D4AF37",
    imageSrc: "/certs/nti-ml.jpeg",
    skills: ["Machine Learning", "Python", "90h Tech + 30h Soft", "Score: 96%", "ITIDA & NTI"],
  },
  {
    id: "nvidia",
    issuer: "NVIDIA Deep Learning Institute",
    title: "Deep Learning Certificate of Competency",
    subtitle: "Getting Started with Deep Learning · DLI Verified",
    date: "Sep 2025",
    description:
      "NVIDIA Deep Learning Institute (DLI) official Certificate of Competency demonstrating hands-on mastery in building, training, and optimizing deep neural networks with PyTorch and GPU workflows.",
    icon: ShieldCheck,
    color: "#76B900",
    imageSrc: "/certs/deep-learning.jpeg",
    skills: ["Deep Learning", "CNNs", "PyTorch", "GPU Workflows", "NVIDIA DLI"],
  },
  {
    id: "gen-ai",
    issuer: "Microsoft Egypt & Care Egypt (Tawar w Ghayar)",
    title: "Generative AI Tools CSW",
    subtitle: "Ministry of Youth & Sports Initiative",
    date: "Dec 2025",
    description:
      "Certificate of completion from Microsoft Egypt and Care Egypt for Generative AI workflows, prompt engineering patterns, and applied productivity tooling.",
    icon: Sparkles,
    color: "#0078D4",
    imageSrc: "/certs/gen-ai.jpeg",
    skills: ["Generative AI", "Prompt Engineering", "Microsoft Egypt", "Care Egypt"],
  },
  {
    id: "system-analysis",
    issuer: "Microsoft Egypt & Care Egypt (Tawar w Ghayar)",
    title: "System Analysis Using AI CSW",
    subtitle: "Ministry of Youth & Sports Initiative",
    date: "Dec 2025",
    description:
      "Certificate of completion from Microsoft Egypt and Care Egypt focusing on integrating AI capabilities into system analysis, software architecture modeling, and requirements engineering.",
    icon: FileCheck,
    color: "#34D399",
    imageSrc: "/certs/system-analysis.jpeg",
    skills: ["System Analysis", "AI Architecture", "Microsoft Egypt", "Care Egypt"],
  },
];

export default function Certifications() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [selectedCert, setSelectedCert] = useState<CertItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="certifications"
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
            "radial-gradient(circle, rgba(212,175,55,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 80%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", position: "relative" }}>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          style={{ marginBottom: 56, textAlign: "center" }}
        >
          <motion.p variants={fadeUp} style={{ color: "var(--accent)", fontWeight: 600, fontSize: "0.8rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
            Verified Credentials · 2025 – 2026
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-heading" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, letterSpacing: "-0.02em", color: "var(--text-primary)", margin: "0 0 16px" }}>
            Official <span className="gradient-text">Certifications</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="ink-divider" style={{ margin: "0 auto" }} />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))",
            gap: 24,
          }}
          className="cert-grid"
        >
          {CERTS.map((cert, i) => (
            <CertCard
              key={cert.id}
              cert={cert}
              index={i}
              inView={inView}
              onOpen={() => setSelectedCert(cert)}
            />
          ))}
        </motion.div>

        {/* Verified Digital Credentials Note */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="bento-surface"
          style={{
            marginTop: 32,
            padding: "18px 24px",
            borderRadius: "var(--radius-lg)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: "rgba(56, 189, 248, 0.12)",
                border: "1px solid rgba(56, 189, 248, 0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#38BDF8",
              }}
            >
              <Award size={18} />
            </div>
            <div>
              <p style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-primary)", margin: 0 }}>
                IBM SkillsBuild — Build an AI Agent
              </p>
              <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", margin: 0 }}>
                Issued Nov 2025 · AI agent workflows, decision classification &amp; watsonx.ai evaluation
              </p>
            </div>
          </div>
          <span className="font-mono-num tech-tag" style={{ color: "#38BDF8", borderColor: "rgba(56,189,248,0.28)" }}>
            DIGITAL CREDENTIAL · 2025
          </span>
        </motion.div>
      </div>

      {/* Modal for inspecting official certificate document */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 10000,
              background: "rgba(0, 0, 0, 0.9)",
              backdropFilter: "blur(14px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 24,
            }}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 18 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: "relative",
                maxWidth: 920,
                width: "100%",
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-xl)",
                overflow: "hidden",
                boxShadow: "0 24px 90px rgba(0, 0, 0, 0.9)",
              }}
            >
              <button
                type="button"
                aria-label="Close certificate preview"
                onClick={() => setSelectedCert(null)}
                style={{
                  position: "absolute",
                  top: 16,
                  right: 16,
                  zIndex: 10,
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "rgba(0, 0, 0, 0.78)",
                  border: "1px solid rgba(255, 255, 255, 0.22)",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <X size={20} />
              </button>

              <div style={{ background: "#050608", padding: "20px 20px 10px", textAlign: "center" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedCert.imageSrc}
                  alt={selectedCert.title}
                  style={{
                    maxWidth: "100%",
                    maxHeight: "66vh",
                    objectFit: "contain",
                    borderRadius: 8,
                    display: "block",
                    margin: "0 auto",
                    boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  }}
                />
              </div>

              <div style={{ padding: "22px 28px", borderTop: "1px solid var(--border)", background: "var(--card)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 8 }}>
                  <div>
                    <span style={{ color: selectedCert.color, fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase" }}>
                      {selectedCert.issuer}
                    </span>
                    <h3 id="cert-modal-title" className="font-heading" style={{ fontSize: "1.22rem", fontWeight: 700, color: "var(--text-primary)", margin: "4px 0 0" }}>
                      {selectedCert.title}
                    </h3>
                  </div>
                  {selectedCert.date && (
                    <span className="skill-pill font-mono-num" style={{ height: "fit-content", borderColor: `${selectedCert.color}40`, color: selectedCert.color }}>
                      {selectedCert.date}
                    </span>
                  )}
                </div>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.6, margin: 0 }}>
                  {selectedCert.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 640px) {
          .cert-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function CertCard({
  cert,
  index,
  inView,
  onOpen,
}: {
  cert: CertItem;
  index: number;
  inView: boolean;
  onOpen: () => void;
}) {
  const IconComponent = cert.icon;

  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{ delay: index * 0.08 }}
      className="bento-surface"
      style={{
        borderRadius: "var(--radius-xl)",
        overflow: "hidden",
        position: "relative",
        transition: "all 0.3s cubic-bezier(0.22,1,0.36,1)",
        display: "flex",
        flexDirection: "column",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = `${cert.color}55`;
        el.style.transform = "translateY(-6px)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--border)";
        el.style.transform = "none";
      }}
    >
      <div style={{ height: 3, background: `linear-gradient(90deg, ${cert.color}, ${cert.color}30, transparent)` }} />

      <button
        type="button"
        onClick={onOpen}
        aria-label={`View certificate: ${cert.title} (${cert.issuer})`}
        style={{
          textAlign: "left",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          color: "inherit",
          display: "flex",
          flexDirection: "column",
          flex: 1,
          width: "100%",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 165,
            overflow: "hidden",
            background: "#07080d",
            borderBottom: "1px solid var(--border)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cert.imageSrc}
            alt={cert.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top center",
              opacity: 0.9,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to bottom, transparent 45%, rgba(13,16,24,0.94) 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 12,
              right: 12,
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "4px 10px",
              borderRadius: 999,
              background: "rgba(7,8,13,0.88)",
              border: `1px solid ${cert.color}45`,
              color: cert.color,
              fontSize: "0.72rem",
              fontWeight: 600,
            }}
          >
            <Eye size={12} />
            Inspect
          </div>
        </div>

        <div style={{ padding: "22px 24px", flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 11,
                background: `${cert.color}16`,
                border: `1px solid ${cert.color}32`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: cert.color,
              }}
            >
              <IconComponent size={19} />
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                padding: "4px 10px",
                borderRadius: 999,
                background: `${cert.color}14`,
                border: `1px solid ${cert.color}28`,
              }}
            >
              <Award size={12} style={{ color: cert.color }} />
              <span className="font-mono-num" style={{ fontSize: "0.68rem", fontWeight: 700, color: cert.color, letterSpacing: "0.04em" }}>
                {cert.date || "VERIFIED"}
              </span>
            </div>
          </div>

          <div>
            <p style={{ color: cert.color, fontSize: "0.74rem", fontWeight: 600, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.03em" }}>
              {cert.issuer}
            </p>
            <h3 className="font-heading" style={{ fontWeight: 700, fontSize: "1.05rem", color: "var(--text-primary)", margin: "0 0 6px", lineHeight: 1.3 }}>
              {cert.title}
            </h3>
            {cert.subtitle && (
              <p style={{ color: "var(--text-secondary)", fontSize: "0.77rem", fontWeight: 500, margin: "0 0 8px" }}>
                {cert.subtitle}
              </p>
            )}
            <p style={{ color: "var(--text-secondary)", fontSize: "0.81rem", lineHeight: 1.58, margin: 0 }}>
              {cert.description}
            </p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: "auto" }}>
            {cert.skills.map((s) => (
              <span key={s} className="tech-tag" style={{ borderColor: `${cert.color}25` }}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </button>
    </motion.div>
  );
}
