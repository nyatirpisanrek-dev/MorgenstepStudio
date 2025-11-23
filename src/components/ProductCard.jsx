'use client'

import { motion } from 'framer-motion';
import { useCart } from '../hooks/useCart';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { useState } from 'react';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [isHovered, setIsHovered] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  return (
    <motion.div
      className="bg-off-white dark:bg-graphite-black rounded-xl shadow-lg overflow-hidden card-hover group"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        />

        {/* Overlay with actions */}
        <div className={`absolute inset-0 bg-black bg-opacity-0 transition-all duration-300 flex items-center justify-center ${isHovered ? 'bg-opacity-20' : ''}`}>
          <div className={`flex space-x-3 transform transition-all duration-300 ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
            <motion.button
              onClick={() => addToCart(product)}
              className="p-3 bg-off-white text-graphite-black rounded-full hover:bg-muted-olive hover:text-off-white transition-colors shadow-lg"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingCart size={18} />
            </motion.button>
            <motion.button
              className="p-3 bg-off-white text-graphite-black rounded-full hover:bg-muted-olive hover:text-off-white transition-colors shadow-lg"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Heart size={18} />
            </motion.button>
            <motion.button
              className="p-3 bg-off-white text-graphite-black rounded-full hover:bg-muted-olive hover:text-off-white transition-colors shadow-lg"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Eye size={18} />
            </motion.button>
          </div>
        </div>

        {/* Sale/New badge */}
        {product.price < 100 && (
          <div className="absolute top-3 left-3 bg-muted-olive text-off-white px-2 py-1 rounded-full text-xs font-semibold">
            SALE
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="mb-3">
          <span className="text-xs font-medium text-muted-olive uppercase tracking-wide">{product.category}</span>
        </div>

        <h3 className="text-lg font-semibold mb-2 text-graphite-black dark:text-off-white group-hover:text-muted-olive transition-colors">
          {product.name}
        </h3>

        <p className="text-sm mb-4 text-gray-600 dark:text-gray-300 line-clamp-2">
          {product.description}
        </p>

        {/* Color Selection */}
        <div className="mb-4">
          <div className="flex space-x-2">
            {product.colors.map(color => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`w-6 h-6 rounded-full border-2 transition-all ${
                  selectedColor === color
                    ? 'border-muted-olive scale-110'
                    : 'border-gray-300 hover:border-muted-olive'
                }`}
                style={{ backgroundColor: color.toLowerCase() }}
                title={color}
              />
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-graphite-black dark:text-off-white">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
            )}
          </div>

          <motion.button
            onClick={() => addToCart(product)}
            className="btn-primary text-sm px-4 py-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
