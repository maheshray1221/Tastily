"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

/* ─────────────────────────────────────────────
   TYPES
───────────────────────────────────────────── */
type NavLink = { label: string; href: string };

const NAV_LINKS: NavLink[] = [
  { label: "Home",       href: "/" },
  { label: "Menu",       href: "/menu" },
  { label: "Service",    href: "/service" },
  { label: "Contact Us", href: "/contact" },
];

/* ─────────────────────────────────────────────
   MOBILE MENU VARIANTS
───────────────────────────────────────────── */
const mobileMenu = {
  hidden: { opacity: 0, y: -12, height: 0 },
  visible: {
    opacity: 1,
    y: 0,
    height: "auto",
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -8,
    height: 0,
    transition: { duration: 0.25 },
  },
};

/* ─────────────────────────────────────────────
   MINT LEAF ICON  (top of logo)
───────────────────────────────────────────── */
function LeafIcon() {
  return (
    <svg
      viewBox="0 0 40 44"
      width="28"
      height="32"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="24" cy="26" rx="13" ry="20" fill="#4a9a28" transform="rotate(-20 24 26)" />
      <ellipse cx="28" cy="20" rx="10" ry="15" fill="#3d8a1e" opacity="0.7" transform="rotate(-5 28 20)" />
      <ellipse cx="18" cy="30" rx="9" ry="13" fill="#5aaa32" opacity="0.75" transform="rotate(-35 18 30)" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   HAMBURGER ICON
───────────────────────────────────────────── */
function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <div className="flex flex-col justify-center gap-[5px] w-6 h-6 cursor-pointer">
      <motion.span
        animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.25 }}
        className="block h-[2px] w-full rounded-full"
        style={{ background: "#1a1a1a" }}
      />
      <motion.span
        animate={open ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="block h-[2px] w-full rounded-full"
        style={{ background: "#1a1a1a" }}
      />
      <motion.span
        animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.25 }}
        className="block h-[2px] w-full rounded-full"
        style={{ background: "#1a1a1a" }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────
   NAVBAR
───────────────────────────────────────────── */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");

  return (
    <header className="w-full" style={{ background: "#dff0c0" }}>
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-8 lg:px-14 py-4">

        {/* ── Logo ── */}
        <Link
          href="/"
          className="flex items-center gap-1 select-none"
          onClick={() => setActive("Home")}
        >
          <LeafIcon />
          <span
            className="font-black leading-none"
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "clamp(20px, 3vw, 26px)",
              color: "#1a1a1a",
            }}
          >
            Tastily
          </span>
        </Link>

        {/* ── Desktop Links ── */}
        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setActive(link.label)}
              className="relative font-medium transition-colors duration-200"
              style={{
                fontSize: 14,
                color: "#1a1a1a",
                textDecoration: "none",
              }}
            >
              {link.label}
              {active === link.label && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute left-0 -bottom-1 w-full"
                  style={{ height: 2, background: "#1a1a1a", borderRadius: 2 }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* ── Desktop Buttons ── */}
        <div className="hidden md:flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="font-semibold transition-colors duration-200"
            style={{
              border: "1.5px solid #3a6a22",
              borderRadius: 7,
              padding: "7px 20px",
              fontSize: 13,
              color: "#3a6a22",
              background: "transparent",
              cursor: "pointer",
            }}
          >
            Signup
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04, background: "#2f5018" }}
            whileTap={{ scale: 0.97 }}
            className="font-semibold text-white transition-colors duration-200"
            style={{
              background: "#3a6a22",
              border: "none",
              borderRadius: 7,
              padding: "7px 20px",
              fontSize: 13,
              cursor: "pointer",
            }}
          >
            Login
          </motion.button>
        </div>

        {/* ── Mobile Hamburger ── */}
        <button
          className="md:hidden"
          onClick={() => setOpen((p) => !p)}
          aria-label="Toggle menu"
        >
          <HamburgerIcon open={open} />
        </button>
      </nav>

      {/* ── Mobile Dropdown ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            variants={mobileMenu}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="md:hidden overflow-hidden"
            style={{ background: "#dff0c0" }}
          >
            <div className="flex flex-col px-5 pb-5 gap-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => { setActive(link.label); setOpen(false); }}
                  className="font-medium border-b pb-2"
                  style={{
                    fontSize: 15,
                    color: "#1a1a1a",
                    textDecoration: "none",
                    borderColor: "#b8dca0",
                    fontWeight: active === link.label ? 700 : 500,
                  }}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-3 pt-1">
                <button
                  className="flex-1 font-semibold"
                  style={{
                    border: "1.5px solid #3a6a22",
                    borderRadius: 7,
                    padding: "9px 0",
                    fontSize: 13,
                    color: "#3a6a22",
                    background: "transparent",
                    cursor: "pointer",
                  }}
                >
                  Signup
                </button>
                <button
                  className="flex-1 font-semibold text-white"
                  style={{
                    background: "#3a6a22",
                    border: "none",
                    borderRadius: 7,
                    padding: "9px 0",
                    fontSize: 13,
                    cursor: "pointer",
                  }}
                >
                  Login
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}