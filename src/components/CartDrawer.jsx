import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Calendar, ShoppingBag, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function CartDrawer() {
  const { isCartOpen, setIsCartOpen, cart, removeFromCart, openCheckoutForCart } = useShop();

  const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  const drawerVariants = {
    hidden: { x: '100%' },
    visible: { x: 0 }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay backdrop */}
          <motion.div
            className="fixed inset-0 bg-primary/20 backdrop-blur-sm z-50 cursor-pointer"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={() => setIsCartOpen(false)}
          />

          {/* Cart Drawer */}
          <motion.div
            className="fixed right-0 top-0 h-full w-full sm:w-[480px] bg-[#F7F3EE] shadow-2xl z-50 flex flex-col border-l border-border-beige"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          >
            {/* Header */}
            <div className="p-6 border-b border-border-beige flex items-center justify-between bg-white">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <h2 className="font-serif text-lg font-bold text-primary tracking-wide">Your Shopping Bag</h2>
                <span className="bg-bg-beige text-primary px-2.5 py-0.5 rounded-full text-xs font-semibold">
                  {cart.length}
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full hover:bg-bg-warm text-charcoal transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 bg-white border border-border-beige rounded-full flex items-center justify-center animate-float">
                    <ShoppingBag className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-serif text-lg text-primary font-medium">Your bag is empty</p>
                    <p className="text-sm text-charcoal-muted mt-1 max-w-[280px]">
                      Discover our collections and add handmade resin art to your cart.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="btn-3d bg-primary text-white text-xs tracking-widest uppercase font-medium px-6 py-3 rounded-full cursor-pointer"
                  >
                    Start Browsing
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.cartId}
                    className="bg-white border border-border-beige rounded-2xl p-4 flex gap-4 relative shadow-sm hover:shadow-md transition-shadow"
                  >
                    {/* Product Image */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-xl object-cover border border-border-beige"
                    />

                    {/* Details */}
                    <div className="flex-1 min-w-0 pr-6">
                      <h3 className="font-serif text-sm font-bold text-primary leading-snug truncate">
                        {item.name}
                      </h3>
                      
                      <div className="flex flex-wrap gap-x-3 text-[11px] text-charcoal-muted mt-1 font-medium">
                        <span>Variant: <b className="text-primary">{item.variant}</b></span>
                        <span>Color: <b className="text-primary">{item.color}</b></span>
                      </div>

                      {/* Customization Summaries */}
                      {(item.customName || item.customMessage || item.photoName || item.deliveryDate) && (
                        <div className="mt-2.5 pt-2 border-t border-dashed border-border-beige space-y-1 text-[11px] text-charcoal-muted">
                          {item.customName && (
                            <div className="flex items-center gap-1.5">
                              <span className="font-medium text-accent">Customization:</span>
                              <span className="font-semibold text-primary truncate max-w-[200px]">{item.customName}</span>
                            </div>
                          )}
                          {item.customMessage && (
                            <div className="flex items-start gap-1">
                              <span className="font-medium text-accent shrink-0">Gift Note:</span>
                              <span className="italic truncate max-w-[200px]">{item.customMessage}</span>
                            </div>
                          )}
                          {item.photoName && (
                            <span className="block text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded w-fit border border-emerald-100">
                              ✓ Reference Photo Attached
                            </span>
                          )}
                          {item.deliveryDate && (
                            <div className="flex items-center gap-1 text-primary">
                              <Calendar className="w-3 h-3 shrink-0" />
                              <span>Need by: {item.deliveryDate}</span>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="flex justify-between items-center mt-3">
                        <span className="text-xs text-charcoal-muted">
                          Qty: <b>{item.quantity}</b>
                        </span>
                        <span className="font-serif text-sm font-bold text-primary">
                          ₹{item.totalPrice}
                        </span>
                      </div>
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={() => removeFromCart(item.cartId)}
                      className="absolute top-4 right-4 p-1.5 rounded-full text-charcoal-muted hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                      aria-label="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary & Redirect */}
            {cart.length > 0 && (
              <div className="p-6 bg-white border-t border-border-beige space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-charcoal-muted font-medium">Estimated Subtotal</span>
                  <span className="font-serif text-xl font-bold text-primary">₹{subtotal}</span>
                </div>
                <p className="text-[11px] text-charcoal-muted leading-relaxed">
                  * Shipping, packaging, and custom design discounts will be computed in the next step. Order fulfillment is completed on WhatsApp.
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="py-3.5 border border-border-beige text-xs tracking-wider uppercase font-semibold text-primary rounded-full hover:bg-bg-warm transition-colors cursor-pointer text-center"
                  >
                    Keep Browsing
                  </button>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      openCheckoutForCart();
                    }}
                    className="btn-3d py-3.5 bg-primary text-white text-xs tracking-wider uppercase font-semibold rounded-full flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Order Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
