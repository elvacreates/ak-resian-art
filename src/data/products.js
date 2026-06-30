// Premium Products Data for AK Resin Art
export const CATEGORIES = [
  { id: 'resin-frames', name: 'Resin Frames', description: 'Stunning wall art and custom table frames layered with resin and gold leaf.' },
  { id: 'letter-keychains', name: 'Letter Keychains', description: 'Artistic 3D alphabet keyrings embedded with real flowers and gold flakes.' },
  { id: 'name-keychains', name: 'Name Keychains', description: 'Sleek custom name bar keyrings and personalized accessories.' },
  { id: 'couple-gifts', name: 'Couple Gifts', description: 'Romantic preserves, dual name frames, and matching couple tokens.' },
  { id: 'wedding-gifts', name: 'Wedding Gifts', description: 'Keep memories alive by preserving garlands, invitations, and bridal flowers.' },
  { id: 'jewellery', name: 'Resin Jewellery', description: 'Delicate pendants, rings, and bangles with encased flora and gold dust.' },
  { id: 'memory-preservation', name: 'Memory Preservation', description: 'Timeless floral and milestone encapsulation blocks.' },
  { id: 'personalized-gifts', name: 'Personalized Gifts', description: 'Bespoke designs crafted specifically to your personal brief.' },
  { id: 'festival-gifts', name: 'Festival Gifts', description: 'Aesthetic Pooja thalis, festive decor, and gold-leaf platters.' },
  { id: 'corporate-gifts', name: 'Corporate Gifts', description: 'Luxury agate-inspired coasters, desk organizers, and logo blocks.' }
];

