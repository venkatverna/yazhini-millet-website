"use client";

import { motion } from "framer-motion";

export const StorySection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid gap-10 lg:grid-cols-2 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl overflow-hidden bg-amber-100"
        >
          <img
            src="https://via.placeholder.com/800x600?text=Yazhini+Story"
            alt="Yazhini story"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h2 className="text-3xl font-semibold text-emerald-900 mb-4">Our Story</h2>
          <p className="text-gray-700 leading-7">
            Yazhini blends traditional millet wisdom with modern nutrition. Each product is crafted to bring simple, wholesome meals to your home.
          </p>
        </motion.div>
      </div>
    </section>
  );
};