"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Github, Linkedin, MapPin, ArrowRight, Copy, CheckCheck, Send } from "lucide-react";
import { META } from "@/data/meta";
import { staggerContainer, fadeUp, slideInLeft, slideInRight } from "@/lib/motion";

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(META.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      id="contact-copy-email"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "8px 16px",
        borderRadius: 8,
        background: "var(--accent-muted)",
        border: "1px solid rgba(212,175,55,0.22)",
        color: "var(--accent)",
        cursor: "pointer",
        fontSize: "0.82rem",
        fontWeight: 500,
        transition: "all 0.2s",
      }}
      aria-label="Copy email address"
    >
      {copied ? <CheckCheck size={13} /> : <Copy size={13} />}
      {copied ? "Copied!" : "Copy Email"}
    </button>
  );
}

const CONTACT_INFO = [
  {
    id: "email",
    icon: Mail,
    label: "Email",
    value: META.email,
    href: `mailto:${META.email}`,
    color: "#D4AF37",
  },
  {
    id: "github",
    icon: Github,
    label: "GitHub",
    value: "github.com/BassemRamdan",
    href: META.githubUser,
    color: "#38BDF8",
  },
  {
    id: "linkedin",
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/bassem-ramadan-",
    href: META.linkedin,
    color: "#0A66C2",
  },
  {
    id: "location",
    icon: MapPin,
    label: "Location",
    value: META.location,
    href: "https://maps.google.com/?q=Alexandria,Egypt",
    color: "#34D399",
  },
];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      ref={ref}
      className="section-padding"
      style={{ background: "transparent", position: "relative", overflow: "hidden" }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: "-20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "80vw",
          height: "60vh",
          background: "radial-gradient(ellipse, rgba(212,175,55,0.04) 0%, transparent 70%)",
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
            Get in Touch
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-heading" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, letterSpacing: "-0.02em", color: "var(--text-primary)", margin: "0 0 16px" }}>
            Let&apos;s <span className="gradient-text">Connect</span>
          </motion.h2>
          <motion.p variants={fadeUp} style={{ color: "var(--text-secondary)", fontSize: "1rem", maxWidth: 520, margin: "0 auto 20px" }}>
            Open to Machine Learning &amp; AI Engineering internships, research collaborations, and full-stack AI systems work.
          </motion.p>
          <motion.div variants={fadeUp} className="ink-divider" style={{ margin: "0 auto" }} />
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44, alignItems: "start" }} className="contact-grid">
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            style={{ display: "flex", flexDirection: "column", gap: 14 }}
          >
            {CONTACT_INFO.map(({ id, icon: Icon, label, value, href, color }, i) => (
              <motion.a
                key={id}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                id={`contact-${id}`}
                initial={{ opacity: 0, x: -24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.08 + i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="bento-surface"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  padding: "18px 22px",
                  borderRadius: "var(--radius-md)",
                  textDecoration: "none",
                  transition: "all 0.25s",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = `${color}48`;
                  el.style.transform = "translateX(6px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "var(--border)";
                  el.style.transform = "none";
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: `${color}14`,
                    border: `1px solid ${color}28`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color,
                    flexShrink: 0,
                  }}
                >
                  <Icon size={18} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.73rem", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 2 }}>
                    {label}
                  </p>
                  <p style={{ color: "var(--text-primary)", fontSize: "0.9rem", margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {value}
                  </p>
                </div>
                <ArrowRight size={14} style={{ color: "var(--text-secondary)", flexShrink: 0 }} />
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <div
              className="bento-surface"
              style={{
                borderRadius: "var(--radius-xl)",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <div style={{ height: 3, background: "linear-gradient(90deg, var(--accent), var(--accent-cyan), transparent)" }} />

              <div style={{ padding: "36px 36px 32px" }}>
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    background: "var(--accent-muted)",
                    border: "1px solid rgba(212,175,55,0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--accent)",
                    marginBottom: 22,
                  }}
                >
                  <Send size={22} />
                </div>

                <h3 className="font-heading" style={{ fontWeight: 700, fontSize: "1.35rem", color: "var(--text-primary)", margin: "0 0 12px", lineHeight: 1.3 }}>
                  Ready to collaborate?
                </h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.75, marginBottom: 26 }}>
                  Whether you&apos;re hiring for ML engineering internships, building an NLP/CV system, or need reliable full-stack AI tooling — I&apos;d love to hear from you and I&apos;ll reply promptly.
                </p>

                <div style={{ marginBottom: 20 }}>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.73rem", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 }}>
                    Direct Email
                  </p>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "12px 16px",
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      borderRadius: 10,
                      gap: 12,
                      flexWrap: "wrap",
                    }}
                  >
                    <span className="font-mono-num" style={{ color: "var(--text-primary)", fontSize: "0.88rem" }}>
                      {META.email}
                    </span>
                    <CopyEmail />
                  </div>
                </div>

                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <a
                    href={`mailto:${META.email}`}
                    id="contact-email-cta"
                    className="btn btn-primary"
                    style={{ flex: 1, justifyContent: "center", padding: "12px 20px" }}
                  >
                    <Mail size={15} />
                    Send Email
                  </a>
                  <a
                    href={META.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    id="contact-linkedin-cta"
                    className="btn btn-outline"
                    style={{ flex: 1, justifyContent: "center", padding: "12px 20px" }}
                  >
                    <Linkedin size={15} />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "14px 20px",
                background: "rgba(52,211,153,0.08)",
                border: "1px solid rgba(52,211,153,0.22)",
                borderRadius: "var(--radius-md)",
                marginTop: 14,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#34D399",
                  animation: "pulse-glow 2s ease-in-out infinite",
                }}
              />
              <span style={{ color: "#34D399", fontWeight: 600, fontSize: "0.85rem" }}>
                Currently available
              </span>
              <span style={{ color: "var(--text-secondary)", fontSize: "0.84rem" }}>
                · ML / AI Internships, Part-Time &amp; Remote
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