export const PRODUCTS = [
  {
    id: 'couple-name-frame',
    name: 'Eternal Love Couple Name Frame',
    tagline: 'Preserve your bond in a sea of ivory, resin, and gold leaf',
    price: 1899,
    rating: 4.9,
    reviewsCount: 124,
    categories: ['resin-frames', 'couple-gifts', 'personalized-gifts'],
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80', // Fallback premium URL
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1580136579312-94651dfd596d?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A luxurious custom name frame handcrafted with high-grade UV-resistant resin, real gold flakes, dried white baby\'s breath, and premium charcoal typography. Perfect for anniversaries, weddings, and new homes.',
    details: [
      'High-gloss, scratch-resistant resin topcoat',
      'Encased real dried flowers and authentic 24k gold leaf flakes',
      'Comes with a premium, sleek brass desktop easel',
      'Dimensions: available in 6x6 inches, 8x8 inches, and 12x12 inches',
      'Fully customizable typography and flower color choices'
    ],
    variants: [
      { size: '6x6 inches', priceOffset: 0 },
      { size: '8x8 inches', priceOffset: 500 },
      { size: '12x12 inches', priceOffset: 1300 }
    ],
    colors: ['Gold & Ivory Classic', 'Blush Pink & Rose Gold', 'Royal Emerald & Gold', 'Lavender Dreams & Silver'],
    customizationOptions: {
      requiresName: true,
      requiresDate: true,
      requiresPhoto: true,
      requiresMessage: true
    },
    deliveryTimeline: 'Ships within 5-7 working days (Handmade curation takes time to cure perfectly).'
  },
  {
    id: 'flower-preservation-block',
    name: 'Bridal Garland Flower Preservation Block',
    tagline: 'Encase your special day flowers in a premium, crystal-clear 3D block',
    price: 3499,
    rating: 5.0,
    reviewsCount: 88,
    categories: ['wedding-gifts', 'memory-preservation'],
    image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1533038590840-1cde6b66b730?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Breathe permanent life into your wedding garlands, bridal bouquet, or special event flowers. We meticulously dry your flowers and cast them layer-by-layer in heavy, bubble-free, museum-grade resin blocks to create an artistic keepsake.',
    details: [
      'Specialized 3-step drying process to retain natural flower shape and color',
      'Bubble-free, extra deep layered resin pouring process',
      'Highly resistant to yellowing under natural light',
      'Sizes: Hexagon 6-inch, Hexagon 8-inch, Square 7-inch, Heart-shaped 6-inch',
      'Can encase garland threads, wedding invites, and small mementos'
    ],
    variants: [
      { size: '6-inch Hexagon', priceOffset: 0 },
      { size: '8-inch Hexagon', priceOffset: 1200 },
      { size: '7-inch Square', priceOffset: 800 },
      { size: '8-inch Heart', priceOffset: 1500 }
    ],
    colors: ['Crystal Clear (Natural Bloom)', 'Gold Leaf Accented', 'Pearl Shimmer Background'],
    customizationOptions: {
      requiresName: true,
      requiresDate: true,
      requiresPhoto: false,
      requiresMessage: true
    },
    deliveryTimeline: 'Ships within 15-20 working days. Requires custom drying and deep pouring curing cycles.'
  },
  {
    id: 'gold-petal-keychain',
    name: 'Luxe Floral Alphabet Keychain',
    tagline: 'A personal art piece for your daily keys',
    price: 249,
    rating: 4.8,
    reviewsCount: 342,
    categories: ['letter-keychains', 'personalized-gifts'],
    image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Stunning 3D alphabet keyrings featuring your chosen initial. Infused with natural dried flower petals, gold flakes, and bound by a high-end luxury gold-plated lobster clasp.',
    details: [
      'Individually cast A-Z letters with smooth, polished borders',
      'Encased dried rose, hydrangea, or baby\'s breath petals',
      'Anti-tarnish, gold-finished alloy ring and keychain hook',
      'Compact yet highly elegant',
      'Great for personal use, bridesmaids, or cute customized gifting'
    ],
    variants: [
      { size: 'Standard (approx 1.6 inches height)', priceOffset: 0 }
    ],
    colors: ['Royal Gold & Red Rose', 'Ivory & Baby\'s Breath', 'Azure Sky Blue & Silver', 'Ethereal Lavender & Gold'],
    customizationOptions: {
      requiresName: true, // Used for Initial Selection
      requiresDate: false,
      requiresPhoto: false,
      requiresMessage: false
    },
    deliveryTimeline: 'Ships within 3-4 working days.'
  },
  {
    id: 'personalized-bar-keychain',
    name: 'Sleek Acrylic-Resin Name Keychain',
    tagline: 'Minimalist name keychains styled in dark olive and champagne gold',
    price: 299,
    rating: 4.7,
    reviewsCount: 156,
    categories: ['name-keychains', 'personalized-gifts'],
    image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A sleek rectangular bar keyring, customized with your name in premium typography. Cast in high-strength resin with elegant accents of olive green and gold foil.',
    details: [
      'Tough, shatterproof resin formulation',
      'Double-sided lettering options',
      'Polished brass chain and key loop',
      'Bar dimensions: 3 x 0.7 inches',
      'Ideal birthday, farewell, or bulk corporate token'
    ],
    variants: [
      { size: 'Single Name Plate', priceOffset: 0 },
      { size: 'Double-Sided Plate', priceOffset: 100 }
    ],
    colors: ['Dark Olive & Gold Text', 'Warm Ivory & Charcoal Text', 'Champagne Gold Sparkle & White Text'],
    customizationOptions: {
      requiresName: true,
      requiresDate: false,
      requiresPhoto: false,
      requiresMessage: false
    },
    deliveryTimeline: 'Ships within 3-4 working days.'
  },
  {
    id: 'agate-luxury-coasters',
    name: 'Bespoke Resin Agate Coasters (Set of 4)',
    tagline: 'Add functional art and organic depth to your dining table',
    price: 999,
    rating: 4.9,
    reviewsCount: 74,
    categories: ['corporate-gifts', 'personalized-gifts', 'festival-gifts'],
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Stunning geode-inspired coasters styled with organic fluid waves of olive green, warm ivory, and bordered with rich metallic gold paint. Heat-resistant and fully functional to prevent table water rings.',
    details: [
      'Heat resistant up to 75°C (safe for warm tea and coffee cups)',
      'Hand-gilded edges painted with water-resistant gold leaf pigment',
      'Slightly rubberized rubber bumpers underneath to prevent table scratches',
      'Includes a premium wooden coaster display stand',
      'Each coaster has a unique fluid dynamic flow pattern'
    ],
    variants: [
      { size: 'Set of 4 Coasters', priceOffset: 0 },
      { size: 'Set of 6 Coasters', priceOffset: 450 }
    ],
    colors: ['Emerald Geode Style', 'Warm Ivory & Marble Drift', 'Classic Obsidian & Gold Veins'],
    customizationOptions: {
      requiresName: true, // For engraving single letter initials
      requiresDate: false,
      requiresPhoto: false,
      requiresMessage: true
    },
    deliveryTimeline: 'Ships within 5-7 working days.'
  },
  {
    id: 'pressed-floral-pendant',
    name: 'Ethereal Real Blossom Pendant',
    tagline: 'Carry a piece of the meadow close to your heart',
    price: 499,
    rating: 4.9,
    reviewsCount: 198,
    categories: ['jewellery'],
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Delicate teardrop pendant encasing a real miniature dried wildflower in a crystal-clear UV resin bezel. Complete with an anti-tarnish 18K gold-plated stainless steel chain.',
    details: [
      '18k Gold-Plated anti-allergic steel bezel',
      'Hand-picked and color-preserved miniature flora',
      'Chain length: 18 inches (adjustable with loop)',
      'Ultra light and comfortable for daily wear',
      'Comes in a premium hand-signed velvet box'
    ],
    variants: [
      { size: 'Standard Teardrop', priceOffset: 0 },
      { size: 'Circular Bezel', priceOffset: 0 },
      { size: 'Sweet Heart Bezel', priceOffset: 50 }
    ],
    colors: ['Natural Forget-Me-Not (Blue)', 'Scarlet Verbena (Red)', 'Sun Kissed Hydrangea (Yellow)'],
    customizationOptions: {
      requiresName: false,
      requiresDate: false,
      requiresPhoto: false,
      requiresMessage: false
    },
    deliveryTimeline: 'Ships within 3-4 working days.'
  }
];
