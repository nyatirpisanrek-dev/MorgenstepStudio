'use client'

import { motion } from 'framer-motion';

const Lookbook = () => {
  const looks = [
    { id: 1, src: '/assets/look1.jpg', alt: 'Look 1' },
    { id: 2, src: '/assets/look2.jpg', alt: 'Look 2' },
    { id: 3, src: '/assets/look3.jpg', alt: 'Look 3' },
    { id: 4, src: '/assets/look4.jpg', alt: 'Look 4' },
  ];

  return (
    <section className="py-16 px-4 bg-off-white dark:bg-muted-olive">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-graphite-black dark:text-off-white">
          Editorial Lookbook
        </h2>
        <motion.div
          className="flex space-x-4 overflow-x-auto pb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          {looks.map((look) => (
            <motion.div
              key={look.id}
              className="flex-shrink-0 w-80 h-96 bg-gray-200 rounded-lg overflow-hidden"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={look.src}
                alt={look.alt}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/320x384?text=Image+Not+Found';
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Lookbook;
