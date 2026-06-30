import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Eye, Sparkles, Award } from 'lucide-react';

export default function Gallery() {
  const [activeItem, setActiveItem] = useState(null);

  const galleryItems = [
    {
      id: 1,
      title: "Wedding Garland Preservation Hexagon",
      category: "Memory Preservation",
      image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80",
      description: "An 8-inch crystal-clear hexagon preservation casting featuring dried red roses and baby's breath blossoms from a client's wedding garland.",
      dimensions: "8 x 8 x 2 inches"
    },
    {
      id: 2,
      title: "Metallic Gold Initial Keychain 'A'",
      category: "Letter Keychains",
      image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80",
      description: "A customized initial pendant keychain styled with real dried yellow petals, anti-yellow clear resin, and a premium gold lobster clasp.",
      dimensions: "1.6 x 1.4 inches"
    },
    {
      id: 3,
      title: "Aesthetic Floral Name Plaque",
      category: "Resin Frames",
      image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80",
      description: "Bespoke desktop table frame embedded with gold foil flecks, ivory background and elegant charcoal hand-lettered calligraphy details.",
      dimensions: "8 x 8 inches"
    },
    {
      id: 4,
      title: "Emerald Agate Geode Coasters Set",
      category: "Agate Coasters",
      image: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=80",
      description: "Geode-inspired coasters styled with organic fluid waves of emerald green, ivory pearl pigment, and hand-gilded gold leaf borders.",
      dimensions: "4 x 4 inches (Set of 4)"
    },
    {
      id: 5,
      title: "Teardrop Forget-Me-Not Pendant",
      category: "Resin Jewellery",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
      description: "Hand-picked and preserved blue forget-me-not flower set in crystal clear resin inside an 18K gold-plated stainless steel teardrop bezel.",
      dimensions: "1.2 inches drop"
    },
    {
      id: 6,
      title: "Milestone Baby Keepsake Tray",
      category: "Memory Preservation",
      image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80",
      description: "A premium keepsake block encapsulating baby booties, milestone hospital tags, and custom metallic name lettering in a heavy clear tray.",
      dimensions: "10 x 8 x 1.5 inches"
    },
    {
      id: 7,
      title: "Ocean Breeze Wood & Resin Platter",
      category: "Custom Trays",
      image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
      description: "Bespoke serving platter combining rich teak wood grains with turquoise, azure, and seafoam resin waves to mimic a coastline ocean visual.",
      dimensions: "14 x 10 inches"
    },
    {
      id: 8,
      title: "Luxe Rose Gold Alphabet Keychain 'S'",
      category: "Letter Keychains",
      image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=800&q=80",
      description: "Personalized monogram keychain featuring pink dried rosebud petals and flakes of copper-pink leaf encased in polished anti-scratch resin.",
      dimensions: "1.6 x 1.4 inches"
    }
  ];

  return (
    <div className="min-h-screen pb-20 pt-32 px-4 md:px-8 max-w-7xl mx-auto space-y-8 text-left">
      
      {/* Header */}
      <div className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-[10px] font-bold tracking-widest text-accent uppercase">Creative Archive</span>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary">Artisan Gallery Portfolio</h1>
        <p className="text-xs md:text-sm text-charcoal-muted leading-relaxed font-medium">
          Witness our finest bespoke creations and discover design directions for custom frames, floral preservations, and daily keychain accessories.
        </p>
      </div>

      {/* Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
        {galleryItems.map((item) => (
          <motion.div
            key={item.id}
            onClick={() => setActiveItem(item)}
            className="break-inside-avoid bg-white border border-border-beige rounded-3xl overflow-hidden cursor-pointer group shadow-sm hover:shadow-luxury transition-all duration-300"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20px' }}
          >
            <div className="relative overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-103"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="p-3.5 bg-white/95 rounded-full border border-border-beige shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                  <ZoomIn className="w-4.5 h-4.5 text-primary" />
                </div>
              </div>
            </div>
            
            <div className="p-5 space-y-1">
              <span className="text-[9px] uppercase font-bold text-accent tracking-widest">{item.category}</span>
              <h3 className="font-serif text-sm font-bold text-primary truncate leading-snug">{item.title}</h3>
              <p className="text-[10px] text-charcoal-muted leading-relaxed truncate font-medium">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-primary/45 backdrop-blur-md cursor-pointer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveItem(null)}
            />

            {/* Modal */}
            <motion.div
              className="bg-[#F7F3EE] rounded-3xl overflow-hidden max-w-3xl w-full max-h-[85vh] flex flex-col md:flex-row shadow-2xl relative border border-border-beige z-50"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
            >
              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-white text-charcoal border border-border-beige shadow-sm transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-full md:w-[55%] bg-white flex items-center justify-center p-4 border-r border-border-beige">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="w-full h-auto max-h-[50vh] md:max-h-[70vh] object-contain rounded-2xl"
                />
              </div>

              <div className="w-full md:w-[45%] p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-1 bg-[#D4B483]/15 border border-[#D4B483]/30 px-2.5 py-1 rounded-full text-[10px] font-bold text-accent uppercase tracking-wider">
                    <Sparkles className="w-3 h-3 text-accent animate-pulse" />
                    <span>{activeItem.category}</span>
                  </div>
                  
                  <h2 className="font-serif text-xl font-bold text-primary leading-tight">
                    {activeItem.title}
                  </h2>
                  
                  <p className="text-xs text-charcoal-muted leading-relaxed font-medium">
                    {activeItem.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-border-beige mt-6 space-y-4 text-xs font-semibold text-charcoal-muted">
                  <div className="flex justify-between border-b border-border-beige/40 pb-2">
                    <span>Dimensions</span>
                    <span className="text-primary">{activeItem.dimensions}</span>
                  </div>
                  <div className="flex justify-between border-b border-border-beige/40 pb-2">
                    <span>Curing Timeline</span>
                    <span className="text-primary">15-20 Working Days</span>
                  </div>
                  <div className="flex justify-between pb-2">
                    <span>Artisan Polish</span>
                    <span className="text-primary flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-accent" /> Premium Glaze
                    </span>
                  </div>

                  <div className="pt-4">
                    <Link
                      to="/custom-orders"
                      onClick={() => setActiveItem(null)}
                      className="btn-3d py-3 bg-primary text-white w-full rounded-full text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-1.5 cursor-pointer text-center"
                    >
                      Commission Similar Piece
                    </Link>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
