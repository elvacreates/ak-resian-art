import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, MapPin, ClipboardList, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function CheckoutDrawer() {
  const { isCheckoutOpen, setIsCheckoutOpen, checkoutItem, handleConfirmOrder } = useShop();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    whatsapp: '',
    email: '',
    house: '',
    street: '',
    area: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India',
    specialInstructions: '',
    giftNote: '',
    photoName: '',
  });

  const [errors, setErrors] = useState({});

  // Reset checkout form when opened/closed
  useEffect(() => {
    if (isCheckoutOpen) {
      setStep(1);
      setErrors({});
    }
  }, [isCheckoutOpen]);

  if (!isCheckoutOpen || !checkoutItem) return null;

  const items = checkoutItem.items;

  // Calculate pricing summary
  const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
  const packaging = items.length * 49; // ₹49 per unique product
  const shipping = subtotal > 1499 ? 0 : 79; // Free shipping above ₹1499, else ₹79 flat
  const discount = subtotal > 1999 ? Math.round(subtotal * 0.1) : 0; // 10% discount for orders above ₹1999
  const total = subtotal + packaging + shipping - discount;

  const orderSummary = { subtotal, packaging, shipping, discount, total };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, photoName: file.name }));
    }
  };

  const validateStep = (currentStep) => {
    const newErrors = {};
    if (currentStep === 1) {
      if (!formData.name.trim()) newErrors.name = 'Full Name is required';
      if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
      if (!formData.whatsapp.trim()) newErrors.whatsapp = 'WhatsApp number is required';
    } else if (currentStep === 2) {
      if (!formData.house.trim()) newErrors.house = 'House/Flat No is required';
      if (!formData.street.trim()) newErrors.street = 'Street details are required';
      if (!formData.area.trim()) newErrors.area = 'Area/Locality is required';
      if (!formData.city.trim()) newErrors.city = 'City is required';
      if (!formData.state.trim()) newErrors.state = 'State is required';
      if (!formData.pincode.trim()) {
        newErrors.pincode = 'Pincode is required';
      } else if (!/^\d{6}$/.test(formData.pincode)) {
        newErrors.pincode = 'Enter a valid 6-digit Pincode';
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(step)) {
      setStep((prev) => prev + 1);
    }
  };

  const handlePrevStep = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep(3)) {
      handleConfirmOrder(formData, orderSummary, items);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end">
        {/* Backdrop */}
        <motion.div
          className="fixed inset-0 bg-primary/30 backdrop-blur-md cursor-pointer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCheckoutOpen(false)}
        />

        {/* Form Panel */}
        <motion.div
          className="relative w-full sm:w-[520px] bg-[#F7F3EE] h-full flex flex-col shadow-2xl border-l border-border-beige z-50"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 26, stiffness: 220 }}
        >
          {/* Header */}
          <div className="p-6 bg-white border-b border-border-beige flex items-center justify-between">
            <div>
              <h2 className="font-serif text-lg font-bold text-primary">WhatsApp Checkout</h2>
              <p className="text-xs text-charcoal-muted mt-0.5">Secure bespoke ordering via WhatsApp</p>
            </div>
            <button
              onClick={() => setIsCheckoutOpen(false)}
              className="p-2 rounded-full hover:bg-bg-warm transition-colors cursor-pointer text-charcoal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Indicator */}
          <div className="px-6 py-4 bg-bg-beige/40 border-b border-border-beige flex justify-between text-xs font-semibold text-charcoal-muted select-none">
            <span className={`flex items-center gap-1.5 ${step >= 1 ? 'text-primary' : ''}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 1 ? 'bg-primary text-white' : step > 1 ? 'bg-emerald-600 text-white' : 'bg-white border'}`}>1</span>
              Details
            </span>
            <span className={`flex items-center gap-1.5 ${step >= 2 ? 'text-primary' : ''}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 2 ? 'bg-primary text-white' : step > 2 ? 'bg-emerald-600 text-white' : 'bg-white border'}`}>2</span>
              Address
            </span>
            <span className={`flex items-center gap-1.5 ${step >= 3 ? 'text-primary' : ''}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 3 ? 'bg-primary text-white' : 'bg-white border'}`}>3</span>
              Invoice Summary
            </span>
          </div>

          {/* Form Content */}
          <div className="flex-1 overflow-y-auto p-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* STEP 1: Contact Details */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <h3 className="font-serif text-base font-bold text-primary flex items-center gap-2 mb-2">
                    <User className="w-4.5 h-4.5 text-accent" />
                    Customer Details
                  </h3>

                  <div>
                    <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full px-4 py-3 rounded-xl text-sm"
                    />
                    {errors.name && <span className="text-[11px] text-red-600 mt-1 block">{errors.name}</span>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="10-digit number"
                        className="w-full px-4 py-3 rounded-xl text-sm"
                      />
                      {errors.phone && <span className="text-[11px] text-red-600 mt-1 block">{errors.phone}</span>}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">WhatsApp Number *</label>
                      <input
                        type="tel"
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={handleInputChange}
                        placeholder="WhatsApp contact"
                        className="w-full px-4 py-3 rounded-xl text-sm"
                      />
                      {errors.whatsapp && <span className="text-[11px] text-red-600 mt-1 block">{errors.whatsapp}</span>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">Email Address (Optional)</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="aarav@domain.com"
                      className="w-full px-4 py-3 rounded-xl text-sm"
                    />
                  </div>

                  <div className="pt-2">
                    <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">Reference Image Upload (Optional)</label>
                    <div className="relative border border-dashed border-border-beige bg-white rounded-xl p-4 text-center hover:bg-bg-beige/20 transition-all cursor-pointer">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <span className="text-xs text-charcoal-muted">
                        {formData.photoName ? (
                          <span className="text-emerald-700 font-medium">✓ Selected: {formData.photoName}</span>
                        ) : (
                          'Click to attach photo reference (Optional)'
                        )}
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: Delivery Address */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <h3 className="font-serif text-base font-bold text-primary flex items-center gap-2 mb-2">
                    <MapPin className="w-4.5 h-4.5 text-accent" />
                    Delivery Address
                  </h3>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-1">
                      <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">House/Flat No *</label>
                      <input
                        type="text"
                        name="house"
                        value={formData.house}
                        onChange={handleInputChange}
                        placeholder="e.g. A-402"
                        className="w-full px-4 py-3 rounded-xl text-sm"
                      />
                      {errors.house && <span className="text-[11px] text-red-600 mt-1 block">{errors.house}</span>}
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">Street/Building *</label>
                      <input
                        type="text"
                        name="street"
                        value={formData.street}
                        onChange={handleInputChange}
                        placeholder="e.g. Palm Heights, Linking Road"
                        className="w-full px-4 py-3 rounded-xl text-sm"
                      />
                      {errors.street && <span className="text-[11px] text-red-600 mt-1 block">{errors.street}</span>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">Area / Locality / Landmark *</label>
                    <input
                      type="text"
                      name="area"
                      value={formData.area}
                      onChange={handleInputChange}
                      placeholder="e.g. Near HDFC Bank, Bandra West"
                      className="w-full px-4 py-3 rounded-xl text-sm"
                    />
                    {errors.area && <span className="text-[11px] text-red-600 mt-1 block">{errors.area}</span>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">City *</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="e.g. Mumbai"
                        className="w-full px-4 py-3 rounded-xl text-sm"
                      />
                      {errors.city && <span className="text-[11px] text-red-600 mt-1 block">{errors.city}</span>}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">State *</label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        placeholder="e.g. Maharashtra"
                        className="w-full px-4 py-3 rounded-xl text-sm"
                      />
                      {errors.state && <span className="text-[11px] text-red-600 mt-1 block">{errors.state}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">Pincode *</label>
                      <input
                        type="text"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handleInputChange}
                        placeholder="6-digit PIN code"
                        maxLength="6"
                        className="w-full px-4 py-3 rounded-xl text-sm"
                      />
                      {errors.pincode && <span className="text-[11px] text-red-600 mt-1 block">{errors.pincode}</span>}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">Country</label>
                      <input
                        type="text"
                        name="country"
                        value={formData.country}
                        disabled
                        className="w-full px-4 py-3 rounded-xl text-sm bg-bg-beige text-charcoal-muted cursor-not-allowed font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">Gift Card Note (Optional)</label>
                    <textarea
                      name="giftNote"
                      value={formData.giftNote}
                      onChange={handleInputChange}
                      placeholder="Add a sweet message if this is a gift..."
                      rows="2"
                      className="w-full px-4 py-3 rounded-xl text-sm"
                    />
                  </div>
                </motion.div>
              )}

              {/* STEP 3: Order Summary / Professional Invoice */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="space-y-4"
                >
                  <h3 className="font-serif text-base font-bold text-primary flex items-center gap-2 mb-1">
                    <ClipboardList className="w-4.5 h-4.5 text-accent" />
                    Review Professional Invoice
                  </h3>

                  {/* Products summary list */}
                  <div className="bg-white border border-border-beige rounded-2xl p-4 divide-y divide-border-beige/50">
                    {items.map((item, idx) => (
                      <div key={idx} className="py-2.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3 text-xs">
                        <div>
                          <p className="font-serif text-sm font-bold text-primary">{item.name}</p>
                          <p className="text-charcoal-muted mt-0.5">
                            Size: {item.variant} | Color: {item.color}
                          </p>
                          {item.customName && (
                            <p className="text-[10px] text-accent mt-0.5">Customization: <b>"{item.customName}"</b></p>
                          )}
                          <p className="text-[10px] text-charcoal-muted mt-0.5">Quantity: {item.quantity}</p>
                        </div>
                        <span className="font-serif font-bold text-primary shrink-0">₹{item.totalPrice}</span>
                      </div>
                    ))}
                  </div>

                  {/* Customer / Address summary block */}
                  <div className="bg-white border border-border-beige rounded-2xl p-4 text-xs space-y-2">
                    <p className="font-bold text-primary border-b border-border-beige/50 pb-1.5">Delivery Details</p>
                    <p><b className="text-charcoal-muted">Recipient:</b> {formData.name} ({formData.phone})</p>
                    <p>
                      <b className="text-charcoal-muted">Address:</b> {formData.house}, {formData.street}, {formData.area}, {formData.city}, {formData.state} - {formData.pincode}
                    </p>
                    {formData.giftNote && (
                      <p className="bg-bg-warm/50 p-2 rounded italic text-[11px] border-l-2 border-accent">
                        "Gift Note: {formData.giftNote}"
                      </p>
                    )}
                  </div>

                  {/* Pricing Breakdown Invoice */}
                  <div className="bg-white border border-border-beige rounded-2xl p-5 shadow-sm space-y-3">
                    <p className="font-serif text-sm font-bold text-primary border-b border-border-beige pb-2 text-center">
                      AK RESIN ART INVOICE
                    </p>

                    <div className="space-y-2 text-xs text-charcoal-muted font-medium">
                      <div className="flex justify-between">
                        <span>Items Subtotal</span>
                        <span className="text-charcoal font-bold">₹{subtotal}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Luxury Handmade Packaging</span>
                        <span className="text-charcoal font-bold">₹{packaging}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Secure Shipping (Flat Rate)</span>
                        <span className="text-charcoal font-bold">
                          {shipping === 0 ? <b className="text-emerald-700">FREE</b> : `₹${shipping}`}
                        </span>
                      </div>
                      {discount > 0 && (
                        <div className="flex justify-between text-emerald-700 font-semibold bg-emerald-50 px-2 py-1 rounded">
                          <span>Special Order Discount (10% Off)</span>
                          <span>-₹{discount}</span>
                        </div>
                      )}
                    </div>

                    <div className="border-t border-dashed border-border-beige pt-3 flex justify-between items-center">
                      <span className="font-serif text-sm font-bold text-primary uppercase tracking-wide">Total Payable</span>
                      <span className="font-serif text-lg font-bold text-emerald-800">₹{total}</span>
                    </div>
                  </div>

                  {/* Special instructions */}
                  <div>
                    <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">Special Instructions for Artist (Optional)</label>
                    <textarea
                      name="specialInstructions"
                      value={formData.specialInstructions}
                      onChange={handleInputChange}
                      placeholder="e.g. Please put slightly more gold leaf flakes, or pack carefully for anniversary gift..."
                      rows="2"
                      className="w-full px-4 py-3 rounded-xl text-sm"
                    />
                  </div>

                  {/* Warning disclaimer */}
                  <div className="p-3 bg-accent/10 border border-accent/20 rounded-xl text-[10.5px] text-amber-900 leading-relaxed font-medium">
                    <b>No Online Payment:</b> Confirming order opens WhatsApp. We will verify custom text details, finalize flower patterns (for preservations), and share account details/UPI QR Code directly.
                  </div>
                </motion.div>
              )}

            </form>
          </div>

          {/* Sticky Action Footer */}
          <div className="p-6 bg-white border-t border-border-beige flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={handlePrevStep}
                className="py-3 px-5 border border-border-beige rounded-full text-xs font-semibold text-primary hover:bg-bg-warm transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="btn-3d py-3.5 px-6 bg-primary text-white text-xs font-semibold tracking-wider uppercase rounded-full flex items-center gap-1.5 cursor-pointer ml-auto"
              >
                Continue
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="btn-3d py-3.5 px-8 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold tracking-wider uppercase rounded-full flex items-center gap-2 cursor-pointer ml-auto shadow-md"
              >
                <CheckCircle className="w-4 h-4" />
                Confirm Order on WhatsApp
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
