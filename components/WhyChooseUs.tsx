"use client";

import { easeInOut, motion } from "framer-motion";

/* ─────────────────────────────────────────────
   ANIMATION VARIANTS
───────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (d: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeInOut, delay: d },
  }),
};

const cardVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  visible: (d: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: easeInOut, delay: d },
  }),
};

const leafFloat = {
  animate: {
    y: [0, -7, 0],
    rotate: [0, -5, 0],
    transition: { duration: 4.5, repeat: Infinity, ease: easeInOut },
  },
};

/* ─────────────────────────────────────────────
   ICONS  (pure SVG — no extra deps)
───────────────────────────────────────────── */
function HealthyFoodIcon() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="4" y="16" width="20" height="15" rx="2.5" stroke="#1a1a1a" strokeWidth="2" fill="none" />
      <path d="M4 21h20" stroke="#1a1a1a" strokeWidth="1.8" />
      <path d="M9 16v-3a5 5 0 0110 0v3" stroke="#1a1a1a" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="28" cy="11" r="6" fill="#1a1a1a" />
      <path d="M25.5 11l2 2 3.5-3.5" stroke="#c8e6a0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BestQualityIcon() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M18 30S5 22 5 13a7 7 0 0113-3.5A7 7 0 0131 13c0 9-13 17-13 17z"
        fill="#1a1a1a"
      />
      <path
        d="M11 17h3l2-3.5 2 7 2-3.5h3"
        stroke="#c8e6a0"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function FastDeliveryIcon() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="2" y="18" width="22" height="11" rx="2" stroke="#1a1a1a" strokeWidth="2" fill="none" />
      <path d="M24 22h4l4 4v3h-8V22z" stroke="#1a1a1a" strokeWidth="2" fill="none" strokeLinejoin="round" />
      <circle cx="8"  cy="30" r="2.8" fill="#1a1a1a" />
      <circle cx="22" cy="30" r="2.8" fill="#1a1a1a" />
      <circle cx="30" cy="30" r="2.8" fill="#1a1a1a" />
      <path d="M2 14h9"  stroke="#1a1a1a" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M5 10h7"  stroke="#1a1a1a" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M7  6h5"  stroke="#1a1a1a" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   MINT LEAF  (bottom-left decoration)
───────────────────────────────────────────── */
function MintLeaf() {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      height="100%"
    >
      <ellipse cx="58" cy="65" rx="30" ry="44" fill="#4a9a28" transform="rotate(30 58 65)" />
      <ellipse cx="50" cy="56" rx="24" ry="35" fill="#3d8a1e" opacity="0.7" transform="rotate(15 50 56)" />
      <ellipse cx="68" cy="76" rx="19" ry="28" fill="#5aaa32" opacity="0.8" transform="rotate(48 68 76)" />
      <line x1="58" y1="32" x2="50" y2="92" stroke="#2a6010" strokeWidth="2" opacity="0.5" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   FEATURE DATA
───────────────────────────────────────────── */
interface Feature {
  id: number;
  icon: React.ReactNode;
  title: string;
  desc: string;
}

const FEATURES: Feature[] = [
  {
    id: 1,
    icon: <HealthyFoodIcon />,
    title: "Serve Healthy Food",
    desc: "Lorem Ipsum is simply dummy text of the printing industry.",
  },
  {
    id: 2,
    icon: <BestQualityIcon />,
    title: "Best Quality",
    desc: "Lorem Ipsum is simply dummy text of the printing industry.",
  },
  {
    id: 3,
    icon: <FastDeliveryIcon />,
    title: "Fast Delivery",
    desc: "Lorem Ipsum is simply dummy text of the printing industry.",
  },
];

/* ─────────────────────────────────────────────
   FEATURE CARD
───────────────────────────────────────────── */
function FeatureCard({
  icon,
  title,
  desc,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  delay: number;
}) {
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      custom={delay}
      whileHover={{ y: -6, transition: { duration: 0.22 } }}
      className="flex flex-col gap-3 rounded-2xl p-6 cursor-default items-center text-center"
      style={{ background: "#c8e6a0" }}
    >
      {/* Icon row */}
      <div className="flex items-center justify-center w-10 h-10 text-center">
        {icon}
      </div>

      {/* Title */}
      <h3
        className="font-bold leading-snug text-xl md:text-2xl"
        style={{
          color: "#1a1a1a",
        }}
      >
        {title}
      </h3>

      {/* Description */}
      <p
        className="leading-relaxed text-sm md:text-lg"
        style={{
          
          color: "#3a4a2a",
        }}
      >
        {desc}
      </p>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   MAIN EXPORT
───────────────────────────────────────────── */
export default function WhyChooseUs() {
  return (
    <section
      className="w-full relative overflow-hidden"
      style={{ background: "#f2ffe5" }}
    >
      {/* Mint leaf — bottom left */}
      <motion.div
        animate={leafFloat.animate}
        className="absolute bottom-0 left-0 pointer-events-none z-10"
        style={{ width: "clamp(60px, 9vw, 100px)" }}
      >
        <MintLeaf />
      </motion.div>

      <div className="max-w-5xl mx-auto px-5 sm:px-10 lg:px-14 py-12 sm:py-16">

        {/* ── Heading ── */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
          className="text-center font-black uppercase mb-3"
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "clamp(22px, 4.5vw, 36px)",
            color: "#1a1a1a",
            letterSpacing: "0.06em",
          }}
        >
          Why Choose Us?
        </motion.h2>

        {/* ── Sub-heading ── */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0.1}
          className="text-center leading-relaxed mb-10"
          style={{
            fontSize: "clamp(12px, 1.5vw, 14px)",
            color: "#3a4a2a",
            maxWidth: 400,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </motion.p>

        {/* ── Feature Cards Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <FeatureCard
              key={f.id}
              icon={f.icon}
              title={f.title}
              desc={f.desc}
              delay={i * 0.12}
            />
          ))}
        </div>

      </div>
    </section>
  );
}