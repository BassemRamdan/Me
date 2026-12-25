"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Github,
  ExternalLink,
  Play,
  Pause,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ZoomIn,
  X,
  Terminal,
  ArrowRight,
} from "lucide-react";
import { PROJECTS, Project, ProjectCategory } from "@/data/projects";
import { staggerContainer, fadeUp, scaleIn } from "@/lib/motion";

const FILTERS: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All Systems" },
  { id: "nlp-agents", label: "NLP & Agentic AI" },
  { id: "computer-vision", label: "Computer Vision" },
  { id: "ml-recommender", label: "ML & Recommenders" },
];

function VideoPreview({ src, accent, title }: { src: string; accent: string; title: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const startPlay = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
      setPlaying(true);
    }
  }, []);

  const stopPlay = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
      setPlaying(false);
    }
  }, []);

  const togglePlay = useCallback(() => {
    if (playing) stopPlay();
    else startPlay();
  }, [playing, startPlay, stopPlay]);

  return (
    <div
      onMouseEnter={startPlay}
      onMouseLeave={stopPlay}
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: "16/9",
        background: "var(--surface)",
        borderRadius: "var(--radius-md)",
        overflow: "hidden",
        border: "1px solid var(--border)",
      }}
    >
      <video
        ref={videoRef}
        src={encodeURI(src)}
        muted
        loop
        playsInline
        preload="none"
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        aria-label={`${title} demo video`}
      />
      <button
        type="button"
        onClick={togglePlay}
        aria-label={playing ? `Pause ${title} preview video` : `Play ${title} preview video`}
        aria-pressed={playing}
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: playing ? "transparent" : "rgba(7,8,13,0.62)",
          border: "none",
          cursor: "pointer",
          gap: 8,
          transition: "background 0.25s",
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            background: playing ? "rgba(7,8,13,0.72)" : `${accent}26`,
            border: `1.5px solid ${accent}80`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: accent,
            opacity: playing ? 0.25 : 1,
            transition: "opacity 0.2s",
          }}
        >
          {playing ? <Pause size={18} /> : <Play size={18} fill="currentColor" />}
        </div>
        {!playing && (
          <span
            style={{
              color: "rgba(255,255,255,0.72)",
              fontSize: "0.72rem",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            Click or hover to preview
          </span>
        )}
      </button>
    </div>
  );
}

