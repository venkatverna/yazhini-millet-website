"use client";

import { motion } from "framer-motion";
import { combos } from "../data/combos";

export const ComboSection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-semibold text-emerald-900 mb-8">Combo Offers</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {combos.map((combo) => (
            <motion.div
              key={combo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5 }}
              className={`rounded-lg border p-6 shadow-sm ${combo.highlight ? "border-emerald-700 bg-amber-50 shadow-md" : "border-gray-200 bg-white"}`}
            >
              <h3 className="text-lg font-semibold text-emerald-900 mb-2">{combo.title}</h3>
              <p className="text-sm text-gray-600 mb-4">{combo.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold text-emerald-900">{combo.price}</span>
                {combo.highlight && (
                  <span className="rounded-full bg-emerald-900 px-3 py-1 text-xs text-white">Best Value</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};