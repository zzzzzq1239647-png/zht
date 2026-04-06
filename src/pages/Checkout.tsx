import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ChevronDown, CreditCard, Wallet, Shield, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';

export default function Checkout() {
  const product = PRODUCTS[0]; // Mocking checkout for the first product

  return (
    <div className="bg-surface min-h-screen">
      {/* TopAppBar */}
      <header className="bg-surface flex items-center justify-between px-6 py-4 w-full sticky top-0 z-50 border-b border-outline-variant/15">
        <div className="flex items-center gap-4">
          <Link to="/gallery">
            <ArrowLeft className="text-primary cursor-pointer" />
          </Link>
          <h1 className="font-headline text-2xl tracking-tight text-on-surface">Checkout</h1>
        </div>
        <div className="font-body text-[0.75rem] uppercase tracking-widest text-on-surface-variant">Step 2 of 3</div>
      </header>

      <main className="max-w-md mx-auto px-6 pt-8 pb-32 space-y-10">
        {/* Order Summary */}
        <section className="bg-surface-container-low p-6 rounded-xl space-y-4">
          <div className="flex justify-between items-center cursor-pointer">
            <h2 className="font-body text-[0.75rem] uppercase tracking-widest text-on-surface-variant font-semibold">Order Summary</h2>
            <ChevronDown size={18} className="text-on-surface-variant" />
          </div>
          <div className="flex gap-4 items-center">
            <div className="w-16 h-16 bg-surface-container-highest rounded flex-shrink-0 overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="flex-grow">
              <p className="font-headline text-lg leading-tight">{product.name}</p>
              <p className="font-body text-[0.75rem] text-on-surface-variant uppercase tracking-wider">Series: {product.collection || 'Artisanal'}</p>
            </div>
            <div className="text-right">
              <p className="font-body font-bold text-primary">${product.price.toLocaleString()}</p>
            </div>
          </div>
        </section>

        {/* Shipping Details */}
        <section className="space-y-6">
          <h2 className="font-body text-[0.75rem] uppercase tracking-widest text-on-surface-variant font-semibold px-1">Shipping Details</h2>
          <div className="space-y-8">
            <div className="relative">
              <label className="font-body text-[0.65rem] uppercase tracking-widest text-on-surface-variant block mb-1">Full Name</label>
              <input 
                type="text" 
                placeholder="Julianne Moore"
                className="w-full bg-transparent border-t-0 border-x-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 font-headline text-lg placeholder:text-outline-variant/50"
              />
            </div>
            <div className="relative">
              <label className="font-body text-[0.65rem] uppercase tracking-widest text-on-surface-variant block mb-1">Street Address</label>
              <input 
                type="text" 
                placeholder="742 Evergreen Terrace"
                className="w-full bg-transparent border-t-0 border-x-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 font-headline text-lg placeholder:text-outline-variant/50"
              />
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="relative">
                <label className="font-body text-[0.65rem] uppercase tracking-widest text-on-surface-variant block mb-1">City</label>
                <input 
                  type="text" 
                  placeholder="Springfield"
                  className="w-full bg-transparent border-t-0 border-x-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 font-headline text-lg placeholder:text-outline-variant/50"
                />
              </div>
              <div className="relative">
                <label className="font-body text-[0.65rem] uppercase tracking-widest text-on-surface-variant block mb-1">Postal Code</label>
                <input 
                  type="text" 
                  placeholder="62704"
                  className="w-full bg-transparent border-t-0 border-x-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 font-headline text-lg placeholder:text-outline-variant/50"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Payment Method */}
        <section className="space-y-6">
          <h2 className="font-body text-[0.75rem] uppercase tracking-widest text-on-surface-variant font-semibold px-1">Payment Method</h2>
          <div className="space-y-3">
            {[
              { id: 'card', name: 'Credit or Debit Card', icon: <CreditCard />, sub: ['Visa', 'Mastercard'] },
              { id: 'alipay', name: 'Alipay', icon: <Wallet /> },
              { id: 'wechat', name: 'WeChat Pay', icon: <Wallet /> }
            ].map((method) => (
              <label key={method.id} className="relative flex items-center p-4 bg-surface-container-low border border-transparent rounded-xl cursor-pointer hover:bg-surface-container-high transition-colors group">
                <input type="radio" name="payment" className="hidden peer" defaultChecked={method.id === 'card'} />
                <div className="peer-checked:border-primary absolute inset-0 border-2 rounded-xl pointer-events-none transition-all"></div>
                <div className="flex items-center gap-4 w-full">
                  <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant">
                    {method.icon}
                  </div>
                  <div className="flex-grow">
                    <p className="font-body font-semibold text-sm">{method.name}</p>
                    {method.sub && (
                      <div className="flex gap-2 mt-1">
                        {method.sub.map(s => (
                          <span key={s} className="font-body text-[0.6rem] uppercase tracking-tighter bg-on-surface/5 px-1.5 py-0.5 rounded text-on-surface-variant">{s}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="w-5 h-5 rounded-full border-2 border-outline-variant flex items-center justify-center peer-checked:bg-primary peer-checked:border-primary group-[.peer-checked]:bg-primary">
                    <div className="w-2 h-2 bg-white rounded-full opacity-0 peer-checked:opacity-100"></div>
                  </div>
                </div>
              </label>
            ))}
          </div>
        </section>

        {/* Branding */}
        <div className="py-4 opacity-30 flex items-center justify-center gap-4">
          <div className="h-px w-full bg-outline-variant"></div>
          <Shield size={20} className="text-primary fill-primary" />
          <div className="h-px w-full bg-outline-variant"></div>
        </div>
      </main>

      {/* Bottom Actions */}
      <footer className="fixed bottom-0 left-0 w-full bg-surface/90 backdrop-blur-xl px-6 pb-10 pt-4 z-50 shadow-[0_-4px_30px_rgba(27,28,25,0.08)]">
        <div className="max-w-md mx-auto space-y-4">
          <div className="flex justify-between items-center px-1">
            <span className="font-body text-[0.75rem] uppercase tracking-widest text-on-surface-variant">Total Due</span>
            <span className="font-headline text-2xl font-bold text-primary">${product.price.toLocaleString()}</span>
          </div>
          <button className="w-full bg-primary text-on-primary py-4 rounded-xl font-body font-bold tracking-widest uppercase text-[0.8rem] shadow-xl active:scale-95 transition-transform duration-150 flex items-center justify-center gap-3">
            <Lock size={16} />
            Complete Purchase
          </button>
          <p className="text-center font-body text-[0.6rem] text-on-surface-variant/70 uppercase tracking-tighter">Secure encrypted transaction by The Atelier Treasury</p>
        </div>
      </footer>
    </div>
  );
}
