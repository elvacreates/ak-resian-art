import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Star, ShoppingBag, Eye } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function QuickViewModal({ product, isOpen, onClose }) {
  const { toggleWishlist, isInWishlist, addToCart, openCheckoutForProduct } = useShop();
  
  if (!product || !isOpen) return null;

  const [selectedSize, setSelectedSize] = useState(product.variants[0]?.size || '');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [customName, setCustomName] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [activeImage, setActiveImage] = useState(product.image);

  useEffect(() => {
    setSelectedSize(product.variants[0]?.size || '');
    setSelectedColor(product.colors[0] || '');
    setQuantity(1);
    setCustomName('');
    setCustomMessage('');
    setActiveImage(product.image);
  }, [product, isOpen]);

  const sizePriceOffset = selectedSize 
    ? (product.variants.find(v => v.size === selectedSize)?.priceOffset || 0) 
    : 0;
  const currentUnitPrice = product.price + sizePriceOffset;
  const totalPrice = currentUnitPrice * quantity;

  const handleAddToBag = () => {
    addToCart(
      product,
      quantity,
      selectedSize,
      selectedColor,
      customName,
      customMessage,
      '',
      ''
    );
    onClose();
  };

  const handleBuyNow = () => {
    openCheckoutForProduct(
      product,
      quantity,
      selectedSize,
      selectedColor,
      customName,
      customMessage,
      '',
      ''
    );
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          className="fixed inset-0 bg-primary/30 backdrop-blur-md cursor-pointer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal Window */}
        <motion.div
          className="bg-[#F7F3EE] rounded-3xl overflow-hidden max-w-4xl w-full max-h-[90vh] flex flex-col md:flex-row shadow-2xl relative border border-border-beige z-50"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ type: 'spring', damping: 25 }}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-white text-charcoal border border-border-beige/50 shadow-sm transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: Images */}
          <div className="w-full md:w-1/2 p-6 flex flex-col justify-between bg-white border-r border-border-beige">
            <div className="aspect-square w-full rounded-2xl overflow-hidden relative border border-border-beige">
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-500 hover:scale-105"
              />
              <button
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-white hover:bg-bg-warm text-charcoal border border-border-beige shadow-sm transition-all cursor-pointer"
              >
                <Heart className={`w-4.5 h-4.5 transition-colors ${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : 'text-primary'}`} />
              </button>
            </div>

            {/* Thumbnail carousel selector */}
            {product.images && product.images.length > 1 && (
              <div className="flex gap-2.5 mt-4 overflow-x-auto pb-1">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(img)}
                    className={`w-14 h-14 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                      activeImage === img ? 'border-accent scale-102 shadow-sm' : 'border-border-beige hover:border-accent/40'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Customization Forms & Buy buttons */}
          <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto flex flex-col justify-between max-h-[85vh] md:max-h-none">
            <div className="space-y-4">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-accent bg-accent/15 px-2.5 py-1 rounded-full border border-accent/20">
                  {product.categories.map(c => c.replace('-', ' ')).join(' • ')}
                </span>
                <h2 className="font-serif text-xl md:text-2xl font-bold text-primary mt-2.5 leading-snug">
                  {product.name}
                </h2>
                
                {/* Rating & count */}
                <div className="flex items-center gap-1.5 mt-2">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-charcoal">{product.rating}</span>
                  <span className="text-[11px] text-charcoal-muted">({product.reviewsCount} verified reviews)</span>
                </div>
              </div>

              {/* Price Tag */}
              <div className="flex items-baseline gap-2 py-1.5 border-y border-border-beige/50">
                <span className="text-xl md:text-2xl font-serif font-bold text-primary">₹{totalPrice}</span>
                {quantity > 1 && (
                  <span className="text-xs text-charcoal-muted">
                    (₹{currentUnitPrice} each)
                  </span>
                )}
              </div>

              <p className="text-xs text-charcoal-muted leading-relaxed font-medium">
                {product.description}
              </p>

              {/* Dynamic selections */}
              <div className="space-y-3">
                {/* Size selections */}
                {product.variants && product.variants.length > 0 && product.variants[0].size !== 'Standard' && (
                  <div>
                    <label className="block text-[10px] font-bold text-charcoal uppercase tracking-wider mb-1.5">Select Size</label>
                    <div className="flex flex-wrap gap-2">
                      {product.variants.map((v) => (
                        <button
                          key={v.size}
                          onClick={() => setSelectedSize(v.size)}
                          className={`px-3 py-2 text-xs rounded-xl border font-semibold transition-all ${
                            selectedSize === v.size
                              ? 'border-primary bg-primary text-white shadow-sm'
                              : 'border-border-beige bg-white text-charcoal hover:border-accent/40'
                          }`}
                        >
                          {v.size} {v.priceOffset > 0 ? `(+₹${v.priceOffset})` : ''}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Color choices */}
                {product.colors && product.colors.length > 0 && (
                  <div>
                    <label className="block text-[10px] font-bold text-charcoal uppercase tracking-wider mb-1.5">Color Palette Accents</label>
                    <div className="flex flex-wrap gap-2">
                      {product.colors.map((c) => (
                        <button
                          key={c}
                          onClick={() => setSelectedColor(c)}
                          className={`px-3 py-2 text-xs rounded-xl border font-semibold transition-all ${
                            selectedColor === c
                              ? 'border-primary bg-primary text-white shadow-sm'
                              : 'border-border-beige bg-white text-charcoal hover:border-accent/40'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Customizations engraving text */}
                {product.customizationOptions.requiresName && (
                  <div>
                    <label className="block text-[10px] font-bold text-charcoal uppercase tracking-wider mb-1">
                      Engraving Name / Initial Selection *
                    </label>
                    <input
                      type="text"
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      placeholder="e.g. A & K, or Aarav"
                      maxLength="30"
                      className="w-full px-3 py-2.5 rounded-xl text-xs"
                    />
                  </div>
                )}

                {product.customizationOptions.requiresMessage && (
                  <div>
                    <label className="block text-[10px] font-bold text-charcoal uppercase tracking-wider mb-1">
                      Custom Greeting / Gift Note Message
                    </label>
                    <textarea
                      value={customMessage}
                      onChange={(e) => setCustomMessage(e.target.value)}
                      placeholder="Message for tag, plaque or card..."
                      rows="2"
                      className="w-full px-3 py-2.5 rounded-xl text-xs"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Quantity Selector & Action CTAs */}
            <div className="pt-6 border-t border-border-beige mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-charcoal uppercase tracking-wider">Quantity</span>
                <div className="flex items-center bg-white border border-border-beige rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="px-3 py-1.5 text-sm hover:bg-bg-beige text-primary font-bold cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-4 py-1.5 text-xs text-charcoal font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(q => q + 1)}
                    className="px-3 py-1.5 text-sm hover:bg-bg-beige text-primary font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleAddToBag}
                  className="py-3 border border-border-beige rounded-full text-xs font-semibold text-primary hover:bg-bg-warm transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Add to Bag
                </button>
                <button
                  onClick={handleBuyNow}
                  className="btn-3d py-3 bg-primary text-white rounded-full text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Order Now
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
