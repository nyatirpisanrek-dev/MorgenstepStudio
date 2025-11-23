import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Fashion Blogger',
    content: 'Morgenstep Studio has redefined my wardrobe. Every piece tells a story and stands the test of time.',
    rating: 5,
    avatar: 'SC'
  },
  {
    id: 2,
    name: 'Marcus Rodriguez',
    role: 'Creative Director',
    content: 'The attention to detail and sustainable practices make Morgenstep my go-to brand for professional wear.',
    rating: 5,
    avatar: 'MR'
  },
  {
    id: 3,
    name: 'Emma Thompson',
    role: 'Art Director',
    content: 'Finally, fashion that combines aesthetics with ethics. Morgenstep Studio gets it right.',
    rating: 5,
    avatar: 'ET'
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 px-4 bg-off-white dark:bg-graphite-black">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-graphite-black dark:text-off-white">
            What Our Community Says
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust Morgenstep Studio for their fashion needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-muted-olive/20" />

              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-muted-olive text-off-white rounded-full flex items-center justify-center font-semibold text-lg mr-4">
                  {testimonial.avatar}
                </div>
                <div>
                  <h3 className="font-semibold text-graphite-black dark:text-off-white">{testimonial.name}</h3>
                  <p className="text-sm text-muted-olive">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                "{testimonial.content}"
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center space-x-2 bg-muted-olive/10 dark:bg-muted-olive/20 px-6 py-3 rounded-full">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="text-yellow-400 fill-current" />
              ))}
            </div>
            <span className="text-muted-olive font-semibold">4.9/5 from 2,500+ reviews</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
