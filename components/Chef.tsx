// app/page.tsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const chefs = [
  {
    id: 1,
    name: "Chef Left",
    img: "https://images.unsplash.com/photo-1577219492769-b63a779fac28?q=80&w=698&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    name: "Chef Center",
    img: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=677&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    featured: true,
  },
  {
    id: 3,
    name: "Chef Right",
    img: "https://images.unsplash.com/photo-1572715376701-98568319fd0b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

export default function Home() {
  return (
    <main className="bg-[#f2ffe5] min-h-screen flex flex-col pb-30">

      <section className="flex-1 flex flex-col items-center justify-center px-4 py-16 text-center">
        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          Our Special Chef’s
        </h1>

        <p className="mt-3 text-gray-600 max-w-md">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry.
        </p>

        {/* Chef Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 items-center gap-10 md:gap-16">
          {chefs.map((chef, index) => (
            <motion.div
              key={chef.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`flex justify-center ${
                chef.featured ? "md:scale-110" : "md:scale-90"
              }`}
            >
              <div className="overflow-hidden rounded-xl">
                <Image
                  src={chef.img}
                  alt={chef.name}
                  width={300}
                  height={380}
                  className="object-cover w-[240px] sm:w-[260px] md:w-[300px] h-auto"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
