"use client";

import Image from "next/image";
import { easeInOut, motion } from "framer-motion";

/* ── Framer Motion Variants ── */
const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: easeInOut },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: easeInOut, delay: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (d: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeInOut, delay: d },
  }),
};

const leafFloat = {
  animate: {
    y: [0, -8, 0],
    rotate: [0, 4, 0],
    transition: { duration: 4, repeat: Infinity, ease: easeInOut },
  },
};

export default function ShareFoodSection() {
  return (
    <section
      className="w-full relative overflow-hidden"
      style={{ background: "#f2ffe5" }}
    >
      {/* ── Mint leaf decoration — bottom right ── */}
      <motion.div
        animate={leafFloat.animate}
        className="absolute bottom-0 right-0 z-10 pointer-events-none"
        style={{ width: "clamp(60px, 10vw, 110px)" }}
      >
        {/* Replace with your actual mint leaf image */}
        <svg
          viewBox="0 0 110 110"
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
        >
          <ellipse
            cx="68" cy="75" rx="30" ry="44"
            fill="#4a9a28"
            transform="rotate(-30 68 75)"
          />
          <ellipse
            cx="74" cy="68" rx="24" ry="36"
            fill="#3d8a1e"
            opacity="0.7"
            transform="rotate(-15 74 68)"
          />
          <ellipse
            cx="55" cy="82" rx="22" ry="32"
            fill="#5aaa32"
            opacity="0.8"
            transform="rotate(-48 55 82)"
          />
          <line
            x1="68" y1="42" x2="74" y2="98"
            stroke="#2a6010"
            strokeWidth="2"
            opacity="0.55"
          />
        </svg>
      </motion.div>

      {/* ── Main content row ── */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-6 md:gap-80 px-6 sm:px-10 lg:px-14 py-8 md:py-10">

        {/* ── LEFT: Stacked images ── */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="relative flex-shrink-0 w-full md:w-auto"
          style={{ minWidth: 260, maxWidth: 340 }}
        >
          {/* Background/grill image — rounded rectangle */}
          <div
            className="relative overflow-hidden w-70 h-40  md:w-110 md:h-55 rounded-l-full rounded-r-4xl"
          
          >
            <Image
              src="https://images.unsplash.com/photo-1633436375795-12b3b339712f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Grilled food on barbecue"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 90vw, 300px"
              priority
            />
          </div>

          {/* Plate image — circular, overlapping bottom-right */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.25}
            className="absolute overflow-hidden w-42 h-42 -right-1 -bottom-1 md:w-62 md:h-62 md:-bottom-4 md:-right-60 "
            style={{
              
              borderRadius: "50%",
              border: "4px solid #dff0c0",
             
              /* push plate slightly outside the grill image */
            }}
          >
            <Image
              src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Healthy food plate"
              fill
              className="object-cover"
              sizes="145px"
            />
          </motion.div>
        </motion.div>

        {/* ── RIGHT: Text content ── */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex-1 min-w-0 text-left"
        >
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.1}
            className="font-extrabold leading-tight mb-3"
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "clamp(20px, 3.5vw, 32px)",
              color: "#1a1a1a",
            }}
          >
            Share Our Favorite<br />
            Food With Your<br />
            Friends
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.2}
            className="mb-6 leading-relaxed"
            style={{
              fontSize: "clamp(12px, 1.4vw, 14px)",
              color: "#4a5a3a",
              maxWidth: 340,
            }}
          >
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum standard 1500s.
          </motion.p>

          <motion.button
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.3}
            whileHover={{ scale: 1.04, background: "#2f5e22" }}
            whileTap={{ scale: 0.97 }}
            className="font-semibold text-white transition-colors duration-200"
            style={{
              background: "#3d7a2e",
              borderRadius: 8,
              padding: "11px 28px",
              fontSize: 14,
              border: "none",
              cursor: "pointer",
              letterSpacing: "0.01em",
            }}
          >
            Share Now
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}