import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full py-12 bg-surface-container-low">
      <div className="flex flex-col md:flex-row justify-between items-center px-8 max-w-7xl mx-auto space-y-8 md:space-y-0">
        <div className="text-on-surface-variant font-body text-sm uppercase tracking-widest">
          © 2024 Artisanal Atelier. Crafted for the Digital Atelier.
        </div>
        <div className="flex space-x-12">
          <a href="#" className="font-body text-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-opacity duration-300">
            Instagram
          </a>
          <a href="#" className="font-body text-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-opacity duration-300">
            Pinterest
          </a>
          <a href="#" className="font-body text-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-opacity duration-300">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
