'use client'

import { motion } from 'framer-motion';
import { Filter } from 'lucide-react';

const ProductFilter = ({ onFilter, selectedCategory }) => {
  const categories = ['All', 'Tops', 'Bottoms', 'Outerwear', 'Footwear', 'Accessories'];

  return (
    <div className="flex flex-col items-center space-y-6 mb-8">
      {/* Filter Header */}
      <div className="flex items-center space-x-2 text-muted-olive">
        <Filter size={20} />
        <span className="font-semibold uppercase tracking-wide text-sm">Filter by Category</span>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map(category => (
          <motion.button
            key={category}
            onClick={() => onFilter(category)}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
              selectedCategory === category
                ? 'bg-muted-olive text-off-white shadow-lg scale-105'
                : 'bg-off-white dark:bg-graphite-black text-graphite-black dark:text-off-white hover:bg-warm-beige dark:hover:bg-muted-olive hover:shadow-md'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {category}
          </motion.button>
        ))}
      </div>

      {/* Active Filter Indicator */}
      {selectedCategory !== 'All' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-muted-olive font-medium"
        >
          Showing: {selectedCategory}
        </motion.div>
      )}
    </div>
  );
};

export default ProductFilter;