function ElKlamVisual({ accent }: { accent: string }) {
  const tokens = [
    { raw: "el", norm: "الـ", lid: "OTHER_NE", color: "#A78BFA" },
    { raw: "movie", norm: "فيلم", lid: "EN", color: "#38BDF8" },
    { raw: "كانت", norm: "كانت", lid: "AR", color: "#D4AF37" },
    { raw: "gamda!", norm: "جامدة!", lid: "AR (Franco)", color: "#34D399" },
  ];

  return (
    <div
      style={{
        width: "100%",
        aspectRatio: "16/9",
        borderRadius: "var(--radius-md)",
        background: "linear-gradient(145deg, #0b1120 0%, #111827 100%)",
        border: `1px solid ${accent}33`,
        padding: 18,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <span className="font-mono-num" style={{ fontSize: "0.68rem", color: accent, display: "flex", alignItems: "center", gap: 6 }}>
          <Terminal size={12} /> M1 Normalizer · M4 Multitask AraBERTv02
        </span>
        <span
          className="font-mono-num"
          style={{
            fontSize: "0.66rem",
            padding: "2px 8px",
            borderRadius: 999,
            background: "rgba(52, 211, 153, 0.14)",
            border: "1px solid rgba(52, 211, 153, 0.3)",
            color: "#34D399",
          }}
        >
          POSITIVE · EGYPTIAN
        </span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
        {tokens.map((t) => (
          <div
            key={t.raw}
            style={{
              background: "rgba(255,255,255,0.03)",
              border: `1px solid ${t.color}33`,
              borderRadius: 10,
              padding: "10px 8px",
              textAlign: "center",
            }}
          >
            <div className="font-mono-num" style={{ fontSize: "0.78rem", color: "var(--text-primary)", fontWeight: 600 }}>
              {t.raw}
            </div>
            <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)", margin: "2px 0 6px" }}>
              {t.norm}
            </div>
            <span
              className="font-mono-num"
              style={{
                display: "inline-block",
                padding: "2px 6px",
                borderRadius: 6,
                background: `${t.color}1c`,
                color: t.color,
                fontSize: "0.62rem",
                fontWeight: 700,
              }}
            >
              {t.lid}
            </span>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.7rem", color: "var(--text-secondary)", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 10 }}>
        <span>204.3M params (-49.7% vs separate)</span>
        <span className="font-mono-num" style={{ color: accent }}>WordCharCNN F1: 0.9918</span>
      </div>
    </div>
  );
}

function CloudBotVisual({ accent }: { accent: string }) {
  const steps = [
    { step: "1. Prompt", detail: "Groq Tool Calling", color: "#38BDF8" },
    { step: "2. Policy", detail: "t3.small · count=1", color: "#D4AF37" },
    { step: "3. SHA Gate", detail: "Human Confirm", color: "#34D399" },
  ];

  return (
    <div
      style={{
        width: "100%",
        aspectRatio: "16/9",
        borderRadius: "var(--radius-md)",
        background: "linear-gradient(145deg, #091315 0%, #101920 100%)",
        border: `1px solid ${accent}33`,
        padding: 18,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="font-mono-num" style={{ fontSize: "0.68rem", color: accent, display: "flex", alignItems: "center", gap: 6 }}>
          <ShieldCheck size={13} /> Non-Bypassable EC2 Safety Pipeline
        </span>
        <span className="font-mono-num" style={{ fontSize: "0.66rem", color: "#34D399" }}>
          4 Pytest Suites
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        {steps.map((s, idx) => (
          <div key={s.step} style={{ display: "flex", alignItems: "center", gap: 8, flex: 1 }}>
            <div
              style={{
                flex: 1,
                background: "rgba(255,255,255,0.03)",
                border: `1px solid ${s.color}38`,
                borderRadius: 10,
                padding: "12px 10px",
              }}
            >
              <div className="font-mono-num" style={{ fontSize: "0.68rem", color: s.color, fontWeight: 700 }}>
                {s.step}
              </div>
              <div style={{ fontSize: "0.74rem", color: "var(--text-primary)", marginTop: 4 }}>
                {s.detail}
              </div>
            </div>
            {idx < steps.length - 1 && <ArrowRight size={14} style={{ color: "var(--text-secondary)", flexShrink: 0 }} />}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.7rem", color: "var(--text-secondary)", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 10 }}>
        <span>RAG: MiniLM-L6 + ChromaDB</span>
        <span className="font-mono-num" style={{ color: accent }}>Boto3 STS Ready</span>
      </div>
    </div>
  );
}

function ImagePreview({
  src,
  title,
  accent,
  onInspect,
}: {
  src: string;
  title: string;
  accent: string;
  onInspect: () => void;
}) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: "16/9",
        borderRadius: "var(--radius-md)",
        overflow: "hidden",
        border: `1px solid ${accent}33`,
        background: "#090d16",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={`${title} application screenshot`}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "top center",
          display: "block",
        }}
      />
      <button
        type="button"
        onClick={onInspect}
        aria-label={`Zoom screenshot of ${title}`}
        style={{
          position: "absolute",
          bottom: 12,
          right: 12,
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          padding: "6px 12px",
          borderRadius: 999,
          background: "rgba(7,8,13,0.86)",
          border: `1px solid ${accent}55`,
          color: accent,
          fontSize: "0.72rem",
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        <ZoomIn size={13} />
        Inspect Live UI
      </button>
    </div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    if (!lightboxImage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxImage(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxImage]);

  const filtered = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const featured = filtered.filter((p) => p.featured);
  const compact = filtered.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      ref={ref}
      className="section-padding"
      style={{ background: "transparent", position: "relative", overflow: "hidden" }}
    >
      <div className="container" style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          style={{ marginBottom: 40, display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24 }}
        >
          <div>
            <motion.p
              variants={fadeUp}
              style={{
                color: "var(--accent)",
                fontWeight: 600,
                fontSize: "0.8rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: 10,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Sparkles size={13} /> Flagship Portfolio · 2025 – 2026
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-heading"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, letterSpacing: "-0.02em", color: "var(--text-primary)", margin: "0 0 14px" }}
            >
              Systems &amp; <span className="gradient-text">AI Deployments</span>
            </motion.h2>
            <motion.div variants={fadeUp} className="ink-divider" />
          </div>

          {/* Filter Tabs */}
          <motion.div
            variants={fadeUp}
            role="tablist"
            aria-label="Filter projects by domain"
            style={{
              display: "inline-flex",
              flexWrap: "wrap",
              gap: 6,
              padding: 6,
              borderRadius: 14,
              background: "var(--surface)",
              border: "1px solid var(--border)",
            }}
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  style={{
                    position: "relative",
                    padding: "7px 14px",
                    borderRadius: 10,
                    border: "none",
                    cursor: "pointer",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    background: active ? "var(--accent)" : "transparent",
                    color: active ? "#07080d" : "var(--text-secondary)",
                    transition: "all 0.2s",
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Featured Systems */}
        {featured.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 28, marginBottom: compact.length > 0 ? 48 : 0 }}>
            {featured.map((project, i) => (
              <FeaturedProjectCard
                key={project.id}
                project={project}
                index={i}
                inView={inView}
                onInspectImage={(src, title) => setLightboxImage({ src, title })}
              />
            ))}
          </div>
        )}

        {/* Supporting Projects Grid */}
        {compact.length > 0 && (
          <div>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "0.78rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 18,
              }}
            >
              Applied ML, Academic &amp; Research Systems
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(275px, 1fr))",
                gap: 22,
              }}
              className="other-grid"
            >
              {compact.map((project, i) => (
                <CompactProjectCard key={project.id} project={project} index={i} inView={inView} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Screenshot Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 10000,
              background: "rgba(0,0,0,0.9)",
              backdropFilter: "blur(12px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 24,
            }}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: "relative",
                maxWidth: 920,
                width: "100%",
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-xl)",
                padding: 20,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <h3 id="project-lightbox-title" className="font-heading" style={{ fontSize: "1.05rem", color: "var(--text-primary)", margin: 0 }}>
                  {lightboxImage.title}
                </h3>
                <button
                  type="button"
                  aria-label="Close project preview"
                  onClick={() => setLightboxImage(null)}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    border: "1px solid var(--border)",
                    background: "rgba(255,255,255,0.05)",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <X size={18} />
                </button>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                style={{ width: "100%", maxHeight: "76vh", objectFit: "contain", borderRadius: 10 }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 640px) {
          .other-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function FeaturedProjectCard({
  project,
  index,
  inView,
  onInspectImage,
}: {
  project: Project;
  index: number;
  inView: boolean;
  onInspectImage: (src: string, title: string) => void;
}) {
  const accent = project.accentColor || "#D4AF37";
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="featured-card bento-surface"
      style={{
        borderRadius: "var(--radius-xl)",
        overflow: "hidden",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 0,
        transition: "all 0.3s cubic-bezier(0.22,1,0.36,1)",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = `${accent}48`;
        el.style.boxShadow = `0 24px 64px rgba(0,0,0,0.55), 0 0 0 1px ${accent}20`;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--border)";
        el.style.boxShadow = "none";
      }}
    >
      <div style={{ gridColumn: "1 / -1", height: 3, background: `linear-gradient(90deg, ${accent}, transparent)` }} />

      {/* Visual Column */}
      <div
        style={{
          padding: 26,
          background: `linear-gradient(135deg, rgba(11,13,20,0.9) 0%, ${accent}0a 100%)`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 14,
          order: isEven ? 1 : 2,
        }}
        className="card-media"
      >
        {project.visualType === "el-klam" && <ElKlamVisual accent={accent} />}
        {project.visualType === "cloudbot" && <CloudBotVisual accent={accent} />}
        {project.visualType === "image" && project.imageSrc && (
          <ImagePreview
            src={project.imageSrc}
            title={project.title}
            accent={accent}
            onInspect={() => onInspectImage(project.imageSrc!, project.title)}
          />
        )}
        {project.visualType === "video" && project.videoSrc && (
          <VideoPreview src={project.videoSrc} accent={accent} title={project.title} />
        )}

        {project.metrics && project.metrics.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${project.metrics.length}, 1fr)`, gap: 8 }}>
            {project.metrics.map((m) => (
              <div
                key={m.label}
                style={{
                  padding: "8px 10px",
                  borderRadius: 10,
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid var(--border)",
                  textAlign: "center",
                }}
              >
                <div className="font-mono-num" style={{ fontSize: "0.86rem", fontWeight: 700, color: accent }}>
                  {m.value}
                </div>
                <div style={{ fontSize: "0.66rem", color: "var(--text-secondary)", marginTop: 2 }}>
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Text Column */}
      <div
        style={{
          padding: "32px 34px",
          display: "flex",
          flexDirection: "column",
          gap: 15,
          order: isEven ? 2 : 1,
        }}
        className="card-text"
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
            <span
              style={{
                display: "inline-block",
                padding: "3px 12px",
                borderRadius: 999,
                background: `${accent}16`,
                border: `1px solid ${accent}38`,
                fontSize: "0.71rem",
                fontWeight: 600,
                color: accent,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              {project.subtitle}
            </span>
            <span className="font-mono-num" style={{ fontSize: "0.74rem", color: "var(--text-secondary)" }}>
              {project.year}
            </span>
          </div>

          <h3 className="font-heading" style={{ fontWeight: 700, fontSize: "1.35rem", color: "var(--text-primary)", margin: "0 0 10px", lineHeight: 1.25 }}>
            {project.title}
          </h3>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.87rem", lineHeight: 1.7, margin: 0 }}>
            {project.longDescription}
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          {project.features.slice(0, 4).map((f) => (
            <div key={f} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <CheckCircle2 size={13} style={{ color: accent, flexShrink: 0 }} />
              <span style={{ color: "var(--text-secondary)", fontSize: "0.82rem" }}>{f}</span>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {project.tech.map((t) => (
            <span key={t} className="tech-tag">
              {t}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: "auto", paddingTop: 4 }}>
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
              style={{ padding: "10px 18px", fontSize: "0.83rem", background: accent, color: "#07080d" }}
              id={`${project.id}-live-demo`}
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
              style={{ padding: "10px 18px", fontSize: "0.83rem" }}
              id={`${project.id}-github`}
            >
              <Github size={14} />
              Source Code
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function CompactProjectCard({
  project,
  index,
  inView,
}: {
  project: Project;
  index: number;
  inView: boolean;
}) {
  const accent = project.accentColor || "#D4AF37";

  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{ delay: 0.1 + index * 0.06 }}
      className="bento-surface"
      style={{
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        transition: "all 0.3s cubic-bezier(0.22,1,0.36,1)",
        display: "flex",
        flexDirection: "column",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = `${accent}44`;
        el.style.transform = "translateY(-4px)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--border)";
        el.style.transform = "none";
      }}
    >
      <div style={{ height: 3, background: `linear-gradient(90deg, ${accent}, transparent)` }} />

      <div style={{ padding: "22px 22px 20px", display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
          <span
            style={{
              display: "inline-block",
              padding: "2px 9px",
              borderRadius: 999,
              background: `${accent}15`,
              border: `1px solid ${accent}30`,
              fontSize: "0.66rem",
              fontWeight: 600,
              color: accent,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            {project.subtitle}
          </span>
          <span className="font-mono-num" style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
            {project.year}
          </span>
        </div>

        <h3 className="font-heading" style={{ fontWeight: 700, fontSize: "1.06rem", color: "var(--text-primary)", margin: 0, lineHeight: 1.3 }}>
          {project.title}
        </h3>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.82rem", lineHeight: 1.6, margin: 0 }}>
          {project.description}
        </p>

        {project.metrics && project.metrics.length > 0 && (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {project.metrics.map((m) => (
              <span
                key={m.label}
                className="font-mono-num"
                style={{
                  fontSize: "0.7rem",
                  padding: "3px 8px",
                  borderRadius: 8,
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid var(--border)",
                  color: accent,
                }}
              >
                {m.label}: {m.value}
              </span>
            ))}
          </div>
        )}

        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} className="tech-tag">
              {t}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: "auto", paddingTop: 6 }}>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
              style={{ padding: "8px 14px", fontSize: "0.78rem", flex: 1, justifyContent: "center" }}
              id={`${project.id}-github-compact`}
            >
              <Github size={13} />
              GitHub
            </a>
          )}
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
              style={{ padding: "8px 14px", fontSize: "0.78rem", flex: 1, justifyContent: "center", background: accent, color: "#07080d" }}
              id={`${project.id}-demo-compact`}
            >
              <ExternalLink size={13} />
              Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
