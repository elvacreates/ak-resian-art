import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Heart, Check, Grid, RefreshCw } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/products';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { useShop } from '../context/ShopContext';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { wishlist } = useShop();

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Sync category state from URL query parameters
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const filterParam = searchParams.get('filter');
    
    if (categoryParam) {
      setSelectedCategory(categoryParam);
      setShowWishlistOnly(false);
    } else if (filterParam === 'wishlist') {
      setShowWishlistOnly(true);
      setSelectedCategory('all');
    } else {
      setSelectedCategory('all');
      setShowWishlistOnly(false);
    }
  }, [searchParams]);

  // Handle category button click
  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    setShowWishlistOnly(false);
    
    if (categoryId === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', categoryId);
    }
    searchParams.delete('filter');
    setSearchParams(searchParams);
  };

  // Toggle wishlist-only view
  const handleWishlistToggle = () => {
    const nextState = !showWishlistOnly;
    setShowWishlistOnly(nextState);
    setSelectedCategory('all');
    
    if (nextState) {
      searchParams.set('filter', 'wishlist');
      searchParams.delete('category');
    } else {
      searchParams.delete('filter');
    }
    setSearchParams(searchParams);
  };

  // Reset all filters
  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSortBy('featured');
    setShowWishlistOnly(false);
    setSearchParams({});
  };

  // Filter & Sort products
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.categories.includes(selectedCategory);
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesWishlist = !showWishlistOnly || wishlist.includes(product.id);
    
    return matchesCategory && matchesSearch && matchesWishlist;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // Default Featured sorting
  });

  return (
    <div className="min-h-screen pb-16 pt-32 px-4 md:px-8 max-w-7xl mx-auto space-y-8 text-left">
      
      {/* Page Header */}
      <div className="space-y-2 border-b border-border-beige pb-6">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary">
          {showWishlistOnly ? 'Your Curated Wishlist' : 'The Resin Art Boutique'}
        </h1>
        <p className="text-xs md:text-sm text-charcoal-muted max-w-2xl font-medium">
          {showWishlistOnly
            ? 'Browse your saved premium custom selections and place orders directly on WhatsApp.'
            : 'Explore our catalog of personalized keyrings, botanical preservation frames, geode agate coasters, and luxury flower block casts.'
          }
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* Sidebar Filters */}
        <div className="space-y-6 lg:sticky lg:top-32 bg-white border border-border-beige p-6 rounded-3xl">
          <div className="flex items-center justify-between border-b border-border-beige/50 pb-4">
            <h2 className="font-serif text-sm font-bold text-primary flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-accent" />
              Filter Catalog
            </h2>
            <button
              onClick={resetFilters}
              className="text-[10px] uppercase font-bold text-accent hover:text-accent-hover transition-colors flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-2.5 h-2.5" />
              Reset All
            </button>
          </div>

          {/* Search box */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search custom items..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs bg-bg-warm/30"
            />
            <Search className="w-3.5 h-3.5 text-charcoal-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>

          {/* Wishlist filter toggle */}
          <div>
            <button
              onClick={handleWishlistToggle}
              className={`w-full flex items-center justify-between p-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                showWishlistOnly
                  ? 'border-primary bg-primary text-white'
                  : 'border-border-beige hover:border-accent/40 bg-bg-warm/10 text-primary'
              }`}
            >
              <span className="flex items-center gap-2">
                <Heart className={`w-3.5 h-3.5 ${showWishlistOnly ? 'fill-white text-white' : 'text-accent'}`} />
                Wishlist Items Only
              </span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] ${showWishlistOnly ? 'bg-white text-primary' : 'bg-bg-beige text-primary'}`}>
                {wishlist.length}
              </span>
            </button>
          </div>

          {/* Categories select list */}
          <div className="space-y-2.5">
            <h3 className="text-[10px] font-bold text-charcoal uppercase tracking-wider">Browse Collections</h3>
            <div className="flex flex-col gap-1.5">
              <button
                onClick={() => handleCategorySelect('all')}
                className={`w-full text-left px-3 py-2 text-xs rounded-xl font-medium flex items-center justify-between transition-all cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-bg-beige text-accent font-bold'
                    : 'hover:bg-bg-warm/40 text-charcoal'
                }`}
              >
                <span>All Artworks</span>
                {selectedCategory === 'all' && <Check className="w-3 h-3" />}
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategorySelect(cat.id)}
                  className={`w-full text-left px-3 py-2 text-xs rounded-xl font-medium flex items-center justify-between transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-bg-beige text-accent font-bold'
                      : 'hover:bg-bg-warm/40 text-charcoal'
                  }`}
                >
                  <span>{cat.name}</span>
                  {selectedCategory === cat.id && <Check className="w-3 h-3" />}
                </button>
              ))}
            </div>
          </div>

          {/* Sorting */}
          <div className="space-y-2.5">
            <h3 className="text-[10px] font-bold text-charcoal uppercase tracking-wider">Sort By</h3>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl text-xs bg-bg-warm/30 border border-border-beige"
            >
              <option value="featured">Featured Collections</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
            </select>
          </div>
        </div>

        {/* Product Grid Area */}
        <div className="lg:col-span-3 space-y-6">
          
          <div className="flex justify-between items-center text-xs text-charcoal-muted font-medium bg-white border border-border-beige px-6 py-3 rounded-2xl">
            <span className="flex items-center gap-1">
              <Grid className="w-3.5 h-3.5 text-accent" />
              Showing <b>{filteredProducts.length}</b> premium items
            </span>
            <span>All items are customizable</span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-border-beige rounded-[2rem] p-12 text-center space-y-4">
              <div className="w-16 h-16 bg-bg-warm border border-border-beige rounded-full flex items-center justify-center mx-auto">
                <Search className="w-6 h-6 text-accent" />
              </div>
              <div className="max-w-md mx-auto space-y-2">
                <h3 className="font-serif text-lg font-bold text-primary">No Artworks Found</h3>
                <p className="text-xs text-charcoal-muted leading-relaxed">
                  We couldn't find any products matching your current filters. Try resetting search fields or wishlist selection.
                </p>
              </div>
              <button
                onClick={resetFilters}
                className="btn-3d px-6 py-3 bg-primary text-white text-xs font-bold tracking-wider uppercase rounded-full cursor-pointer"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={(p) => setSelectedProduct(p)}
                />
              ))}
            </div>
          )}

        </div>

      </div>

      {/* Quick View Popup Modal context */}
      <QuickViewModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

    </div>
  );
}
