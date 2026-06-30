import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, MessageSquare, ShieldCheck, Heart, Sparkle, Clock, ChevronDown, Check } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/products';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeFaq, setActiveFaq] = useState(null);

  // Popular products (show top 3)
  const popularProducts = PRODUCTS.slice(0, 3);

  const faqs = [
    {
      q: "How do I send my flowers for the Bridal Garland Preservation Block?",
      a: "Once you place your order via WhatsApp, we will share packaging instructions to courier your fresh or dried flowers to our studio. We recommend sending them within 2-3 days of the event for the best color retention."
    },
    {
      q: "Does resin turn yellow over time?",
      a: "We use premium, museum-grade UV-resistant epoxy resin imported specifically to prevent yellowing. While all resin should be kept out of direct sunlight to maximize longevity, our formulations remain crystal clear for years."
    },
    {
      q: "How long does custom curation take?",
      a: "Since each piece is hand-poured layer-by-layer and needs 24-48 hours to cure per layer, name keychains take 3-5 days, while deep-cast garland preservation blocks take 15-20 days to cure, polish, and package safely."
    },
    {
      q: "How do I pay if there is no payment gateway?",
      a: "After finalizing customizations on WhatsApp, we accept payments via secure UPI Transfer, Google Pay, PhonePe, or Bank Transfer. A 50% advance is required to start custom resin work, and the rest is paid before dispatch."
    }
  ];

  const steps = [
    {
      num: "01",
      title: "Place WhatsApp Query",
      desc: "Select your desired art item and submit your custom text, sizes, or flower details. We will chat to clarify your request."
    },
    {
      num: "02",
      title: "Casting & Curation",
      desc: "Our artists mix premium resin, infuse authentic gold leaf, arrange preserved blossoms, and pour the layers meticulously."
    },
    {
      num: "03",
      title: "Polish & Cure",
      desc: "The artwork spends 3-5 days in a specialized curing chamber, followed by sanding and fine hand-polishing to a high-gloss glaze."
    },
    {
      num: "04",
      title: "Luxury Box Dispatch",
      desc: "We place your piece in custom-designed cardboard layers, add a hand-signed greeting card, and ship securely to your doorstep."
    }
  ];

  return (
    <div className="pb-10 pt-24 overflow-x-hidden">
      
      {/* 1. Large Hero Section */}
      <section className="relative px-4 md:px-8 py-12 md:py-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Text */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <motion.div
              className="inline-flex items-center gap-2 bg-[#D4B483]/15 border border-[#D4B483]/30 px-3 py-1.5 rounded-full text-xs font-bold text-accent tracking-wider uppercase"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Sparkles className="w-3.5 h-3.5 text-accent animate-spin-slow" />
              <span>Indian Handcrafted Luxury Resin Art</span>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-6xl font-serif font-bold text-primary leading-tight tracking-wide"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              Preserving Your <br />
              <span className="text-gold-gradient italic">Cherished Memories</span> <br />
              in Crystal Clear Resin.
            </motion.h1>

            <motion.p
              className="text-sm md:text-base text-charcoal-muted leading-relaxed max-w-xl font-medium"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Elevate your home and gifting with boutique handmade resin frames, custom initial keyrings, real floral jewelry, and wedding garland preservations. Each piece is layered with 24k gold leaf and curated individually by Indian artisans.
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center gap-4 pt-2"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              <Link
                to="/shop"
                className="btn-3d px-8 py-4 bg-primary text-white text-xs font-bold tracking-widest uppercase rounded-full flex items-center gap-2 shadow-lg"
              >
                <span>Browse Gallery Shop</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/custom-orders"
                className="btn-3d-gold px-8 py-4 border border-accent bg-transparent text-primary hover:bg-[#D4B483]/10 text-xs font-bold tracking-widest uppercase rounded-full transition-colors"
              >
                Custom Commissions
              </Link>
            </motion.div>

            {/* Quick badges */}
            <motion.div
              className="grid grid-cols-3 gap-4 pt-8 border-t border-border-beige max-w-md text-xs font-semibold text-primary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-accent" />
                <span>Anti-Yellow UV Resin</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkle className="w-4 h-4 text-accent" />
                <span>24k Gold Flakes</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent" />
                <span>Lifetime Preservation</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Image Frame */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Background luxury gold glow */}
            <div className="absolute w-72 h-72 rounded-full bg-[#D4B483]/20 blur-3xl -z-10 animate-float" />

            <motion.div
              className="relative w-full max-w-[400px] aspect-[4/5] bg-white rounded-3xl p-4 shadow-luxury border border-border-beige/50 hover:shadow-luxury-hover transition-shadow duration-500"
              initial={{ opacity: 0, scale: 0.95, rotate: 1 }}
              animate={{ opacity: 1, scale: 1, rotate: -1 }}
              transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.2 }}
            >
              <img
                src="/luxe-hero.png"
                alt="Luxury custom resin artwork"
                className="w-full h-[85%] object-cover rounded-2xl border border-border-beige"
              />
              <div className="h-[15%] flex items-center justify-between px-2 pt-3">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-accent">Signature Frame</span>
                  <p className="font-serif text-sm font-bold text-primary">Classic Gold & Ivory Name Plaque</p>
                </div>
                <span className="text-xs bg-bg-beige text-primary font-bold px-2.5 py-1 rounded-lg">
                  ₹1,899
                </span>
              </div>

              {/* Float keychains element mock */}
              <motion.div
                className="absolute -top-6 -left-6 bg-white rounded-2xl p-3 border border-border-beige shadow-lg flex items-center gap-3 animate-float-delayed"
              >
                <img
                  src="https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=150&q=80"
                  alt="keychain"
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <div className="text-left pr-2">
                  <span className="text-[9px] uppercase tracking-wider text-charcoal-muted font-bold">Best Seller</span>
                  <p className="text-xs font-serif font-bold text-primary leading-tight">Floral A-Z Keychain</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* 2. Occasions Categories Showcase */}
      <section className="bg-bg-beige/40 border-y border-border-beige py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">Curated Collections</span>
            <h2 className="text-3xl font-serif font-bold text-primary tracking-wide">Shop By Resin Categories</h2>
            <p className="text-xs md:text-sm text-charcoal-muted leading-relaxed font-medium">
              Explore bespoke pieces curated to capture milestone events, personalized ornaments, and natural flora.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {CATEGORIES.slice(0, 5).map((cat, i) => (
              <Link
                key={cat.id}
                to={`/shop?category=${cat.id}`}
                className="group bg-white border border-border-beige rounded-2xl p-6 text-center hover:bg-white hover:shadow-luxury-gold transition-all duration-300 transform hover:-translate-y-1 flex flex-col items-center justify-between"
              >
                <div className="w-12 h-12 rounded-full bg-bg-warm flex items-center justify-center text-accent group-hover:bg-primary group-hover:text-bg-warm transition-colors duration-300">
                  <Sparkle className="w-5 h-5 animate-pulse" />
                </div>
                <div className="mt-4">
                  <h3 className="font-serif text-sm font-bold text-primary tracking-wide group-hover:text-accent transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-[10px] text-charcoal-muted mt-1 leading-snug line-clamp-2">
                    {cat.description}
                  </p>
                </div>
                <span className="text-[9px] uppercase tracking-wider font-bold text-primary mt-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore <ArrowRight className="w-2.5 h-2.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Popular Products / Best Sellers Grid */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left space-y-2">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">Trending Pieces</span>
            <h2 className="text-3xl font-serif font-bold text-primary tracking-wide">Studio Best Sellers</h2>
          </div>
          <Link
            to="/shop"
            className="text-xs font-bold uppercase tracking-wider text-primary hover:text-accent transition-colors flex items-center gap-1.5"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={(p) => setSelectedProduct(p)}
            />
          ))}
        </div>
      </section>

      {/* 4. Handcrafted Customization Process */}
      <section className="bg-primary text-bg-warm py-20 px-4 md:px-8 relative overflow-hidden">
        {/* Decorative background circle */}
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full border border-white/5 pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full border border-white/5 pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Process narrative */}
          <div className="lg:col-span-4 text-left space-y-4">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">How it works</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-wide">
              The Artisan Curation Cycle
            </h2>
            <p className="text-xs md:text-sm text-bg-warm/75 leading-relaxed font-light">
              Unlike machine-manufactured goods, resin art requires careful chemistry, precise arrangement, and multi-day curing processes. Here is how your love is encased in resin.
            </p>
            <div className="pt-4">
              <Link
                to="/custom-orders"
                className="btn-3d-gold px-8 py-3.5 bg-accent text-primary text-xs font-bold tracking-widest uppercase rounded-full inline-flex items-center gap-2"
              >
                <span>Order Custom Shape</span>
                <MessageSquare className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Process Timeline steps */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
            {steps.map((st) => (
              <div
                key={st.num}
                className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl font-bold text-accent">{st.num}</span>
                  <span className="w-8 h-[1px] bg-white/20" />
                </div>
                <h3 className="font-serif text-base font-bold tracking-wide text-white">{st.title}</h3>
                <p className="text-xs text-bg-warm/70 leading-relaxed font-light">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Luxury Customer Reviews / Testimonials */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="text-[10px] font-bold tracking-widest text-accent uppercase">Loved By Thousands</span>
          <h2 className="text-3xl font-serif font-bold text-primary tracking-wide">Customer Reviews</h2>
          <p className="text-xs md:text-sm text-charcoal-muted leading-relaxed font-medium">
            Read stories of how AK Resin Art preserved floral arrangements and customized name tags.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="bg-white border border-border-beige rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => <Sparkle key={i} className="w-3.5 h-3.5 fill-current" />)}
            </div>
            <p className="text-xs text-charcoal-muted italic leading-relaxed font-medium">
              "The Wedding Garland Preservation Hexagon turned out to be so breathtakingly clear! It is sitting on our living room mantelpiece, and everyone who visits asks where we got it. Thank you AK Resin Art for saving our special day flowers!"
            </p>
            <div className="flex items-center gap-3 pt-2">
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80"
                alt="client"
                className="w-9 h-9 rounded-full object-cover border border-border-beige"
              />
              <div>
                <h4 className="font-serif text-xs font-bold text-primary">Meera & Rohan Deshmukh</h4>
                <span className="text-[9px] text-charcoal-muted">Mumbai, India</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-border-beige rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => <Sparkle key={i} className="w-3.5 h-3.5 fill-current" />)}
            </div>
            <p className="text-xs text-charcoal-muted italic leading-relaxed font-medium">
              "I ordered 6 custom floral alphabet keychains for my bridesmaids. They are incredibly cute, heavy and have real dried rose petals. The gold keychain ring feels very premium. Order confirmation on WhatsApp was fast!"
            </p>
            <div className="flex items-center gap-3 pt-2">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                alt="client"
                className="w-9 h-9 rounded-full object-cover border border-border-beige"
              />
              <div>
                <h4 className="font-serif text-xs font-bold text-primary">Priya Sharma</h4>
                <span className="text-[9px] text-charcoal-muted">New Delhi, India</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-border-beige rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => <Sparkle key={i} className="w-3.5 h-3.5 fill-current" />)}
            </div>
            <p className="text-xs text-charcoal-muted italic leading-relaxed font-medium">
              "The custom agate geode coasters I ordered for my corporate partners were a huge hit. The emerald and gold edge detailing is pure luxury. AK Resin Art accommodated my request for custom double-sided metallic engraving."
            </p>
            <div className="flex items-center gap-3 pt-2">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
                alt="client"
                className="w-9 h-9 rounded-full object-cover border border-border-beige"
              />
              <div>
                <h4 className="font-serif text-xs font-bold text-primary">Vikram Singhania</h4>
                <span className="text-[9px] text-charcoal-muted">Bangalore, India</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ Accordion section */}
      <section className="bg-bg-beige/30 border-y border-border-beige py-16 px-4 md:px-8">
        <div className="max-w-4xl mx-auto space-y-10 text-left">
          <div className="text-center space-y-2 max-w-lg mx-auto">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">Got Questions?</span>
            <h2 className="text-3xl font-serif font-bold text-primary text-center">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white border border-border-beige rounded-2xl overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full p-5 flex items-center justify-between text-left cursor-pointer font-serif font-bold text-sm md:text-base text-primary"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-accent transition-transform duration-300 ${activeFaq === idx ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {activeFaq === idx && (
                    <motion.div
                      className="border-t border-border-beige/50 bg-[#F7F3EE]/30 p-5 text-xs text-charcoal-muted leading-relaxed font-medium"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WhatsApp CTA Banner */}
      <section className="px-4 md:px-8 py-16 max-w-7xl mx-auto">
        <div className="bg-primary text-bg-warm rounded-[2rem] p-8 md:p-14 text-center space-y-6 relative overflow-hidden shadow-luxury">
          {/* Subtle decoration elements */}
          <div className="absolute top-0 left-0 w-24 h-24 bg-[#D4B483]/10 blur-xl rounded-full" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#D4B483]/15 blur-xl rounded-full" />

          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">Create Your Bespoke Artwork</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold leading-tight">
              Looking for something completely custom?
            </h2>
            <p className="text-xs md:text-sm text-bg-warm/80 leading-relaxed font-light">
              We design personalized family plaques, bespoke coffee trays, flower garland casts, and bulk keychains for corporate client gifts. Tell us your design vision on WhatsApp!
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/custom-orders"
                className="btn-3d-gold px-8 py-4 bg-accent text-primary text-xs font-bold tracking-widest uppercase rounded-full flex items-center gap-2 shadow-lg"
              >
                <span>Configure Custom Order</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold tracking-widest uppercase rounded-full flex items-center gap-2 transition-all"
              >
                <span>Direct WhatsApp Chat</span>
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick View Modal Popup context */}
      <QuickViewModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

    </div>
  );
}
