"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, easeInOut } from "framer-motion";

/* ─────────────────────────────────────────────
   TYPES
───────────────────────────────────────────── */
type Category =
  | "All"
  | "Bread"
  | "Sandwich"
  | "Tuna Steak"
  | "Cupcake"
  | "Other";

interface FoodItem {
  id: number;
  name: string;
  price: string;
  image: string; // path under /public
  category: Category;
  featured?: boolean;
}

/* ─────────────────────────────────────────────
   DATA  — swap image paths to your actual assets
───────────────────────────────────────────── */
const CATEGORIES: Category[] = [
  "All",
  "Bread",
  "Sandwich",
  "Tuna Steak",
  "Cupcake",
  "Other",
];

const FOOD_ITEMS: FoodItem[] = [
  {
    id: 1,
    name: "Grilled food",
    price: "$20.00",
    image:
      "https://images.unsplash.com/photo-1630431341973-02e1b662ec35?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Other",
  },
  {
    id: 2,
    name: "Delicious food",
    price: "$20.00",
    image:
      "https://images.unsplash.com/photo-1638368593249-7cadb261e8b3?q=80&w=691&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "All",
    featured: true,
  },
  {
    id: 3,
    name: "Cooked dish",
    price: "$20.00",
    image:
      "https://plus.unsplash.com/premium_photo-1675864532835-6e47099cca6f?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Tuna Steak",
  },
];

/* ─────────────────────────────────────────────
   ANIMATION VARIANTS
───────────────────────────────────────────── */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: easeInOut },
  },
  exit: { opacity: 0, y: -16, scale: 0.95, transition: { duration: 0.25 } },
};

const titleVariants = {
  hidden: { opacity: 0, y: -18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeInOut },
  },
};

const leafFloat = {
  animate: {
    y: [0, -8, 0],
    rotate: [0, 5, 0],
    transition: { duration: 4.5, repeat: Infinity, ease: easeInOut },
  },
};

/* ─────────────────────────────────────────────
   MINT LEAF SVG (top-left decoration)
───────────────────────────────────────────── */
function MintLeaf() {
  return (
    <svg
      viewBox="0 0 110 110"
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      height="100%"
    >
      <ellipse
        cx="68"
        cy="72"
        rx="30"
        ry="44"
        fill="#4a9a28"
        transform="rotate(-30 68 72)"
      />
      <ellipse
        cx="74"
        cy="62"
        rx="24"
        ry="36"
        fill="#3d8a1e"
        opacity="0.7"
        transform="rotate(-15 74 62)"
      />
      <ellipse
        cx="50"
        cy="80"
        rx="20"
        ry="30"
        fill="#5aaa32"
        opacity="0.8"
        transform="rotate(-50 50 80)"
      />
      <line
        x1="68"
        y1="34"
        x2="74"
        y2="100"
        stroke="#2a6010"
        strokeWidth="2"
        opacity="0.5"
      />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   PLAIN CARD (left / right side items)
───────────────────────────────────────────── */
function PlainCard({ item }: { item: FoodItem }) {
  return (
    <motion.div
      variants={cardVariants}
      layout
      className="flex flex-col items-center gap-2 cursor-pointer group"
    >
      {/* Circle image */}
      <div
        className="relative overflow-hidden bg-white flex-shrink-0"
        style={{
          width: "clamp(110px, 18vw, 150px)",
          height: "clamp(110px, 18vw, 150px)",
          borderRadius: "50%",
        }}
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="150px"
        />
      </div>
      <p
        className="font-medium text-sm text-center"
        style={{ color: "#1a1a1a" }}
      >
        {item.name}
      </p>
      <p
        className="text-sm text-center font-semibold"
        style={{ color: "#1a1a1a" }}
      >
        {item.price}
      </p>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   FEATURED CARD (centre, dark green bg)
───────────────────────────────────────────── */
function FeaturedCard({ item }: { item: FoodItem }) {
  return (
    <motion.div
      variants={cardVariants}
      layout
      className="flex flex-col items-center cursor-pointer group"
      style={{
        background: "#4a7c2e",
        borderRadius: 16,
        padding: "18px 24px 22px",
        minWidth: 190,
      }}
    >
      {/* Circle image — slightly larger */}
      <div
        className="relative overflow-hidden bg-white mb-3 flex-shrink-0"
        style={{
          width: "clamp(130px, 22vw, 175px)",
          height: "clamp(130px, 22vw, 175px)",
          borderRadius: "50%",
        }}
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="175px"
        />
      </div>
      <p className="font-semibold text-sm text-center text-white">
        {item.name}
      </p>
      <p className="text-sm text-center text-white font-semibold mt-0.5">
        {item.price}
      </p>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   MAIN SECTION
───────────────────────────────────────────── */
export default function RegularFoodSection() {
  const [active, setActive] = useState<Category>("All");

  const filtered = FOOD_ITEMS.filter(
    (item) => active === "All" || item.category === active,
  );

  /* Always keep featured in centre slot if present in filtered list */
  const featured = filtered.find((i) => i.featured);
  const nonFeatured = filtered.filter((i) => !i.featured);

  /* Build display order: [left items] [featured] [right items] */
  const half = Math.floor(nonFeatured.length / 2);
  const leftItems = nonFeatured.slice(0, half);
  const rightItems = nonFeatured.slice(half);

  return (
    <section
      className="w-full relative overflow-hidden"
      style={{ background: "#c8e6a0" }}
    >
      {/* Mint leaf — top left */}
      <motion.div
        animate={leafFloat.animate}
        className="absolute top-0 left-0 pointer-events-none z-10"
        style={{ width: "clamp(60px, 10vw, 100px)" }}
      >
        <MintLeaf />
      </motion.div>

      <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-14">
        {/* Title */}
        <motion.h2
          variants={titleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center font-extrabold mb-6"
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "clamp(22px, 4vw, 34px)",
            color: "#1a1a1a",
          }}
        >
          Our Regular Food
        </motion.h2>

        {/* Filter pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActive(cat)}
              whileTap={{ scale: 0.95 }}
              className="font-medium transition-all duration-200"
              style={{
                border: `1.5px solid ${active === cat ? "#4a7c2e" : "#6aaa3e"}`,
                borderRadius: 50,
                padding: "7px 20px",
                fontSize: 13,
                cursor: "pointer",
                background: active === cat ? "#4a7c2e" : "transparent",
                color: active === cat ? "#ffffff" : "#3a5a1e",
              }}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Cards row */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 md:gap-10"
          >
            {/* Left plain cards */}
            {leftItems.map((item) => (
              <PlainCard key={item.id} item={item} />
            ))}

            {/* Centre featured card */}
            {featured && <FeaturedCard key={featured.id} item={featured} />}

            {/* Right plain cards */}
            {rightItems.map((item) => (
              <PlainCard key={item.id} item={item} />
            ))}

            {/* If no featured, just show all as plain */}
            {!featured &&
              nonFeatured.map((item) => (
                <PlainCard key={item.id} item={item} />
              ))}
          </motion.div>
        </AnimatePresence>

        {/* Order Now button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-center mt-10"
        >
          <motion.button
            whileHover={{ scale: 1.04, background: "#2f5018" }}
            whileTap={{ scale: 0.97 }}
            className="font-semibold text-white transition-colors duration-200"
            style={{
              background: "#3a6a22",
              borderRadius: 8,
              padding: "12px 36px",
              fontSize: 14,
              border: "none",
              cursor: "pointer",
              letterSpacing: "0.01em",
            }}
          >
            Order Now
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
