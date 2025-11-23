'use client'

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Mail, Send } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate subscription
    setIsSubscribed(true);
    setEmail('');
    setTimeout(() => setIsSubscribed(false), 3000);
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-r from-muted-olive to-graphite-black text-off-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto max-w-4xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Mail size={48} className="mx-auto mb-6 text-warm-beige" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Stay in the Loop</h2>
          <p className="text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
            Be the first to know about new collections, exclusive drops, and special offers.
            Join our community of fashion enthusiasts.
          </p>

          {!isSubscribed ? (
            <motion.form
              onSubmit={handleSubmit}
              className="max-w-md mx-auto flex gap-4"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full bg-off-white/10 backdrop-blur-sm border border-off-white/20 text-off-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-warm-beige focus:border-transparent"
                required
              />
              <motion.button
                type="submit"
                className="px-8 py-4 bg-warm-beige text-graphite-black rounded-full font-semibold hover:bg-opacity-90 transition-colors flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Send size={18} />
                Subscribe
              </motion.button>
            </motion.form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-md mx-auto p-6 bg-warm-beige/20 backdrop-blur-sm rounded-2xl border border-warm-beige/30"
            >
              <div className="text-2xl mb-2">🎉</div>
              <h3 className="text-xl font-semibold mb-2">Thank you for subscribing!</h3>
              <p className="text-gray-300">We'll keep you updated with our latest news.</p>
            </motion.div>
          )}

          <motion.p
            className="text-sm text-gray-400 mt-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            We respect your privacy. Unsubscribe at any time.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
