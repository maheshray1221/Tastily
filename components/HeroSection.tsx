"use client";

import Image from "next/image";
import { easeIn, easeInOut, motion } from "framer-motion";

/* ─────────────────────────────────────────────
   ANIMATION VARIANTS
───────────────────────────────────────────── */
const fadeLeft = {
  hidden: { opacity: 0, x: -36 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: easeIn },
  },
};
const fadeRight = {
  hidden: { opacity: 0, x: 36 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: easeIn, delay: 0.1 },
  },
};
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (d: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeIn, delay: d },
  }),
};
const leafFloat = {
  animate: {
    y: [0, -8, 0],
    rotate: [0, 4, 0],
    transition: { duration: 5, repeat: Infinity, ease: easeInOut },
  },
};
const tomatoFloat = {
  animate: {
    y: [0, 6, 0],
    rotate: [0, -4, 0],
    transition: { duration: 4, repeat: Infinity, ease: easeInOut },
  },
};

/* ─────────────────────────────────────────────
   FOOD CHIP
───────────────────────────────────────────── */
function FoodChip({
  image,
  name,
  price,
  delay,
}: {
  image: string;
  name: string;
  price: string;
  delay: number;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={delay}
      className="flex items-center gap-3"
    >
      {/* Circle food image */}
      <div
        className="relative flex-shrink-0 overflow-hidden"
        style={{
          width: 52,
          height: 52,
          borderRadius: "50%",
          background: "#e8d0a0",
        }}
      >
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
          sizes="52px"
        />
      </div>

      {/* Name + price + underline */}
      <div className="flex flex-col">
        <span
          className="font-semibold"
          style={{ fontSize: 13, color: "#1a1a1a" }}
        >
          {name}
        </span>
        <span style={{ fontSize: 12, color: "#3a4a2a" }}>{price}</span>
        <div
          className="mt-1 rounded-full"
          style={{ height: 2, width: "100%", background: "#b0cc80" }}
        />
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   HERO SECTION
───────────────────────────────────────────── */
export default function HeroSection() {
  return (
    <section
      className="w-full relative overflow-hidden"
      style={{ background: "#f2ffe5" }}
    >
      {/* ── Mint leaves — top left ── */}
      <motion.div
        animate={leafFloat.animate}
        className="absolute top-0 left-0 pointer-events-none z-10"
        style={{ width: "clamp(70px, 11vw, 120px)" }}
      >
        <svg
          viewBox="0 0 120 130"
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
        >
          <ellipse
            cx="72"
            cy="78"
            rx="34"
            ry="50"
            fill="#4a9a28"
            transform="rotate(-25 72 78)"
          />
          <ellipse
            cx="82"
            cy="62"
            rx="26"
            ry="38"
            fill="#3d8a1e"
            opacity="0.7"
            transform="rotate(-10 82 62)"
          />
          <ellipse
            cx="55"
            cy="90"
            rx="22"
            ry="32"
            fill="#5aaa32"
            opacity="0.8"
            transform="rotate(-42 55 90)"
          />
          <line
            x1="72"
            y1="30"
            x2="78"
            y2="110"
            stroke="#2a6010"
            strokeWidth="2"
            opacity="0.45"
          />
        </svg>
      </motion.div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-6 px-5 sm:px-10 lg:px-14 py-12 md:py-16 lg:py-20">
        {/* ── LEFT: Text content ── */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          animate="visible"
          className="flex-1 min-w-0 z-10"
        >
          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="font-black italic leading-tight mb-4"
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "clamp(26px, 4.5vw, 48px)",
              color: "#1a1a1a",
            }}
          >
            People who Love to
            <br />
            Eat are always best
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
            className="leading-relaxed mb-6"
            style={{
              
              fontSize: "clamp(12px, 1.4vw, 14px)",
              color: "#3a4a2a",
              maxWidth: 380,
            }}
          >
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry&apos;s standard dummy
            text ever since the 1500s.
          </motion.p>

          {/* Search / Location bar */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
            className="flex items-center mb-8 overflow-hidden"
            style={{
              background: "#fff",
              borderRadius: 10,
              border: "1px solid #c0c0c0",
              maxWidth: 320,
            }}
          >
            <div
              className="flex items-center gap-2 flex-1 px-4 py-3"
              style={{ color: "#888", fontSize: 13 }}
            >
              {/* Pin icon */}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#888"
                strokeWidth="2"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
              Location
            </div>
            <motion.button
              whileHover={{ background: "#2f5018" }}
              whileTap={{ scale: 0.97 }}
              className="font-semibold text-white transition-colors duration-200"
              style={{
                background: "#3a6a22",
                border: "none",
                padding: "11px 22px",
                fontSize: 13,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              Find Now
            </motion.button>
          </motion.div>

          {/* Food chips */}
          <div className="flex flex-wrap gap-6 sm:gap-10">
            <FoodChip
              image="https://plus.unsplash.com/premium_photo-1683619761492-639240d29bb5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              name="Burger"
              price="$10.25"
              delay={0.3}
            />
            <FoodChip
              image="https://plus.unsplash.com/premium_photo-1673439304183-8840bd0dc1bf?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              name="Pizza"
              price="$20.25"
              delay={0.4}
            />
          </div>
        </motion.div>

        {/* ── RIGHT: Pizza + tomato ── */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          animate="visible"
          className="flex-shrink-0 relative"
          style={{
            width: "clamp(240px, 42vw, 420px)",
            height: "clamp(240px, 42vw, 420px)",
          }}
        >
          {/* Pizza — circular */}
          <div
            className="relative overflow-hidden w-full h-full"
            style={{ borderRadius: "50%" }}
          >
            <Image
              src="https://plus.unsplash.com/premium_photo-1673439304183-8840bd0dc1bf?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Delicious pizza"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 80vw, 420px"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
