"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles, Scissors, Eye, Flower, GraduationCap } from "lucide-react";
import { fadeUp, stagger, staggerSlow, viewportOnce } from "@/lib/animations";

const services = [
  {
    icon: Heart,
    title: "Bridal Makeup",
    description:
      "Your most important day deserves perfection. We craft timeless bridal looks that photograph beautifully and last from ceremony to celebration.",
    tag: "Most Requested",
  },
  {
    icon: Sparkles,
    title: "Glam Makeup",
    description:
      "Editorial-level glamour for events, photoshoots, and special occasions. Bold, radiant, and uniquely you.",
    tag: null,
  },
  {
    icon: Scissors,
    title: "Hair Styling",
    description:
      "From sleek blowouts to intricate updos — our hair artists sculpt styles that complement every look and personality.",
    tag: null,
  },
  {
    icon: Eye,
    title: "Brows & Lashes",
    description:
      "Perfectly shaped brows and lush lashes that frame your eyes with precision. Microblading, lamination, and lash extensions available.",
    tag: "Popular",
  },
  {
    icon: Flower,
    title: "Beauty Treatments",
    description:
      "Indulge in luxurious skin and beauty rituals designed to nourish, refresh, and restore your natural radiance.",
    tag: null,
  },
  {
    icon: GraduationCap,
    title: "Artist Academy",
    description:
      "Learn the craft from Tina herself. Private masterclasses and professional courses in makeup artistry for all skill levels.",
    tag: "New",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-16 md:py-24 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #F5EDD8 0%, #FAF7F2 100%)" }}
    >
      {/* Background decoration */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-3xl pointer-events-none opacity-60"
        style={{ background: "radial-gradient(circle, rgba(242,213,213,0.4) 0%, transparent 70%)" }}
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
            <span className="section-label">What We Offer</span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-light text-soft-black"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Our <em className="gradient-text not-italic">Services</em>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-base text-taupe max-w-xl leading-relaxed"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Every service is a bespoke experience — tailored to your features,
            your style, and your vision.
          </motion.p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={staggerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={fadeUp}
                whileHover={{ y: -6, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
                className="service-card-glow glass rounded-2xl p-8 flex flex-col gap-4 cursor-default group relative overflow-hidden"
              >
                {/* Subtle inner glow on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse at top left, rgba(196,149,106,0.08) 0%, transparent 60%)",
                  }}
                />

                {/* Tag */}
                {service.tag && (
                  <span
                    className="absolute top-5 right-5 text-[0.6rem] tracking-widest uppercase bg-blush text-rose-gold px-2.5 py-1 rounded-full"
                    style={{ fontFamily: "var(--font-sans)", letterSpacing: "0.15em" }}
                  >
                    {service.tag}
                  </span>
                )}

                {/* Icon */}
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-champagne group-hover:bg-blush transition-colors duration-400">
                  <Icon size={20} className="text-rose-gold" />
                </div>

                {/* Text */}
                <h3
                  className="text-xl font-display font-medium text-soft-black group-hover:text-rose-dark transition-colors duration-300"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-sm text-taupe leading-relaxed"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {service.description}
                </p>

                {/* Bottom line */}
                <div className="mt-auto pt-4 border-t border-rose-gold/10">
                  <button
                    onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                    className="text-[0.7rem] tracking-widest uppercase text-rose-gold hover:text-rose-dark transition-colors duration-300 font-500"
                    style={{ fontFamily: "var(--font-sans)", letterSpacing: "0.15em" }}
                  >
                    Contact Us →
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
