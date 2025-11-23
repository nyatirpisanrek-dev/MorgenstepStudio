'use client'

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../hooks/useCart';
import { Search, User, ShoppingBag, Menu, X, Sun, Moon } from 'lucide-react';

const Header = () => {
  const { isDark, toggleTheme } = useTheme();
  const { cart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-off-white/95 dark:bg-graphite-black/95 backdrop-blur-md shadow-lg border-b border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-graphite-black dark:text-off-white hover:text-muted-olive transition-colors">
            Morgenstep Studio
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-graphite-black dark:text-off-white hover:text-muted-olive transition-colors font-medium">Beranda</Link>
            <Link href="/collections" className="text-graphite-black dark:text-off-white hover:text-muted-olive transition-colors font-medium">Koleksi</Link>
            <Link href="/about" className="text-graphite-black dark:text-off-white hover:text-muted-olive transition-colors font-medium">Tentang</Link>
            <Link href="/contact" className="text-graphite-black dark:text-off-white hover:text-muted-olive transition-colors font-medium">Kontak</Link>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 rounded-full hover:bg-warm-beige dark:hover:bg-muted-olive transition-colors"
            >
              <Search size={20} className="text-graphite-black dark:text-off-white" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-warm-beige dark:hover:bg-muted-olive transition-colors"
            >
              {isDark ? <Sun size={20} className="text-off-white" /> : <Moon size={20} className="text-graphite-black" />}
            </button>

            {/* User Account */}
            <Link href="/account" className="p-2 rounded-full hover:bg-warm-beige dark:hover:bg-muted-olive transition-colors">
              <User size={20} className="text-graphite-black dark:text-off-white" />
            </Link>

            {/* Cart */}
            <motion.div className="relative" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/cart" className="p-2 rounded-full hover:bg-warm-beige dark:hover:bg-muted-olive transition-colors relative">
                <ShoppingBag size={20} className="text-graphite-black dark:text-off-white" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-muted-olive text-off-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                    {cart.length}
                  </span>
                )}
              </Link>
            </motion.div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-full hover:bg-warm-beige dark:hover:bg-muted-olive transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={20} className="text-graphite-black dark:text-off-white" /> : <Menu size={20} className="text-graphite-black dark:text-off-white" />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4"
          >
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-4 py-2 bg-warm-beige dark:bg-muted-olive rounded-full focus:outline-none focus:ring-2 focus:ring-muted-olive text-graphite-black dark:text-off-white"
              />
              <Search size={20} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-graphite-black dark:text-off-white" />
            </div>
          </motion.div>
        )}

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-4 pb-4 border-t border-gray-200 dark:border-gray-800"
          >
            <div className="flex flex-col space-y-4 pt-4">
              <Link href="/" className="text-graphite-black dark:text-off-white hover:text-muted-olive transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link href="/collections" className="text-graphite-black dark:text-off-white hover:text-muted-olive transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>Collections</Link>
              <Link href="/about" className="text-graphite-black dark:text-off-white hover:text-muted-olive transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>About</Link>
              <Link href="/contact" className="text-graphite-black dark:text-off-white hover:text-muted-olive transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>Contact</Link>
            </div>
          </motion.nav>
        )}
      </div>
    </header>
  );
};

export default Header;
