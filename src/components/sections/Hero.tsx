"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  FileText,
  Download,
  Github,
  Linkedin,
  Mail,
  Layers,
  Terminal,
} from "lucide-react";
import { META } from "@/data/meta";
import { fadeUp, fadeIn, scaleIn, staggerContainer } from "@/lib/motion";

const TITLES = [
  "Machine Learning Engineer",
  "Deep Learning & NLP Developer",
  "Computer Vision & MLOps Engineer",
  "Agentic AI Systems Builder",
];

const STACK_PILLS = [
  "PyTorch",
  "AraBERTv02",
  "YOLO11s",
  "FastAPI",
  "ChromaDB RAG",
  "Next.js",
  "Docker",
];

function TypewriterTitle() {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex >= TITLES[index].length && !reverse) {
      const pause = setTimeout(() => setReverse(true), 2100);
      return () => clearTimeout(pause);
    }

    if (subIndex <= 0 && reverse) {
      const nextWord = setTimeout(() => {
        setReverse(false);
        setIndex((prev) => (prev + 1) % TITLES.length);
      }, 180);
      return () => clearTimeout(nextWord);
    }

    const tick = setTimeout(
      () => {
        setSubIndex((prev) => prev + (reverse ? -1 : 1));
      },
      reverse ? 36 : 72
    );

    return () => clearTimeout(tick);
  }, [subIndex, index, reverse]);

  const displayed = TITLES[index].substring(0, subIndex);

  return (
    <span style={{ color: "var(--accent)" }}>
      {displayed}
      <span
        aria-hidden
        style={{
          display: "inline-block",
          width: 3,
          height: "0.85em",
          background: "var(--accent)",
          marginLeft: 3,
          verticalAlign: "middle",
          borderRadius: 2,
          animation: "cursor-blink 1s step-end infinite",
        }}
      />
    </span>
  );
}

function InkBrushBackground() {
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-20%",
          right: "-10%",
          width: "55vw",
          height: "55vw",
          maxWidth: 750,
          maxHeight: 750,
          background:
            "radial-gradient(ellipse at center, rgba(212,175,55,0.09) 0%, rgba(56,189,248,0.03) 50%, transparent 75%)",
          filter: "blur(55px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-10%",
          left: "-5%",
          width: "45vw",
          height: "45vw",
          maxWidth: 600,
          maxHeight: 600,
          background:
            "radial-gradient(circle, rgba(52,211,153,0.06) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle, rgba(212,175,55,0.11) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 50%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 50%, black 30%, transparent 100%)",
        }}
      />
    </div>
  );
}

const PARTICLES = [
  { x: 12, y: 20, size: 3, delay: 0, duration: 4.8 },
  { x: 85, y: 15, size: 2, delay: 0.8, duration: 5.6 },
  { x: 70, y: 70, size: 4, delay: 1.4, duration: 6.2 },
  { x: 25, y: 75, size: 2, delay: 2.1, duration: 4.5 },
  { x: 90, y: 55, size: 3, delay: 0.4, duration: 5.9 },
  { x: 45, y: 10, size: 2, delay: 1.8, duration: 6.4 },
  { x: 5, y: 50, size: 2, delay: 0.9, duration: 5.2 },
  { x: 60, y: 85, size: 3, delay: 1.2, duration: 6.0 },
];

