"use client";

import { motion } from "framer-motion";
import { products } from "../data/products";
import { ProductCard } from "./ProductCard";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const ProductSection = () => {
  return (
    <section className="py-16 bg-amber-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-semibold text-emerald-900 mb-8">Our Millet Products</h2>
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="grid gap-6 md:grid-cols-3"
        >
          {products.map((product) => (
            <motion.div key={product.id} variants={item}>
              <ProductCard
                image={product.image}
                name={product.name}
                benefits={product.benefits}
                price250g={product.price250g}
                price500g={product.price500g}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};