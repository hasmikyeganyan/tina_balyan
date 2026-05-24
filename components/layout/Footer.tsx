"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

function InstagramIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}
import { fadeUp, viewportOnce } from "@/lib/animations";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-champagne border-t border-rose-gold/15">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col md:flex-row items-center justify-between gap-10"
        >
          {/* Logo */}
          <div className="flex flex-col items-center md:items-start">
            <span
              className="text-2xl font-600 text-soft-black"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Tina Balyan
            </span>
            <span
              className="text-[0.6rem] tracking-[0.25em] uppercase text-rose-gold mt-0.5"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Beauty Club
            </span>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap justify-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="text-[0.7rem] tracking-widest uppercase text-taupe hover:text-rose-gold transition-colors duration-300"
                style={{ fontFamily: "var(--font-sans)", letterSpacing: "0.18em" }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/tinabalyan_beautyclub/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-rose-gold/30 flex items-center justify-center text-taupe hover:text-rose-gold hover:border-rose-gold transition-all duration-300"
              aria-label="Instagram"
            >
              <InstagramIcon size={15} />
            </a>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="mt-12 pt-8 border-t border-rose-gold/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-xs text-taupe text-center"
            style={{ fontFamily: "var(--font-sans)", letterSpacing: "0.05em" }}
          >
            © {new Date().getFullYear()} Tina Balyan Beauty Club. All rights reserved.
          </p>
          <a
            href="https://hayashat.com/business/tina-balyan-beauty-club-biz-49875"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-rose-gold/30 bg-champagne/60 text-xs text-rose-gold hover:bg-rose-gold hover:text-warm-white hover:border-rose-gold transition-all duration-300"
            style={{ fontFamily: "var(--font-sans)", letterSpacing: "0.05em" }}
          >
            <Heart size={11} className="fill-current" />
            Listed on Hayashat
          </a>
        </div>
      </div>
    </footer>
  );
}