function FloatingParticle({
  x,
  y,
  size,
  delay,
  duration,
}: {
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}) {
  return (
    <motion.div
      aria-hidden
      animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        borderRadius: "50%",
        background: "var(--accent)",
        pointerEvents: "none",
      }}
    />
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!sectionRef.current) return;
      const { left, top, width, height } = sectionRef.current.getBoundingClientRect();
      const x = ((e.clientX - left) / width - 0.5) * 2;
      const y = ((e.clientY - top) / height - 0.5) * 2;
      setMouse({ x, y });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      style={{
        minHeight: "100svh",
        position: "relative",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: "transparent",
      }}
    >
      <InkBrushBackground />

      <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {PARTICLES.map((p, i) => (
          <FloatingParticle key={i} {...p} />
        ))}
      </div>

      <div
        className="container"
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "120px 24px 80px",
          position: "relative",
          zIndex: 2,
          width: "100%",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.15fr auto",
            gap: 52,
            alignItems: "center",
          }}
          className="hero-grid"
        >
          {/* Left Column */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            style={{ maxWidth: 680 }}
          >
            <motion.div variants={fadeUp} style={{ marginBottom: 22 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "6px 16px",
                  borderRadius: 999,
                  background: "rgba(212,175,55,0.08)",
                  border: "1px solid rgba(212,175,55,0.25)",
                  fontSize: "0.78rem",
                  fontWeight: 500,
                  color: "var(--accent)",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "var(--accent-emerald)",
                    animation: "pulse-glow 2s ease-in-out infinite",
                  }}
                />
                Open to ML &amp; AI Engineering Internships · Egypt / Remote
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              style={{
                transform: `translate(${mouse.x * 5}px, ${mouse.y * 3}px)`,
                transition: "transform 0.3s ease-out",
                marginBottom: 10,
              }}
            >
              <h1
                className="font-heading"
                style={{
                  fontSize: "clamp(2.7rem, 6vw, 5.1rem)",
                  fontWeight: 700,
                  lineHeight: 1.04,
                  letterSpacing: "-0.03em",
                  color: "var(--text-primary)",
                  margin: 0,
                }}
              >
                Bassem <span className="gradient-text">Ramadan</span>
              </h1>
            </motion.div>

            <motion.div variants={fadeUp} style={{ marginBottom: 20 }}>
              <p
                className="font-heading"
                style={{
                  fontSize: "clamp(1.1rem, 2.3vw, 1.55rem)",
                  fontWeight: 500,
                  color: "var(--text-secondary)",
                  margin: 0,
                  minHeight: "2.2rem",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  flexWrap: "wrap",
                }}
              >
                <TypewriterTitle />
              </p>
            </motion.div>

            <motion.p
              variants={fadeUp}
              style={{
                color: "var(--text-secondary)",
                fontSize: "clamp(0.92rem, 1.35vw, 1.04rem)",
                lineHeight: 1.75,
                maxWidth: 610,
                marginBottom: 28,
              }}
            >
              {META.shortBio}
            </motion.p>

            {/* Current Tech Telemetry Strip */}
            <motion.div
              variants={fadeUp}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                flexWrap: "wrap",
                marginBottom: 32,
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  fontSize: "0.72rem",
                  color: "var(--accent-cyan)",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  marginRight: 4,
                }}
              >
                <Terminal size={13} />
                Current Stack
              </span>
              {STACK_PILLS.map((pill) => (
                <span key={pill} className="tech-tag">
                  {pill}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUp}
              style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 42 }}
            >
              <a
                href="#projects"
                id="hero-view-projects"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                style={{ fontSize: "0.92rem", padding: "12px 24px" }}
              >
                <Layers size={16} />
                Explore Projects
              </a>
              <a
                href={META.cvPath}
                target="_blank"
                rel="noreferrer"
                id="hero-download-cv"
                className="btn btn-outline"
                style={{ fontSize: "0.92rem", padding: "12px 22px" }}
              >
                <FileText size={16} />
                Resume (PDF)
              </a>
              <a
                href={META.cvDocxPath}
                download
                id="hero-download-docx"
                className="btn btn-outline"
                style={{ fontSize: "0.86rem", padding: "12px 18px" }}
                aria-label="Download Resume DOCX"
              >
                <Download size={15} />
                DOCX
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={fadeIn}
              style={{ display: "flex", alignItems: "center", gap: 18 }}
            >
              <span
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "0.78rem",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Connect
              </span>
              <div style={{ width: 36, height: 1, background: "var(--border)" }} />
              {[
                { icon: Github, href: META.githubUser, label: "GitHub" },
                { icon: Linkedin, href: META.linkedin, label: "LinkedIn" },
                { icon: Mail, href: `mailto:${META.email}`, label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={label}
                  style={{
                    color: "var(--text-secondary)",
                    transition: "color 0.2s, transform 0.2s",
                    display: "inline-flex",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--accent)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
                    (e.currentTarget as HTMLElement).style.transform = "none";
                  }}
                >
                  <Icon size={20} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column: Portrait + Bento Telemetry Cards */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.25, duration: 0.7 }}
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
            }}
            className="hero-avatar-wrapper"
          >
            <div style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center" }}>
              <div
                style={{
                  position: "absolute",
                  width: 350,
                  height: 350,
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, rgba(212, 175, 55, 0.22) 0%, rgba(56, 189, 248, 0.08) 55%, transparent 75%)",
                  filter: "blur(32px)",
                  pointerEvents: "none",
                }}
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
                style={{
                  position: "absolute",
                  width: 328,
                  height: 328,
                  borderRadius: "50%",
                  border: "1.5px dashed rgba(212, 175, 55, 0.35)",
                  pointerEvents: "none",
                }}
              />
              <div
                style={{
                  position: "relative",
                  width: 290,
                  height: 290,
                  borderRadius: "50%",
                  padding: 5,
                  background:
                    "linear-gradient(135deg, rgba(212,175,55,0.85) 0%, rgba(19,22,34,0.9) 52%, rgba(56,189,248,0.55) 100%)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.8), 0 0 40px rgba(212,175,55,0.2)",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    overflow: "hidden",
                    position: "relative",
                    background: "#07080d",
                    border: "2px solid rgba(7, 8, 13, 0.9)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/me.jpeg"
                    alt="Bassem Ramadan portrait"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center 20%",
                      filter: "contrast(1.04) brightness(0.98) saturate(1.05)",
                      transition: "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.transform = "scale(1.05)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.transform = "scale(1)";
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Compact Telemetry Bento Pills */}
            <div
              className="bento-surface"
              style={{
                borderRadius: "var(--radius-lg)",
                padding: "14px 18px",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
                width: "100%",
                maxWidth: 320,
              }}
            >
              <div>
                <p style={{ fontSize: "0.68rem", color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  ANU · GPA
                </p>
                <p className="font-mono-num" style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)" }}>
                  3.14 / 4.0
                </p>
              </div>
              <div>
                <p style={{ fontSize: "0.68rem", color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  NTI / Huawei
                </p>
                <p className="font-mono-num" style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--accent)" }}>
                  96% · 88.5%
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        style={{
          position: "absolute",
          bottom: 28,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          color: "var(--text-secondary)",
          fontSize: "0.72rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}
      >
        <span>Scroll</span>
        <ArrowDown size={14} className="animate-scroll-bounce" />
      </motion.div>

      <style>{`
        @keyframes cursor-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @media (max-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
            justify-items: center;
          }
          .hero-avatar-wrapper {
            margin-top: 12px;
            order: -1;
          }
        }
      `}</style>
    </section>
  );
}
