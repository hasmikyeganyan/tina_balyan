"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock } from "lucide-react";
import { fadeUp, fadeLeft, fadeRight, stagger, viewportOnce } from "@/lib/animations";

function InstagramIcon({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}

type IconComponent = React.ComponentType<{ size?: number; className?: string }>;

const contactInfo: { icon: IconComponent; label: string; value: string; href: string | null }[] = [
  {
    icon: InstagramIcon,
    label: "Instagram",
    value: "@tinabalyan_beautyclub",
    href: "https://www.instagram.com/tinabalyan_beautyclub/",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (818) 434-8910",
    href: "tel:+18184348910",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "901 S Glendale Ave, Glendale, CA 91205",
    href: null,
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Sat: 9am – 7pm\nSun: By Appointment",
    href: null,
  },
];

export default function BookingSection() {
  return (
    <section
      id="contact"
      className="relative py-16 md:py-24 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #FAF7F2 0%, #F5EDD8 100%)" }}
    >
      {/* Background orbs */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(242,213,213,0.4) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(196,149,106,0.15) 0%, transparent 70%)" }}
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
            <span className="section-label">Find Us</span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-light text-soft-black"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Visit Our{" "}
            <em className="gradient-text not-italic">Studio</em>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-base text-taupe max-w-md leading-relaxed"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Located in Glendale, California — reach out via Instagram or phone
            to schedule your appointment.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* Google Map */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <div className="rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(196,149,106,0.15)] border border-rose-gold/15 h-[420px] md:h-[520px]">
              <iframe
                title="Tina Balyan Beauty Club location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3301.8!2d-118.2551!3d34.1404!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c11d2f3b3c3b%3A0x1!2s901+S+Glendale+Ave%2C+Glendale%2C+CA+91205!5e0!3m2!1sen!2sus!4v1716580000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "saturate(0.8) sepia(0.12)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Contact info */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col gap-5"
          >
            {contactInfo.map((info) => {
              const Icon = info.icon;
              const content = (
                <div
                  key={info.label}
                  className="glass-light rounded-2xl p-6 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-champagne flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-rose-gold" />
                  </div>
                  <div>
                    <div
                      className="text-[0.65rem] tracking-widest uppercase text-taupe mb-1"
                      style={{ fontFamily: "var(--font-sans)", letterSpacing: "0.18em" }}
                    >
                      {info.label}
                    </div>
                    <div
                      className="text-sm font-medium text-soft-black whitespace-pre-line leading-relaxed"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {info.value}
                    </div>
                  </div>
                </div>
              );

              return info.href ? (
                <a
                  key={info.label}
                  href={info.href}
                  target={info.href.startsWith("http") ? "_blank" : undefined}
                  rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="block hover:scale-[1.01] transition-transform duration-300"
                >
                  {content}
                </a>
              ) : (
                <div key={info.label}>{content}</div>
              );
            })}

            {/* Instagram follow CTA */}
            <div className="glass rounded-2xl p-6 flex flex-col gap-3 border border-rose-gold/20">
              <p
                className="text-sm text-taupe leading-relaxed"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Book via Instagram DM or call us — we&apos;d love to hear from you.
              </p>
              <a
                href="https://www.instagram.com/tinabalyan_beautyclub/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center justify-center gap-2 !py-3"
              >
                <InstagramIcon size={16} />
                Message on Instagram
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
