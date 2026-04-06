import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';

export default function Home() {
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKCO-Xzuzo0i71Ml_MQXv6-1-KTcM9QHvsdJDHsnGxHvyYDbQETii4O44_CXHoGWdpUr1C50YaaWjaKuRCk7g3arzB9ALr2Y5X0HY5yp8VEFOBKo8opZO7fmbkp4D8mcjs8Bmcz4sWPs9qU9HhY4T2whPSvPHmkrggyfad2DMxeO1WzWsnml9dfFpPnCg6jM6EQDW5_nWMU7_gAywy8Qnyz1ZMddX2NxaPDqSNGdvzoobGg_nS6rpI5n6SipcTgEYdyNJVPQ8SJBsj" 
            alt="Artisan hands"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block mb-6 font-body text-sm uppercase tracking-[0.3em] text-primary font-bold">EST. 2024</span>
            <h1 className="font-headline text-7xl md:text-8xl text-on-surface leading-[1.1] mb-8">
              The Soul of the <span className="italic text-primary">Handmade</span>
            </h1>
            <p className="text-lg text-on-surface-variant font-body leading-relaxed mb-10 max-w-lg opacity-90">
              A curated collection of cultural artifacts and contemporary craft, celebrating the intersection of heritage techniques and modern aesthetic.
            </p>
            <div className="flex items-center space-x-6">
              <Link 
                to="/gallery"
                className="bg-primary text-on-primary px-10 py-4 rounded-full font-body text-sm uppercase tracking-widest hover:shadow-xl transition-all"
              >
                Explore Gallery
              </Link>
              <button className="text-on-surface font-body text-sm uppercase tracking-widest flex items-center space-x-2 group">
                <span>Our Process</span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brand Philosophy */}
      <section className="py-32 px-8 bg-surface-container-low overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-7 relative">
              <div className="aspect-[4/5] bg-primary-container rounded-lg overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSbml7TYYgAMZl9Lhbh2YPNyhXFZ-bxcVilwCG__6Zew7W2TWOBgDTfLUrbO6gHaF16o9G3dnQ4LjEOEINMjhFoqN-D1c0V1_H1QgBcSE-xE2_GyDI2hz9wYtYyB9Z4Rq0wepR5kKs7r2BjPp-jTbQ89UJcv-Sd2Zem9h3ludTokKrw5EnAV4TIPus03UFA-rJAl5X1g3JHwnsRMtJcyENdNiM7MSJFCfnUjTjFMayE_KWSa4PRxG41PCks1NN-coDHbFwD7F_Qy1u" 
                  alt="Studio"
                  className="w-full h-full object-cover mix-blend-overlay opacity-60"
                  referrerPolicy="no-referrer"
                />
              </div>
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="absolute -bottom-12 -right-8 md:right-12 bg-surface-container-lowest p-12 rounded-lg shadow-2xl max-w-sm border border-outline-variant/15"
              >
                <h3 className="font-headline text-3xl mb-4 text-primary">Intentional Living</h3>
                <p className="text-on-surface-variant leading-relaxed">
                  We believe every object in your home should tell a story. Not one of mass production, but of hands, earth, and time.
                </p>
              </motion.div>
            </div>
            <div className="md:col-span-5 pt-16 md:pt-0">
              <h2 className="font-headline text-5xl mb-8 leading-tight">The Atelier <br/>Philosophy</h2>
              <div className="space-y-12">
                {[
                  { id: '01', title: 'Authenticity', desc: 'Sourcing raw materials that speak of their origin—kiln-fired clay, hand-spun silk, and reclaimed hardwoods.' },
                  { id: '02', title: 'Sustainability', desc: 'Created in small batches to minimize waste and ensure each piece receives the attention it deserves.' },
                  { id: '03', title: 'Heritage', desc: 'Preserving ancestral techniques while translating them for the contemporary digital lifestyle.' }
                ].map((item) => (
                  <div key={item.id}>
                    <h4 className="font-body font-bold text-xs uppercase tracking-[0.2em] text-primary mb-4">{item.id}. {item.title}</h4>
                    <p className="text-on-surface-variant">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-32 px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-20">
            <div className="max-w-xl">
              <h2 className="font-headline text-5xl mb-6">Seasonal Curations</h2>
              <p className="text-on-surface-variant">Limited edition releases from our studio in collaboration with regional artisans.</p>
            </div>
            <Link 
              to="/gallery"
              className="text-primary font-body text-sm uppercase tracking-widest border-b border-primary/30 pb-1 hover:border-primary transition-all"
            >
              View All Products
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Large Feature */}
            <div className="md:col-span-2 md:row-span-2 group">
              <div className="bg-surface-container-low rounded-lg p-8 h-full flex flex-col">
                <div className="overflow-hidden rounded-lg aspect-square mb-8">
                  <img 
                    src={PRODUCTS[0].image} 
                    alt={PRODUCTS[0].name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="mt-auto">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-on-surface-variant mb-2">{PRODUCTS[0].category}</p>
                      <h3 className="font-headline text-3xl mb-4">{PRODUCTS[0].name}</h3>
                    </div>
                    <p className="font-body font-bold text-primary">${PRODUCTS[0].price}</p>
                  </div>
                  <Link 
                    to={`/product/${PRODUCTS[0].id}`}
                    className="block w-full py-4 text-center bg-primary/5 text-primary rounded-full font-body text-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
            
            {/* Small items */}
            {PRODUCTS.slice(6, 8).map((product) => (
              <div key={product.id} className="group bg-surface-container rounded-lg p-6 flex flex-col">
                <div className="overflow-hidden rounded-lg aspect-video mb-6">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <p className="text-[10px] uppercase tracking-widest text-on-surface-variant mb-1">{product.category}</p>
                <h4 className="font-headline text-xl mb-4">{product.name}</h4>
                <p className="mt-auto font-body font-bold text-primary-container">${product.price}</p>
              </div>
            ))}
            
            {/* Wide item */}
            <div className="md:col-span-2 group bg-secondary-container/20 rounded-lg p-8 flex flex-col md:flex-row items-center gap-8">
              <div className="overflow-hidden rounded-lg w-full md:w-1/2 aspect-square">
                <img 
                  src={PRODUCTS[8].image} 
                  alt={PRODUCTS[8].name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="w-full md:w-1/2">
                <p className="text-xs uppercase tracking-widest text-on-secondary-container font-bold mb-2">{PRODUCTS[8].category}</p>
                <h3 className="font-headline text-2xl mb-4">{PRODUCTS[8].name}</h3>
                <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">{PRODUCTS[8].description}</p>
                <p className="font-body font-bold text-on-secondary-container mb-4">${PRODUCTS[8].price}</p>
                <Link 
                  to={`/product/${PRODUCTS[8].id}`}
                  className="inline-block bg-on-secondary-container text-surface px-6 py-2 rounded-full font-body text-xs uppercase tracking-widest"
                >
                  Order Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-container text-on-primary mb-8">
            <Mail size={24} />
          </div>
          <h2 className="font-headline text-5xl mb-6">Join the Collective</h2>
          <p className="text-on-surface-variant mb-12 max-w-lg mx-auto">Receive early access to seasonal drops and stories from the makers' studios.</p>
          <form className="flex flex-col md:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your email address"
              className="flex-grow bg-surface-container-low border-none rounded-full px-8 py-4 focus:ring-2 focus:ring-primary text-sm font-body"
            />
            <button className="bg-primary text-on-primary px-8 py-4 rounded-full font-body text-sm uppercase tracking-widest hover:bg-primary-container transition-all">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
