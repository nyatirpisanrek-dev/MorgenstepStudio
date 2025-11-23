'use client'

import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../hooks/useCart';
import { X, ShoppingCart, Heart, Share2 } from 'lucide-react';
import { useState } from 'react';

const ProductModal = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart();
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addToCart({ ...product, selectedColor, selectedSize, quantity });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-off-white dark:bg-graphite-black rounded-2xl shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col md:flex-row">
              {/* Image */}
              <div className="md:w-1/2">
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-96 md:h-full object-cover"
                  />
                  <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-70 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="md:w-1/2 p-8">
                <div className="mb-4">
                  <span className="text-xs font-medium text-muted-olive uppercase tracking-wide">{product.category}</span>
                </div>

                <h2 className="text-3xl font-bold mb-4 text-graphite-black dark:text-off-white">{product.name}</h2>

                <p className="text-lg mb-6 text-gray-600 dark:text-gray-300">{product.description}</p>

                <div className="mb-6">
                  <span className="text-4xl font-bold text-graphite-black dark:text-off-white">${product.price}</span>
                </div>

                {/* Color Selection */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium mb-3 text-graphite-black dark:text-off-white">Color: {selectedColor}</h3>
                  <div className="flex space-x-3">
                    {product.colors.map(color => (
                      <motion.button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`w-8 h-8 rounded-full border-2 transition-all ${
                          selectedColor === color
                            ? 'border-muted-olive scale-110 shadow-lg'
                            : 'border-gray-300 hover:border-muted-olive hover:scale-105'
                        }`}
                        style={{ backgroundColor: color.toLowerCase() }}
                        title={color}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      />
                    ))}
                  </div>
                </div>

                {/* Size Selection */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium mb-3 text-graphite-black dark:text-off-white">Size: {selectedSize}</h3>
                  <div className="flex space-x-3">
                    {product.sizes.map(size => (
                      <motion.button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 border rounded-lg text-sm transition-all ${
                          selectedSize === size
                            ? 'border-muted-olive bg-muted-olive text-off-white'
                            : 'border-gray-300 hover:border-muted-olive'
                        }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {size}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium mb-3 text-graphite-black dark:text-off-white">Quantity</h3>
                  <div className="flex items-center space-x-3">
                    <motion.button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:border-muted-olive transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      -
                    </motion.button>
                    <span className="text-lg font-medium w-12 text-center">{quantity}</span>
                    <motion.button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:border-muted-olive transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      +
                    </motion.button>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-4">
                  <motion.button
                    onClick={handleAddToCart}
                    className="flex-1 bg-muted-olive text-off-white py-3 px-6 rounded-lg font-medium hover:bg-opacity-90 transition-colors flex items-center justify-center space-x-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <ShoppingCart size={18} />
                    <span>Add to Cart</span>
                  </motion.button>
                  <motion.button
                    className="p-3 border border-gray-300 rounded-lg hover:border-muted-olive transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Heart size={18} />
                  </motion.button>
                  <motion.button
                    className="p-3 border border-gray-300 rounded-lg hover:border-muted-olive transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Share2 size={18} />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProductModal;
