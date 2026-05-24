"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, fadeLeft, fadeRight, stagger, viewportOnce } from "@/lib/animations";

const ABOUT_IMG = "/images/tina_balyan_1732694803_3510420904121716554_722193433.jpg";

const stats = [
  { num: "7+", label: "Years of Artistry" },
  { num: "2,000+", label: "Looks Created" },
  { num: "500+", label: "Bridal Clients" },
  { num: "100%", label: "Satisfaction" },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-16 md:py-24 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #FAF7F2 0%, #F5EDD8 100%)" }}
    >
      {/* Background orb */}
      <div
        className="absolute top-1/2 -translate-y-1/2 -right-40 w-[600px] h-[600px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(242,213,213,0.35) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Image column */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative order-2 md:order-1"
          >
            {/* Decorative frame */}
            <div
              className="absolute -top-6 -left-6 w-full h-full rounded-[2rem] border border-rose-gold/20"
              aria-hidden
            />
            {/* Image */}
            <div className="relative w-full aspect-[4/5] rounded-[1.75rem] overflow-hidden shadow-[0_40px_100px_rgba(196,149,106,0.18)]">
              <Image
                src={ABOUT_IMG}
                alt="Tina Balyan — founder and lead artist"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(28,20,18,0.25) 0%, transparent 50%)",
                }}
              />
            </div>

            {/* Floating accent card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-6 bottom-12 glass rounded-2xl px-5 py-4 shadow-[0_12px_40px_rgba(196,149,106,0.18)]"
            >
              <div
                className="text-[0.6rem] tracking-widest uppercase text-rose-gold mb-1"
                style={{ fontFamily: "var(--font-sans)", letterSpacing: "0.2em" }}
              >
                Lead Artist
              </div>
              <div
                className="text-lg font-display font-medium text-soft-black"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Tina Balyan
              </div>
              <div
                className="text-xs text-taupe mt-0.5"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Founder & Creative Director
              </div>
            </motion.div>
          </motion.div>

          {/* Text column */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col gap-6 order-1 md:order-2"
          >
            <motion.div variants={fadeUp}>
              <span className="section-label">Our Story</span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-light leading-tight text-soft-black"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Beauty Crafted
              <br />
              with{" "}
              <em className="gradient-text not-italic">Intention</em>
            </motion.h2>

            {/* Quote */}
            <motion.blockquote
              variants={fadeUp}
              className="relative pl-6 border-l-2 border-rose-gold/40 my-2"
            >
              <p
                className="text-xl md:text-2xl font-display italic font-light text-charcoal leading-relaxed"
                style={{ fontFamily: "var(--font-display)" }}
              >
                &ldquo;Every woman deserves to feel like the most beautiful
                version of herself.&rdquo;
              </p>
            </motion.blockquote>

            <motion.p
              variants={fadeUp}
              className="text-base text-taupe leading-relaxed"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Tina Balyan Beauty Club was born from a passion for the
              transformative power of beauty. Rooted in Armenian artistry and
              inspired by Hollywood glamour, we blend precision technique with
              genuine care to create looks that empower, elevate, and endure.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="text-base text-taupe leading-relaxed"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              From intimate bridal preparations to editorial glam, every service
              is delivered with our signature attention to detail — because you
              deserve nothing less than extraordinary.
            </motion.p>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              className="grid grid-cols-2 gap-4 mt-4 pt-6 border-t border-rose-gold/15"
            >
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span
                    className="text-3xl font-display font-light gradient-text"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {s.num}
                  </span>
                  <span
                    className="text-xs text-taupe tracking-wide"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
