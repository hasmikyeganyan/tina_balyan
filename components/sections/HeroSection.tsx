"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import { fadeUp, fadeLeft, fadeRight, stagger, viewportOnce } from "@/lib/animations";

const HERO_IMG = "/images/hero.jpg";
const HERO_BG  = "/images/hero1.jpg";

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY   = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const imgY  = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const handleScroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #FAF7F2 0%, #F5EDD8 40%, #F2D5D5 100%)" }}
    >
      {/* Faded bg image */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: bgY }}
      >
        <Image
          src={HERO_BG}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-10"
        />
      </motion.div>

      {/* Floating orbs */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ x: [0, 30, -20, 0], y: [0, -25, 15, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(242,213,213,0.6) 0%, transparent 70%)" }}
        />
        <motion.div
          animate={{ x: [0, -20, 30, 0], y: [0, 20, -30, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute bottom-1/3 right-1/4 w-64 h-64 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(196,149,106,0.25) 0%, transparent 70%)" }}
        />
        <motion.div
          animate={{ x: [0, 15, -10, 0], y: [0, -10, 20, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 6 }}
          className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full blur-2xl"
          style={{ background: "radial-gradient(circle, rgba(245,237,216,0.7) 0%, transparent 70%)" }}
        />
      </div>

      {/* Content */}
      <motion.div
        style={{ opacity: opacityFade }}
        className="relative z-10 max-w-7xl mx-auto px-6 w-full"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center pt-24 md:pt-0">

          {/* Left — Text */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            {/* Badge */}
            <motion.div variants={fadeUp}>
              <span className="section-label">
                <Sparkles size={11} />
                Premium Beauty Studio
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="text-[3.5rem] md:text-[5rem] lg:text-[6rem] leading-[0.92] font-display font-light text-soft-black"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Where
              <br />
              <em className="gradient-text not-italic font-medium">Beauty</em>
              <br />
              Meets Art
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeUp}
              className="text-base md:text-lg text-taupe leading-relaxed max-w-md"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Hollywood-caliber glam, Armenian elegance. Tina Balyan Beauty Club
              transforms every appointment into a luxury experience.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mt-2">
              <button
                onClick={() => handleScroll("#contact")}
                className="btn-primary shimmer"
              >
                Contact Us
              </button>
              <button
                onClick={() => handleScroll("#services")}
                className="btn-outline"
              >
                Explore Services
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              className="flex gap-8 mt-4 pt-6 border-t border-rose-gold/15"
            >
              {[
                { num: "7+", label: "Years of Excellence" },
                { num: "2K+", label: "Happy Clients" },
                { num: "500+", label: "Bridal Looks" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    className="text-2xl font-display font-medium gradient-text"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {stat.num}
                  </div>
                  <div
                    className="text-xs text-taupe tracking-wide mt-0.5"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Image */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            animate="visible"
            className="relative flex justify-center md:justify-end"
          >
            <motion.div
              style={{ y: imgY }}
              className="relative w-full max-w-sm md:max-w-none md:w-[420px] aspect-[3/4]"
            >
              {/* Decorative ring */}
              <div className="absolute -inset-4 rounded-[2rem] border border-rose-gold/20 animate-glow" />

              {/* Main image */}
              <div className="relative w-full h-full rounded-[1.75rem] overflow-hidden shadow-[0_30px_80px_rgba(196,149,106,0.2)]">
                <Image
                  src={HERO_IMG}
                  alt="Tina Balyan Beauty Club"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-cover object-top"
                />
                {/* Warm overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(196,149,106,0.15) 0%, transparent 50%)",
                  }}
                />
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-6 top-1/3 glass rounded-2xl px-4 py-3 shadow-[0_8px_32px_rgba(196,149,106,0.2)]"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-rose-gold animate-pulse" />
                  <span
                    className="text-xs font-500 text-soft-black whitespace-nowrap"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Hollywood&apos;s Finest
                  </span>
                </div>
              </motion.div>

              {/* Bottom card */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -right-4 -bottom-4 glass rounded-2xl px-5 py-4 shadow-[0_8px_32px_rgba(196,149,106,0.15)]"
              >
                <div
                  className="text-[0.6rem] tracking-widest uppercase text-taupe mb-1"
                  style={{ fontFamily: "var(--font-sans)", letterSpacing: "0.2em" }}
                >
                  Since
                </div>
                <div
                  className="text-2xl font-display font-light text-soft-black"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  2018
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span
          className="text-[0.6rem] tracking-[0.3em] uppercase text-taupe"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={16} className="text-rose-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
