import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight, Heart, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../constants';

export default function ProductDetail() {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    return (
      <div className="pt-32 text-center">
        <h2 className="text-2xl font-headline">Product not found</h2>
        <Link to="/gallery" className="text-primary underline mt-4 inline-block">Back to Gallery</Link>
      </div>
    );
  }

  const relatedProducts = PRODUCTS.filter(p => p.id !== product.id).slice(0, 3);

  return (
    <main className="pt-24 pb-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-8 py-6">
        <nav className="flex items-center space-x-2 text-on-surface-variant font-body text-sm uppercase tracking-widest">
          <Link to="/gallery" className="hover:text-primary transition-colors">Archive</Link>
          <ChevronRight size={14} />
          <Link to="/gallery" className="hover:text-primary transition-colors">{product.category}</Link>
          <ChevronRight size={14} />
          <span className="text-on-surface">{product.name}</span>
        </nav>
      </div>

      {/* Product Section */}
      <section className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:items-start">
        {/* Left: Images */}
        <div className="lg:col-span-7 space-y-8">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="aspect-[4/5] bg-surface-container-low rounded-xl overflow-hidden relative"
          >
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {product.isLimited && (
              <div className="absolute top-6 left-6 bg-surface/40 backdrop-blur-md px-4 py-2 rounded-full">
                <span className="text-xs font-body uppercase tracking-widest text-on-surface">Limited Edition</span>
              </div>
            )}
          </motion.div>
          
          {product.secondaryImages && (
            <div className="grid grid-cols-2 gap-8">
              {product.secondaryImages.map((img, i) => (
                <div 
                  key={i} 
                  className={`aspect-square bg-surface-container-low rounded-xl overflow-hidden ${i === 1 ? 'mt-12' : ''}`}
                >
                  <img src={img} alt={`${product.name} view ${i + 2}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info */}
        <div className="lg:col-span-5 sticky top-32">
          <div className="space-y-8">
            <header>
              <h1 className="text-5xl lg:text-6xl font-headline leading-tight text-on-surface">{product.name}</h1>
              {product.collection && (
                <p className="mt-4 text-xl font-body text-primary italic">Collection: {product.collection}</p>
              )}
            </header>
            
            <div className="flex items-baseline space-x-4">
              <span className="text-3xl font-body font-light text-on-surface">${product.price.toLocaleString()}</span>
              <span className="text-on-surface-variant font-body text-sm uppercase tracking-widest">— In Stock</span>
            </div>
            
            <div className="h-px bg-outline-variant/15 w-full"></div>
            
            <div className="space-y-6">
              <h3 className="font-headline text-2xl text-on-surface">The Craftsmanship</h3>
              <p className="text-on-surface-variant leading-relaxed text-lg">
                {product.description}
              </p>
              <p className="text-on-surface-variant leading-relaxed text-lg">
                Designed as a meditation on impermanence, the exterior remains unglazed to reveal the raw, mineral-rich heart of the earth, while the interior is treated with a silent, matte silk glaze.
              </p>
            </div>
            
            <div className="pt-6 flex flex-col sm:flex-row gap-4">
              <Link 
                to="/checkout"
                className="flex-1 bg-primary text-white py-5 rounded-full text-center font-body font-bold uppercase tracking-widest hover:bg-primary-container transition-all active:scale-95 shadow-lg shadow-primary/10"
              >
                Inquire for Purchase
              </Link>
              <button className="w-16 h-16 flex items-center justify-center rounded-full bg-surface-container-high text-primary hover:opacity-90 transition-all">
                <Heart size={24} />
              </button>
            </div>

            {/* Meta Details */}
            <div className="pt-8 grid grid-cols-2 gap-y-4 text-sm font-body uppercase tracking-wider text-on-surface-variant">
              <div>
                <span className="block opacity-60 text-[10px]">Dimensions</span>
                <span className="text-on-surface">{product.dimensions || 'N/A'}</span>
              </div>
              <div>
                <span className="block opacity-60 text-[10px]">Origin</span>
                <span className="text-on-surface">{product.origin || 'Artisanal Studio'}</span>
              </div>
              <div>
                <span className="block opacity-60 text-[10px]">Material</span>
                <span className="text-on-surface">{product.material || 'Natural Elements'}</span>
              </div>
              <div>
                <span className="block opacity-60 text-[10px]">Reference</span>
                <span className="text-on-surface">{product.reference || 'AA-2024-001'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Section */}
      <section className="mt-32 relative py-24 bg-surface-container-low overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 relative z-10 flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-headline text-on-surface max-w-md leading-snug">
              Where the Earth Speaks Through the Hands.
            </h2>
            <p className="mt-8 text-on-surface-variant text-lg leading-relaxed max-w-sm">
              "Each strike of the mallet and turn of the wheel is a conversation between the artisan and the element. We don't make products; we facilitate the clay's final form."
            </p>
            <div className="mt-10 flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5PCeUFqx2qAMOaYH1oow-ZKIx-3mN45lyi0gsJQY13flhgXVrKBxvqie0BAm_Wu_nqLzBdWAJfjo65srNm1Pr375lmxfHS6n6-8EdI0KT9GADsJalG7rgUSNi0mvKZoRYJOz_IHm_M04eYKLPxuu659fL57K3dK9aFeRlNoql3pQ0ylHSNRuStI64-eIo5y9U5G0E5AlTj8uHMfuXK4PPjDpe5_ZbPSrwdkyRT9clVSRLpJWxnkwTm1tD00w_CU09h8Ae3HP1R_q3" 
                  alt="Artisan"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="text-sm font-bold text-on-surface">Elena Vancini</p>
                <p className="text-xs text-on-surface-variant font-body uppercase">Lead Ceramicist</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 relative">
            <div className="bg-primary-container absolute -top-8 -right-8 w-64 h-64 rounded-xl -z-10 opacity-20"></div>
            <div className="bg-surface-container-lowest p-8 rounded-xl shadow-2xl shadow-on-surface/5">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBG2Pg_tPJp9lv6Yb1nXx-IgRQozkIIp5FtC4wwbIOemB8atJT_VYfCR0UPFgKcKH3SiE-H81l1wKVBEl7hsBf36KTKwpf2DFR7juTMuK1jqQ0LoD4XevPzPwcRy1NjnHrLvrPWbvbXInNqJD00l8ca7x8MHrsZOSwGfJMjcBFg1P39_l2RUxA_ejWAqn3j8m58r8BbBFgGmLvxMUcbq2-iWblmbn7gY1PUvOcsOGPPv4uAdQAmSOqKyjjY_czRq_ETnF0BxiJ63ck8" 
                alt="Atelier"
                className="w-full h-auto rounded-lg"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Recommendations */}
      <section className="max-w-7xl mx-auto px-8 pt-32">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-primary font-body uppercase tracking-widest text-sm block mb-4">The Collection</span>
            <h2 className="text-4xl font-headline text-on-surface">You May Also Like</h2>
          </div>
          <Link to="/gallery" className="group flex items-center space-x-2 text-on-surface-variant hover:text-primary transition-all pb-1 border-b border-outline-variant/30">
            <span className="text-sm uppercase font-body tracking-widest">View Gallery</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {relatedProducts.map((p) => (
            <Link key={p.id} to={`/product/${p.id}`} className="group cursor-pointer">
              <div className="aspect-[3/4] bg-surface-container rounded-xl overflow-hidden mb-6 relative">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <h4 className="text-xl font-headline text-on-surface">{p.name}</h4>
              <p className="text-on-surface-variant font-body text-sm uppercase tracking-widest mt-2">${p.price}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
