'use client'

import { motion } from 'framer-motion';

const BrandStory = () => {
  return (
    <section className="py-16 px-4 bg-warm-beige dark:bg-graphite-black">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          className="grid md:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-graphite-black dark:text-off-white">
              Crafting Wearable Identity
            </h2>
            <p className="text-lg mb-4 text-graphite-black dark:text-off-white">
              At Morgenstep Studio, we believe in slow fashion that stands the test of time. Our pieces are meticulously crafted using sustainable materials and artisanal techniques, ensuring each garment tells a story of quality and purpose.
            </p>
            <p className="text-lg text-graphite-black dark:text-off-white">
              Inspired by urban landscapes and minimalist aesthetics, our collections blend comfort, durability, and style for the modern individual who values authenticity over trends.
            </p>
          </div>
          <div className="bg-gray-200 h-48 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">Images will be added here</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandStory;
