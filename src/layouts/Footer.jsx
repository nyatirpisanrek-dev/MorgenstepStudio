'use client'

import Link from 'next/link';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-graphite-black text-off-white py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Morgenstep Studio</h3>
            <p className="text-sm mb-4">
              Crafting wearable identity for the modern step.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-muted-olive transition-colors">Instagram</a>
              <a href="#" className="hover:text-muted-olive transition-colors">Twitter</a>
              <a href="#" className="hover:text-muted-olive transition-colors">Facebook</a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Collections</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/collections/essentials" className="hover:text-muted-olive transition-colors">Essentials</Link></li>
              <li><Link href="/collections/streetwear" className="hover:text-muted-olive transition-colors">Streetwear</Link></li>
              <li><Link href="/collections/accessories" className="hover:text-muted-olive transition-colors">Accessories</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Customer Care</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/shipping" className="hover:text-muted-olive transition-colors">Shipping Info</Link></li>
              <li><Link href="/returns" className="hover:text-muted-olive transition-colors">Returns</Link></li>
              <li><Link href="/size-guide" className="hover:text-muted-olive transition-colors">Size Guide</Link></li>
              <li><Link href="/faq" className="hover:text-muted-olive transition-colors">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Account</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/login" className="hover:text-muted-olive transition-colors">Login</Link></li>
              <li><Link href="/register" className="hover:text-muted-olive transition-colors">Register</Link></li>
              <li><Link href="/orders" className="hover:text-muted-olive transition-colors">Order History</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm">&copy; 2024 Morgenstep Studio. All rights reserved.</p>
            <div className="mt-4 md:mt-0">
              <h5 className="font-semibold mb-2">Stay Updated</h5>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-3 py-2 bg-off-white text-graphite-black rounded-l-md focus:outline-none"
                />
                <motion.button
                  className="px-4 py-2 bg-muted-olive text-off-white rounded-r-md hover:bg-warm-beige hover:text-graphite-black transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Subscribe
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
