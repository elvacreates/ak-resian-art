import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Eye, ArrowRight, Sparkles } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function ProductCard({ product, onQuickView }) {
  const { toggleWishlist, isInWishlist, openCheckoutForProduct } = useShop();

  const isLiked = isInWishlist(product.id);

  const handleBuyNow = (e) => {
    e.preventDefault();
    e.stopPropagation();
    openCheckoutForProduct(
      product,
      1,
      product.variants[0]?.size || 'Standard',
      product.colors[0] || 'Default',
      '',
      '',
      '',
      ''
    );
  };

  return (
    <motion.div
      className="card-hover-3d bg-white rounded-3xl overflow-hidden border border-border-beige flex flex-col group relative"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
    >
      {/* Product Image Section */}
      <div className="relative aspect-square overflow-hidden bg-bg-warm">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Golden Floating Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10 pointer-events-none">
          <span className="bg-[#3F5745]/90 text-bg-warm text-[9px] uppercase tracking-widest font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 backdrop-blur-sm border border-white/10 shadow-sm">
            <Sparkles className="w-2.5 h-2.5 text-accent animate-pulse" />
            Customizable
          </span>
        </div>

        {/* Wishlist Toggle Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/90 hover:bg-white text-primary border border-border-beige/50 shadow-sm hover:scale-105 transition-all cursor-pointer"
          aria-label="Toggle Wishlist"
        >
          <Heart className={`w-4 h-4 transition-colors ${isLiked ? 'fill-red-500 text-red-500' : 'text-primary'}`} />
        </button>

        {/* Hover overlay panel */}
        <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView(product);
            }}
            className="p-3 bg-white/95 hover:bg-white text-primary hover:text-accent rounded-full border border-border-beige shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 cursor-pointer"
            title="Quick View"
          >
            <Eye className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <Link to={`/product/${product.id}`} className="space-y-1.5 block">
          <span className="text-[10px] uppercase font-bold text-accent tracking-widest block">
            {product.categories[0].replace('-', ' ')}
          </span>
          <h3 className="font-serif text-sm font-bold text-primary leading-snug tracking-wide group-hover:text-accent transition-colors truncate">
            {product.name}
          </h3>
          <p className="text-[11px] text-charcoal-muted line-clamp-2 leading-relaxed">
            {product.tagline || product.description}
          </p>
        </Link>

        {/* Price & Action button footer */}
        <div className="pt-4 mt-4 border-t border-border-beige/50 flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-wider text-charcoal-muted">Starting at</span>
            <span className="font-serif text-base font-bold text-primary">₹{product.price}</span>
          </div>

          <button
            onClick={handleBuyNow}
            className="btn-3d py-2.5 px-4 bg-primary text-white text-[11px] tracking-wider uppercase font-semibold rounded-full flex items-center gap-1.5 cursor-pointer hover:bg-primary-hover shadow-sm"
          >
            <span>Order</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
