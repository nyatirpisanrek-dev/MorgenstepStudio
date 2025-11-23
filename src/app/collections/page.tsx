'use client'

import { useState } from 'react';
import ProductCard from '../../components/ProductCard';
import ProductFilter from '../../components/ProductFilter';
import { products } from '../../utils/mockData';

const CollectionsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-off-white dark:bg-graphite-black pt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-graphite-black dark:text-off-white">
            Our Collections
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover our curated selection of premium fashion pieces, crafted with care and designed for timeless style.
          </p>
        </div>

        <ProductFilter onFilter={setSelectedCategory} selectedCategory={selectedCategory} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-600 dark:text-gray-300 text-lg">
              No products found in this category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CollectionsPage;
