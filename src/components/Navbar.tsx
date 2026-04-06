import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const location = useLocation();
  
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav shadow-sm shadow-on-surface/5">
      <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
        <Link to="/" className="text-2xl font-bold font-headline text-primary tracking-tight">
          Artisanal Atelier
        </Link>
        
        <div className="hidden md:flex items-center space-x-12 font-headline tracking-tight text-lg">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-on-surface-variant hover:text-primary transition-colors duration-300 pb-1",
                location.pathname === link.path && "text-primary border-b-2 border-primary"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>
        
        <div className="flex items-center space-x-6">
          <button className="text-on-surface-variant hover:text-primary transition-colors">
            <Search size={20} />
          </button>
          <Link 
            to="/checkout"
            className="bg-primary text-on-primary px-8 py-2 rounded-full font-body text-sm uppercase tracking-widest hover:bg-primary-container transition-all active:scale-95"
          >
            Inquire
          </Link>
        </div>
      </div>
    </nav>
  );
}
