import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, ChevronDown } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { cn } from '../lib/utils';

export default function Gallery() {
  const [filter, setFilter] = useState('All Works');
  
  const categories = ['All Works', 'Ceramics', 'Textiles', 'Woodwork', 'Ritual'];
  
  const filteredProducts = filter === 'All Works' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-8">
      {/* Hero Header */}
      <section className="mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-headline text-6xl md:text-8xl text-primary font-bold tracking-tighter mb-4"
        >
          The Collection
        </motion.h1>
        <p className="font-body text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          A curated selection of hand-crafted pieces from our master artisans. Each object tells a story of heritage, patience, and meticulous skill.
        </p>
      </section>

      {/* Filters & Sorting */}
      <section className="mb-12 sticky top-24 z-40 bg-surface py-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "px-6 py-2 rounded-full font-body text-sm transition-all",
                filter === cat 
                  ? "bg-primary text-on-primary" 
                  : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-highest"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-4 bg-surface-container-low px-4 py-2 rounded-xl">
          <span className="text-xs font-body uppercase tracking-widest text-on-surface-variant">Sort by:</span>
          <div className="flex items-center gap-1 cursor-pointer">
            <span className="text-sm font-semibold">Newest Arrivals</span>
            <ChevronDown size={16} />
          </div>
        </div>
      </section>

      {/* Masonry-style Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={cn(
              "group bg-surface-container-lowest rounded-xl flex flex-col overflow-hidden transition-transform duration-500 hover:-translate-y-2",
              index % 3 === 0 ? "lg:row-span-2" : ""
            )}
          >
            <Link to={`/product/${product.id}`} className="relative flex-grow overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name}
                className={cn(
                  "w-full object-cover transition-transform duration-700 group-hover:scale-110",
                  index % 3 === 0 ? "h-[500px]" : "h-[300px]"
                )}
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 bg-surface-container-lowest/80 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <Heart size={18} className="text-primary" />
              </div>
            </Link>
            
            <div className="p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-headline text-2xl text-on-surface mb-2">{product.name}</h3>
                <p className="font-body text-sm text-on-surface-variant line-clamp-2">{product.description}</p>
              </div>
              <div className="flex justify-between items-center mt-4">
                <span className="font-headline text-lg font-bold text-primary">${product.price}</span>
                <Link to={`/product/${product.id}`} className="text-on-surface-variant hover:text-primary transition-colors">
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Load More */}
      <section className="mt-20 flex justify-center">
        <button className="flex items-center gap-4 text-primary font-headline text-xl font-bold group">
          Explore More Works
          <ArrowRight className="transform group-hover:translate-x-2 transition-transform" />
        </button>
      </section>
    </div>
  );
}
