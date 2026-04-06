import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/about" element={<div className="pt-32 px-8 max-w-7xl mx-auto"><h1 className="text-5xl font-headline">About Artisanal Atelier</h1><p className="mt-8 text-lg text-on-surface-variant">We are a curated gallery of hand-crafted pieces from master artisans.</p></div>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
