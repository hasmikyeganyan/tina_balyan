"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";

const testimonials = [
  {
    name: "Armine K.",
    role: "Bride",
    text: "Tina made me feel like a princess on my wedding day. The makeup lasted all night through tears and dancing — absolutely flawless. I've never felt more beautiful in my life.",
    rating: 5,
  },
  {
    name: "Lilit S.",
    role: "Photoshoot Client",
    text: "I've worked with many makeup artists but Tina is in a league of her own. She understood my vision instantly and executed it beyond what I imagined. Pure artistry.",
    rating: 5,
  },
  {
    name: "Nairi M.",
    role: "Regular Client",
    text: "I've been coming to Tina Balyan Beauty Club for two years. It's my sanctuary — the atmosphere is gorgeous, the results are always stunning, and Tina genuinely cares about her clients.",
    rating: 5,
  },
  {
    name: "Diana V.",
    role: "Event Makeup",
    text: "Booked Tina for my sister's engagement party and she was absolutely incredible. Professional, warm, and the results were show-stopping. We'll never go anywhere else.",
    rating: 5,
  },
  {
    name: "Karine H.",
    role: "Bridal Party",
    text: "Tina did makeup for my entire bridal party — 6 people — and every single look was perfect and unique. She has a gift for enhancing each person's natural beauty.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section
      className="relative py-16 md:py-24 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #FAF7F2 0%, #F2D5D5 50%, #FAF7F2 100%)" }}
    >
      {/* BG orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(245,237,216,0.6) 0%, transparent 70%)" }}
      />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col items-center text-center gap-5 mb-16"
        >
          <motion.div variants={fadeUp}>
            <span className="section-label">Kind Words</span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-light text-soft-black"
            style={{ fontFamily: "var(--font-display)" }}
          >
            What Our{" "}
            <em className="gradient-text not-italic">Clients</em>{" "}
            Say
          </motion.h2>
        </motion.div>

        {/* Testimonial card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -24, scale: 0.97 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-3xl p-10 md:p-14 flex flex-col items-center text-center gap-6 shadow-[0_20px_60px_rgba(196,149,106,0.12)]"
            >
              {/* Quote icon */}
              <div className="w-12 h-12 rounded-full bg-champagne flex items-center justify-center">
                <Quote size={20} className="text-rose-gold" />
              </div>

              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star key={i} size={14} className="text-rose-gold fill-rose-gold" />
                ))}
              </div>

              {/* Quote text */}
              <blockquote
                className="text-xl md:text-2xl font-display font-light italic text-charcoal leading-relaxed max-w-2xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                &ldquo;{testimonials[current].text}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex flex-col items-center gap-1">
                <div className="w-10 h-0.5 bg-rose-gold/30 mb-2" />
                <span
                  className="font-display font-medium text-soft-black text-lg"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {testimonials[current].name}
                </span>
                <span
                  className="text-xs tracking-widest uppercase text-taupe"
                  style={{ fontFamily: "var(--font-sans)", letterSpacing: "0.15em" }}
                >
                  {testimonials[current].role}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2.5 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Testimonial ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-400 ${
                  i === current
                    ? "w-8 bg-rose-gold"
                    : "w-1.5 bg-taupe-light hover:bg-rose-gold/50"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
