import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, Menu, X, ChevronDown, Award } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const { cart, wishlist, setIsCartOpen } = useShop();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Custom Commissions', path: '/custom-orders' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  const categories = [
    { name: 'Resin Frames', path: '/shop?category=resin-frames' },
    { name: 'Letter Keychains', path: '/shop?category=letter-keychains' },
    { name: 'Name Keychains', path: '/shop?category=name-keychains' },
    { name: 'Couple Gifts', path: '/shop?category=couple-gifts' },
    { name: 'Wedding Garland Preserves', path: '/shop?category=wedding-gifts' },
    { name: 'Resin Jewellery', path: '/shop?category=jewellery' },
    { name: 'Memory Preservation', path: '/shop?category=memory-preservation' }
  ];

  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      {/* Luxury Announcement Bar */}
      <div className="bg-primary text-bg-warm text-xs py-2 px-4 text-center tracking-widest font-light flex items-center justify-center gap-2 select-none border-b border-white/5 z-50 relative">
        <Award className="w-3.5 h-3.5 text-accent animate-pulse" />
        <span>100% HANDCRAFTED PRESERVED BLOOMS • ORDER DIRECTLY VIA WHATSAPP</span>
      </div>

      {/* Main Transparent Navbar */}
      <motion.header
        className={`fixed z-40 transition-all duration-500 ${
          scrolled 
            ? 'top-0 left-0 right-0 w-full rounded-none border-b border-border-beige/50 glass-panel shadow-luxury bg-bg-warm/85 py-3 px-6 md:px-12' 
            : 'top-8 left-0 right-0 w-[95%] xl:w-[90%] max-w-7xl mx-auto rounded-full border-b border-transparent bg-transparent py-5 px-4 md:px-8'
        }`}
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center justify-between">
          {/* Logo Brand Name */}
          <Link to="/" className="flex flex-col items-start leading-none group">
            <span className="font-serif text-xl md:text-2xl font-bold tracking-wider text-primary group-hover:text-accent transition-colors duration-300">
              AK RESIN ART
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] text-accent font-medium mt-0.5">
              Boutique Studio
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium tracking-wide transition-all duration-300 relative py-1 hover:text-accent ${
                    isActive ? 'text-accent' : 'text-primary'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <motion.span
                        className="absolute bottom-0 left-0 w-full h-[1px] bg-accent"
                        layoutId="activeNavIndicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}

            {/* Custom Dropdown for Categories */}
            <div 
              className="relative py-1"
              onMouseEnter={() => setCategoriesOpen(true)}
              onMouseLeave={() => setCategoriesOpen(false)}
            >
              <button className="flex items-center gap-1 text-sm font-medium tracking-wide text-primary hover:text-accent transition-colors duration-300 cursor-pointer">
                <span>Collections</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${categoriesOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {categoriesOpen && (
                  <motion.div
                    className="absolute top-full -left-4 w-60 mt-2 bg-white rounded-2xl shadow-luxury border border-border-beige overflow-hidden p-2 z-50"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {categories.map((cat) => (
                      <Link
                        key={cat.name}
                        to={cat.path}
                        className="block px-4 py-2.5 text-xs text-charcoal hover:bg-bg-warm hover:text-accent rounded-xl transition-all duration-200 font-medium"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-3 md:gap-5">
            {/* Wishlist Link */}
            <Link
              to="/shop?filter=wishlist"
              className="p-2.5 rounded-full text-primary hover:bg-bg-beige hover:text-accent transition-all duration-300 relative"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <motion.span
                  className="absolute top-1.5 right-1.5 w-4 h-4 bg-accent text-white text-[9px] font-bold flex items-center justify-center rounded-full"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  key={wishlist.length}
                >
                  {wishlist.length}
                </motion.span>
              )}
            </Link>

            {/* Shopping Bag Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2.5 rounded-full text-primary hover:bg-bg-beige hover:text-accent transition-all duration-300 relative cursor-pointer"
              aria-label="Open Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartItems > 0 && (
                <motion.span
                  className="absolute top-1.5 right-1.5 w-4 h-4 bg-primary text-bg-warm text-[9px] font-bold flex items-center justify-center rounded-full"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  key={totalCartItems}
                >
                  {totalCartItems}
                </motion.span>
              )}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full text-primary hover:bg-bg-beige transition-colors"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 bg-primary/20 backdrop-blur-md z-30 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              className="absolute right-0 top-0 h-full w-[80%] max-w-sm bg-white p-6 pt-28 flex flex-col gap-6 shadow-2xl border-l border-border-beige"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    className={({ isActive }) =>
                      `text-base font-medium tracking-wide py-2 border-b border-bg-warm transition-all ${
                        isActive ? 'text-accent border-accent/20' : 'text-primary'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}

                {/* Mobile categories foldout */}
                <div className="mt-2">
                  <button 
                    onClick={() => setCategoriesOpen(!categoriesOpen)}
                    className="flex items-center justify-between w-full text-base font-medium text-primary py-2 cursor-pointer"
                  >
                    <span>Browse Collections</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${categoriesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  <AnimatePresence>
                    {categoriesOpen && (
                      <motion.div
                        className="pl-4 mt-2 flex flex-col gap-2 overflow-hidden"
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                      >
                        {categories.map((cat) => (
                          <Link
                            key={cat.name}
                            to={cat.path}
                            className="text-sm text-charcoal-muted py-1.5 hover:text-accent font-medium block"
                          >
                            {cat.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Extra branding context in mobile menu */}
              <div className="mt-auto p-4 rounded-2xl bg-bg-warm/60 border border-border-beige text-center">
                <span className="font-serif text-sm block text-primary font-bold">Handcrafted In India</span>
                <span className="text-[10px] text-charcoal-muted mt-1 block">Premium Quality Organic Casting & Design</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
