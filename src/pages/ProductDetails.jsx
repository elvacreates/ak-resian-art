import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Heart, Star, Sparkles, ShoppingBag, ArrowLeft, ShieldAlert, Award, Compass, Sparkle, Upload, Calendar } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useShop } from '../context/ShopContext';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleWishlist, isInWishlist, addToCart, openCheckoutForProduct } = useShop();

  const product = PRODUCTS.find((p) => p.id === id);

  // Redirect if product not found
  useEffect(() => {
    if (!product) {
      navigate('/shop');
    }
  }, [product, navigate]);

  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState(product.variants[0]?.size || '');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [customName, setCustomName] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [photoName, setPhotoName] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [activeImage, setActiveImage] = useState(product.image);
  const [zoomStyle, setZoomStyle] = useState({ display: 'none', transform: 'scale(1)' });

  useEffect(() => {
    setSelectedSize(product.variants[0]?.size || '');
    setSelectedColor(product.colors[0] || '');
    setQuantity(1);
    setCustomName('');
    setCustomMessage('');
    setPhotoName('');
    setDeliveryDate('');
    setActiveImage(product.image);
  }, [product]);

  const sizePriceOffset = selectedSize 
    ? (product.variants.find(v => v.size === selectedSize)?.priceOffset || 0) 
    : 0;
  const currentUnitPrice = product.price + sizePriceOffset;
  const totalPrice = currentUnitPrice * quantity;

  const isLiked = isInWishlist(product.id);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhotoName(file.name);
    }
  };

  const handleAddToBag = () => {
    addToCart(
      product,
      quantity,
      selectedSize,
      selectedColor,
      customName,
      customMessage,
      photoName,
      deliveryDate
    );
  };

  const handleBuyNow = () => {
    openCheckoutForProduct(
      product,
      quantity,
      selectedSize,
      selectedColor,
      customName,
      customMessage,
      photoName,
      deliveryDate
    );
  };

  // Image Zoom Interactions
  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomStyle({
      display: 'block',
      transform: 'scale(2)',
      transformOrigin: `${x}% ${y}%`
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none', transform: 'scale(1)' });
  };

  return (
    <div className="min-h-screen pb-20 pt-32 px-4 md:px-8 max-w-7xl mx-auto text-left">
      
      {/* Back Button */}
      <div className="mb-6">
        <Link
          to="/shop"
          className="text-xs font-bold uppercase tracking-wider text-primary hover:text-accent transition-colors inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Shop Catalog
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Gallery & Craft details */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white border border-border-beige rounded-3xl p-6 space-y-6">
            
            {/* Interactive Image Frame with Zoom */}
            <div
              className="relative aspect-square w-full rounded-2xl overflow-hidden border border-border-beige cursor-zoom-in"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-200"
                style={zoomStyle.display === 'block' ? { transform: zoomStyle.transform, transformOrigin: zoomStyle.transformOrigin } : {}}
              />

              <button
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-4 right-4 z-10 p-3 rounded-full bg-white hover:bg-bg-warm text-primary border border-border-beige shadow-sm transition-all cursor-pointer"
                aria-label="Toggle Wishlist"
              >
                <Heart className={`w-5 h-5 transition-colors ${isLiked ? 'fill-red-500 text-red-500' : 'text-primary'}`} />
              </button>
            </div>

            {/* Thumbnail carousel selector */}
            {product.images && product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(img)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                      activeImage === img ? 'border-accent scale-102 shadow-sm' : 'border-border-beige hover:border-accent/40'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Craft features card */}
          <div className="bg-white border border-border-beige rounded-3xl p-6 space-y-4">
            <h3 className="font-serif text-base font-bold text-primary flex items-center gap-2">
              <Compass className="w-4.5 h-4.5 text-accent" />
              Craftsmanship Details
            </h3>
            <ul className="space-y-2.5 text-xs text-charcoal-muted leading-relaxed font-medium pl-1">
              {product.details.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <Sparkle className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Customization Panel */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white border border-border-beige rounded-3xl p-6 md:p-8 space-y-6">
            
            {/* Header info */}
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-accent bg-accent/15 px-3 py-1.5 rounded-full border border-accent/20">
                {product.categories.map(c => c.replace('-', ' ')).join(' • ')}
              </span>
              
              <h1 className="font-serif text-2xl md:text-3xl font-bold text-primary mt-3.5 leading-snug">
                {product.name}
              </h1>

              {/* Tagline */}
              <p className="text-xs text-accent italic mt-1 font-semibold">
                "{product.tagline || product.description}"
              </p>

              {/* Ratings */}
              <div className="flex items-center gap-1.5 mt-3">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                </div>
                <span className="text-xs font-semibold text-charcoal">{product.rating}</span>
                <span className="text-[11px] text-charcoal-muted">({product.reviewsCount} verified customer reviews)</span>
              </div>
            </div>

            {/* Price section */}
            <div className="py-4 border-y border-border-beige/50 flex items-center justify-between">
              <div>
                <span className="text-[9px] uppercase tracking-wider text-charcoal-muted block">Total Payable</span>
                <span className="font-serif text-2xl font-bold text-primary">₹{totalPrice}</span>
              </div>
              <div className="text-right">
                <span className="text-[9px] uppercase tracking-wider text-charcoal-muted block">Unit Price</span>
                <span className="text-xs font-semibold text-charcoal">₹{currentUnitPrice}</span>
              </div>
            </div>

            <p className="text-xs text-charcoal-muted leading-relaxed font-medium">
              {product.description}
            </p>

            {/* Form Selection Accents */}
            <div className="space-y-4 pt-2">
              
              {/* Sizes Selector */}
              {product.variants && product.variants.length > 0 && product.variants[0].size !== 'Standard' && (
                <div>
                  <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-2">1. Choose Size Option</label>
                  <div className="flex flex-wrap gap-2.5">
                    {product.variants.map((v) => (
                      <button
                        key={v.size}
                        onClick={() => setSelectedSize(v.size)}
                        className={`px-4 py-2.5 text-xs rounded-xl border font-semibold transition-all cursor-pointer ${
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

              {/* Color Selector */}
              {product.colors && product.colors.length > 0 && (
                <div>
                  <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-2">2. Color Palette Theme</label>
                  <div className="flex flex-wrap gap-2.5">
                    {product.colors.map((c) => (
                      <button
                        key={c}
                        onClick={() => setSelectedColor(c)}
                        className={`px-4 py-2.5 text-xs rounded-xl border font-semibold transition-all cursor-pointer ${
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

              {/* Custom Names text */}
              {product.customizationOptions.requiresName && (
                <div>
                  <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">
                    3. Personalized Name Engraving *
                  </label>
                  <input
                    type="text"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder="e.g. Rahul & Sunita, or S (Initial)"
                    maxLength="35"
                    className="w-full px-4 py-3 rounded-xl text-xs"
                  />
                  <span className="text-[10px] text-charcoal-muted mt-1 block">Maximum 35 characters. Engraved in high-grade cursive typography.</span>
                </div>
              )}

              {/* Custom message text box */}
              {product.customizationOptions.requiresMessage && (
                <div>
                  <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">
                    4. Message for Tag Plate / Gift Card
                  </label>
                  <textarea
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    placeholder="Provide greeting note, date of anniversary or plaque details..."
                    rows="3"
                    className="w-full px-4 py-3 rounded-xl text-xs"
                  />
                </div>
              )}

              {/* Image upload placeholder */}
              {product.customizationOptions.requiresPhoto && (
                <div>
                  <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">
                    5. Upload Reference Photo (Optional)
                  </label>
                  <div className="relative border border-dashed border-border-beige bg-white rounded-xl p-4 text-center hover:bg-bg-beige/20 transition-all cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <Upload className="w-5 h-5 text-accent mx-auto mb-1.5" />
                    <span className="text-xs text-charcoal-muted font-medium">
                      {photoName ? (
                        <span className="text-emerald-700 font-bold">✓ Selected: {photoName}</span>
                      ) : (
                        'Click to attach image file (Optional)'
                      )}
                    </span>
                  </div>
                </div>
              )}

              {/* Target Delivery Date selection */}
              <div>
                <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-accent" />
                  Target Delivery Date (Optional)
                </label>
                <input
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-xs"
                />
              </div>

            </div>

            {/* Estimated delivery timeline alerts */}
            <div className="p-4 bg-bg-beige/40 rounded-2xl text-[11px] text-charcoal-muted leading-relaxed font-semibold flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-accent shrink-0" />
              <div>
                <p className="text-primary font-bold">Estimated Handcrafting Timeline</p>
                <p className="mt-0.5 font-medium">{product.deliveryTimeline}</p>
              </div>
            </div>

            {/* Quantity Selector & Action buttons */}
            <div className="pt-6 border-t border-border-beige flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-charcoal uppercase tracking-wider">Quantity</span>
                <div className="flex items-center bg-white border border-border-beige rounded-xl overflow-hidden shadow-sm">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="px-3 py-2 text-sm hover:bg-bg-beige text-primary font-bold cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 text-xs text-charcoal font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(q => q + 1)}
                    className="px-3 py-2 text-sm hover:bg-bg-beige text-primary font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex gap-3 w-full sm:w-auto">
                <button
                  onClick={handleAddToBag}
                  className="flex-1 sm:flex-none py-3.5 px-6 border border-border-beige rounded-full text-xs font-semibold text-primary hover:bg-bg-warm transition-colors cursor-pointer flex items-center justify-center gap-1.5 bg-white"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Bag
                </button>
                <button
                  onClick={handleBuyNow}
                  className="btn-3d flex-1 sm:flex-none py-3.5 px-8 bg-primary text-white rounded-full text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Buy Now
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
