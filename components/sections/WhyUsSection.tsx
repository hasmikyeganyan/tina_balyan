"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles, Scissors, Gem, Eye, GraduationCap } from "lucide-react";
import { fadeUp, stagger, staggerSlow, viewportOnce } from "@/lib/animations";

const features = [
  {
    icon: Heart,
    title: "Bridal",
    description:
      "Timeless bridal looks crafted for your most important day — from soft romantic to full Hollywood glamour.",
    color: "from-blush to-champagne",
  },
  {
    icon: Sparkles,
    title: "Makeup",
    description:
      "Editorial and glam makeup for every occasion — events, photoshoots, and everyday luxury looks.",
    color: "from-champagne to-blush",
  },
  {
    icon: Scissors,
    title: "Hair",
    description:
      "Blowouts, updos, and styled looks that complement every makeup and personality perfectly.",
    color: "from-blush to-champagne",
  },
  {
    icon: Gem,
    title: "Nails",
    description:
      "Polished, refined nail artistry — from classic elegance to intricate designs that complete your look.",
    color: "from-champagne to-blush",
  },
  {
    icon: Eye,
    title: "Brows",
    description:
      "Precision brow shaping, lamination, and microblading to perfectly frame your face.",
    color: "from-blush to-champagne",
  },
  {
    icon: GraduationCap,
    title: "Makeup Courses",
    description:
      "Professional makeup courses available — learn the craft directly from Tina for all skill levels.",
    color: "from-champagne to-blush",
  },
];

export default function WhyUsSection() {
  return (
    <section
      id="why-us"
      className="relative py-16 md:py-24 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #F5EDD8 0%, #FAF7F2 100%)" }}
    >
      {/* BG orb */}
      <div
        className="absolute -bottom-20 -left-20 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(242,213,213,0.3) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col items-center text-center gap-5 mb-16"
        >
          <motion.div variants={fadeUp}>
            <span className="section-label">What We Do</span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-light text-soft-black"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Our{" "}
            <em className="gradient-text not-italic">Specialties</em>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-base text-taupe max-w-lg leading-relaxed"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            From bridal to brows — every service delivered with luxury precision
            and a personal touch.
          </motion.p>
        </motion.div>

        {/* 6 cards — 3 cols × 2 rows, no empty space */}
        <motion.div
          variants={staggerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                whileHover={{
                  y: -8,
                  boxShadow: "0 24px 60px rgba(196,149,106,0.18)",
                  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                }}
                className="glass-light rounded-2xl p-8 flex flex-col gap-5 relative overflow-hidden"
              >
                {/* Gradient bg blob */}
                <div
                  className={`absolute -top-10 -right-10 w-40 h-40 rounded-full blur-2xl bg-gradient-to-br ${feature.color} opacity-50`}
                />

                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-champagne to-blush shadow-sm">
                  <Icon size={22} className="text-rose-gold" />
                </div>

                <div>
                  <h3
                    className="text-xl font-display font-medium text-soft-black mb-2"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="text-sm text-taupe leading-relaxed"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex justify-center mt-16"
        >
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-primary shimmer"
          >
            Contact Us
          </button>
        </motion.div>
      </div>
    </section>
  );
}
