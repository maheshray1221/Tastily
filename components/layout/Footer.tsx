"use client";

import { useState } from "react";
import { easeIn, motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (d: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeIn, delay: d },
  }),
};

const LINKS = {
  Support: ["Faq", "Shipping & Returns", "Contact Us", "Our Partners"],
  Info: ["About Us", "Our Stores", "Size Guide", "Our Piercing Service"],
};

export default function TastilyFooter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const handleSubscribe = () => {
    if (!email.trim()) return;
    setDone(true);
    setEmail("");
    setTimeout(() => setDone(false), 3000);
  };

  return (
    <footer className="w-full" style={{ background: "#c8e6a0" }}>

      {/* ─── Newsletter Section ─── */}
      <div className="relative flex justify-center px-4 pt-2 pb-8">

        {/* Tomato — top left corner */}
        <motion.div
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 top-10 z-10"
          style={{ transform: "translate(-8px, -12px)", width: 80, height: 80 }}
        >
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" width="80" height="80">
            <ellipse cx="50" cy="62" rx="38" ry="34" fill="#e8392a" />
            <ellipse cx="38" cy="54" rx="8" ry="11" fill="#f04030" opacity="0.4" />
            <ellipse cx="63" cy="60" rx="5" ry="8" fill="#c0281a" opacity="0.35" />
            <path d="M50 30 C46 22,36 20,39 11 C43 9,49 16,50 20 C51 16,57 9,61 11 C64 20,54 22,50 30Z" fill="#4a9a28" />
            <path d="M50 30 C50 26,54 22,58 20" stroke="#3a7a1e" strokeWidth="1.5" fill="none" />
          </svg>
        </motion.div>

        {/* Newsletter pill card */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="none md:absolute right-100  -top-20 w-full text-center px-6 py-8 md:px-6 md:py-5 rounded-full"
          style={{
            background: "#4a7c3f",
            maxWidth: 620,
          }}
        >
          <motion.h2
            variants={fadeUp} initial="hidden" animate="visible" custom={0.1}
            className="text-white font-bold mb-2"
            style={{ fontFamily: "Georgia, serif", fontSize: "clamp(20px, 4vw, 28px)" }}
          >
            Get Special Discounts
          </motion.h2>

          <motion.p
            variants={fadeUp} initial="hidden" animate="visible" custom={0.2}
            className="mb-6 leading-relaxed"
            style={{ color: "rgba(255,255,255,0.82)", fontSize: 13 }}
          >
            Input email address and complete your subscription{" "}
            <br className="hidden sm:block" />
            to get our special offer
          </motion.p>

          {/* Email input row */}
          <motion.div
            variants={fadeUp} initial="hidden" animate="visible" custom={0.3}
            className="flex items-center mx-auto"
            style={{
              background: "#fff",
              borderRadius: 50,
              padding: "5px 5px 5px 16px",
              maxWidth: 420,
              gap: 8,
            }}
          >
            <input
              type="email"
              placeholder="info@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
              className="flex-1 min-w-0 bg-transparent outline-none text-gray-700 placeholder-gray-400"
              style={{ fontSize: 13, border: "none" }}
            />
            <button
              onClick={handleSubscribe}
              className="font-semibold text-white transition-all duration-200 active:scale-95"
              style={{
                background: "#4a7c3f",
                borderRadius: 50,
                padding: "9px 20px",
                fontSize: 13,
                border: "none",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              {done ? "✓ Done!" : "Subscribe"}
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* ─── Bottom Footer Grid ─── */}
      <div
        className="w-full px-6 sm:px-10 lg:px-16 pt-8 pb-6 mt-0 md:mt-20"
        style={{ background: "#c8e6a0" }}
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">

          {/* Brand */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0}
          >
            <p
              className="font-black leading-none mb-3"
              style={{ fontFamily: "Georgia, serif", fontSize: 34, color: "#1a1a1a" }}
            >
              Tastily
            </p>
            <p style={{ fontSize: 16, color: "#4a5a3a", lineHeight: 1.65, maxWidth: 180 }}>
              We will continue to provide the experience of Omotenashi, the Japanese mindset
            </p>
          </motion.div>

          {/* Support & Info */}
          {Object.entries(LINKS).map(([title, links], i) => (
            <motion.div
              key={title}
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={(i + 1) * 0.08}
            >
              <p className="font-bold mb-3" style={{ fontSize: 16, color: "#1a1a1a" }}>{title}</p>
              <ul className="space-y-2">
                {links.map((l) => (
                  <li key={l}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 3 }}
                      transition={{ duration: 0.18 }}
                      className="block transition-colors duration-200 hover:text-[#4a7c3f]"
                      style={{ fontSize: 13, color: "#3a4a2a", textDecoration: "none" }}
                    >
                      {l}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Contact */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0.28}
          >
            <p className="font-bold mb-3" style={{ fontSize: 14, color: "#1a1a1a" }}>Contact</p>
            <div className="space-y-2">
              <p style={{ fontSize: 13, color: "#3a4a2a", lineHeight: 1.6 }}>
                32 Wand Street, Kall Road<br />New York, USA
              </p>
              <motion.a
                href="mailto:info@example.com"
                whileHover={{ x: 3 }}
                transition={{ duration: 0.18 }}
                className="block hover:text-[#4a7c3f] transition-colors duration-200"
                style={{ fontSize: 13, color: "#3a4a2a", textDecoration: "none" }}
              >
                info@example.com
              </motion.a>
              <motion.a
                href="tel:+12445687856"
                whileHover={{ x: 3 }}
                transition={{ duration: 0.18 }}
                className="block hover:text-[#4a7c3f] transition-colors duration-200"
                style={{ fontSize: 13, color: "#3a4a2a", textDecoration: "none" }}
              >
                +124 4568 7856 22
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0.35}
          className="max-w-6xl mx-auto mt-8 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: "1px solid #b0cc88" }}
        >
          <span style={{ fontSize: 11, color: "#5a6a4a" }}>
            © {new Date().getFullYear()} Tastily. All rights reserved.
          </span>
          <div className="flex gap-4">
            {["Privacy Policy", "Terms of Use", "Cookie Settings"].map((t) => (
              <motion.a
                key={t}
                href="#"
                whileHover={{ color: "#4a7c3f" }}
                style={{ fontSize: 11, color: "#5a6a4a", textDecoration: "none" }}
              >
                {t}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}