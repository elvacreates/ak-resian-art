import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { ShopProvider } from './context/ShopContext';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import CheckoutDrawer from './components/CheckoutDrawer';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import CustomOrders from './pages/CustomOrders';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';
import TermsPrivacy from './pages/TermsPrivacy';

import './App.css';

function App() {
  return (
    <ShopProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen bg-[#F7F3EE] text-[#1E1E1E] flex flex-col font-sans selection:bg-[#D4B483]/30 selection:text-[#3F5745]">
          
          {/* Main Navigation Header */}
          <Navbar />

          {/* Main App Content Area */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/custom-orders" element={<CustomOrders />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/terms-privacy" element={<TermsPrivacy />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* Drawer Overlays */}
          <CartDrawer />
          <CheckoutDrawer />

          {/* Floating WhatsApp Quick Action Button */}
          <a
            href="https://wa.me/919876543210?text=Hello%20AK%20Resin%20Art%20%F0%9F%91%8B%20I%20have%20a%20question%20about%20your%20resin%20artworks..."
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-108 hover:rotate-6 flex items-center justify-center animate-bounce group"
            aria-label="Direct WhatsApp Artist Chat"
          >
            <MessageCircle className="w-6 h-6" />
            <span className="absolute right-full mr-3 bg-white text-primary text-[10px] font-bold py-1.5 px-3 rounded-xl border border-border-beige shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
              Chat with Artist
            </span>
          </a>

          {/* Luxury Brand Footer */}
          <Footer />

        </div>
      </Router>
    </ShopProvider>
  );
}

export default App;
