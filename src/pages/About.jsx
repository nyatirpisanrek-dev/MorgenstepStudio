import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-800">
          About Morgenstep Studio
        </h1>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Crafting Wearable Identity</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            At Morgenstep Studio, we believe in slow fashion that stands the test of time. Our pieces are meticulously crafted using sustainable materials and artisanal techniques, ensuring each garment tells a story of quality and purpose.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            Inspired by urban landscapes and minimalist aesthetics, our collections blend comfort, durability, and style for the modern individual who values authenticity over trends.
          </p>
          <div className="bg-gray-200 h-48 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">Images will be added here</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Our Team</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-600">MA</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Muh. Affan Dzakwan</h3>
              <p className="text-gray-600">Class X DBP 1</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-600">FN</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Fikri Nakhla Rafie</h3>
              <p className="text-gray-600">Class X DBP 1</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            To create timeless fashion that empowers individuals to express their unique style while contributing to a more sustainable future. We are committed to ethical production practices and fostering a community of conscious consumers.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
