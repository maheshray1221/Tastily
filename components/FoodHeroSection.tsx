"use client";

import { easeOut, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/* ─── Animation helpers ─── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.55, delay, ease: easeOut },
});

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, delay, ease: easeOut },
});

/* ─── Tag pill ─── */
function Tag({ label, Icon }: { label: string; Icon: React.ElementType }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-white">
      <Icon size={11} />
      {label}
    </span>
  );
}

export default function AboutSection() {
  return (
    <section className="w-full bg-[#c8e6a0] px-4 sm:px-6 md:px-10 lg:px-16 py-12 md:py-16 font-sans">
      <div className="max-w-6xl mx-auto space-y-6">
        <motion.div
          {...fadeUp(0.3)}
          className="grid grid-cols-1 sm:grid-cols-2 rounded-2xl overflow-hidden"
          style={{ minHeight: 220 }}
        >
          {/* Left: Video thumbnail */}
          <div
            className="group relative cursor-pointer"
            style={{ minHeight: 240 }}
          >
            <div
              className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
              }}
            />
            <div className="absolute inset-0 bg-black/30" />
          </div>

          {/* Right: Text content – sage green */}
          <div className="bg-[#497c2d] px-7 py-8 sm:py-10 flex flex-col justify-between">
            <div>
              <motion.h2
                {...fadeUp(0.38)}
                className="text-3xl sm:text-4xl font-black text-green-200 leading-[1.1] tracking-tight"
              >
                We pride ourselves on
                <br />
                making real food from
                <br />
                best ingredient
              </motion.h2>

              <motion.p
                {...fadeIn(0.45)}
                className="mt-4 text-sm text-green-100 leading-relaxed max-w-xs"
              >
                Ready to live better for the planet? Explore our curated
                collection of eco-friendly tools, natural solutions, and
                sustainable essentials. Make small changes today that create a
                lasting impact tomorrow.
              </motion.p>
            </div>

            <motion.button
              {...fadeUp(0.5)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-6 self-start inline-flex items-center gap-2 rounded-full border border-green-100 bg-transparent px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-900 hover:text-white transition-colors duration-200"
            >
              Browse Foods
              <ArrowUpRight size={15} strokeWidth={2.2} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// "use client";

// import Image from "next/image";
// import { motion } from "framer-motion";
// import { Button } from "@/components/ui/button";

// export default function FoodHeroSection() {
//   return (
//     <section className="bg-[#c8e6a0] w-full py-16 md:py-10 overflow-hidden">
//       <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-2 ">
//         {/* BIG RECTANGLE */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.9 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           className="col-span-1 row-span-1 rounded-2xl overflow-hidden group"
//         >
//           <Image
//             src=""
//             alt="food"
//             width={300}
//             height={300}
//             className="w-100 h-150 object-cover group-hover:scale-110 transition duration-500"
//           />
//         </motion.div>

//         {/* CIRCLE IMAGE */}
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           className="rounded-2xl overflow-hidden row-start-1 col-start-2 "
//         >
//           <Image
//             src="https://images.unsplash.com/photo-1662197480393-2a82030b7b83?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//             alt="food"
//             width={100}
//             height={100}
//             className="w-100 h-100 object-cover group-hover:scale-105 transition duration-500"
//           />
//         </motion.div>

//         {/* TALL RECTANGLE */}
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           className="rounded-2xl overflow-hidden row-start-1 col-start-2 group"
//         >
//           <Image
//             src="https://images.unsplash.com/photo-1550547660-d9450f859349"
//             alt="food"
//             width={300}
//             height={300}
//             className="w-100 h-70 object-cover group-hover:scale-110 transition duration-500"
//           />
//         </motion.div>
//       </div>
//     </section>
//   );
// }
