import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, Instagram, Mail, Phone, Award, ShieldCheck, Truck } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-white border-t border-border-beige pt-16 pb-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 pb-12 border-b border-border-beige/60">
        
        {/* Column 1: Branding and Narrative */}
        <div className="space-y-4">
          <Link to="/" className="flex flex-col leading-none">
            <span className="font-serif text-xl font-bold tracking-wider text-primary">AK RESIN ART</span>
            <span className="text-[9px] uppercase tracking-[0.25em] text-accent font-medium mt-0.5">Boutique Studio</span>
          </Link>
          <p className="text-xs text-charcoal-muted leading-relaxed font-medium">
            Handcrafting premium custom resin frames, alphabetical keys, resin jewels, and preserving wedding flowers with layers of organic resin and gold leaf details. Creating emotional, timeless, luxury keepsakes since 2021.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-bg-warm text-primary hover:text-accent rounded-full border border-border-beige hover:bg-bg-beige transition-colors"
              aria-label="Instagram Page"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-bg-warm text-primary hover:text-accent rounded-full border border-border-beige hover:bg-bg-beige transition-colors"
              aria-label="WhatsApp Contact"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href="mailto:contact@akresinart.com"
              className="p-2 bg-bg-warm text-primary hover:text-accent rounded-full border border-border-beige hover:bg-bg-beige transition-colors"
              aria-label="Email Studio"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Studio Navigation */}
        <div className="space-y-4">
          <h4 className="font-serif text-sm font-bold text-primary uppercase tracking-wider">Studio Links</h4>
          <ul className="space-y-2 text-xs font-semibold text-charcoal-muted">
            <li><Link to="/" className="hover:text-accent transition-colors">Home Page</Link></li>
            <li><Link to="/shop" className="hover:text-accent transition-colors">Shop Artwork</Link></li>
            <li><Link to="/custom-orders" className="hover:text-accent transition-colors">Custom Orders</Link></li>
            <li><Link to="/gallery" className="hover:text-accent transition-colors">Visual Gallery</Link></li>
            <li><Link to="/about" className="hover:text-accent transition-colors">About Our Craft</Link></li>
            <li><Link to="/contact" className="hover:text-accent transition-colors">Contact Studio</Link></li>
          </ul>
        </div>

        {/* Column 3: Collections */}
        <div className="space-y-4">
          <h4 className="font-serif text-sm font-bold text-primary uppercase tracking-wider">Collections</h4>
          <ul className="space-y-2 text-xs font-semibold text-charcoal-muted">
            <li><Link to="/shop?category=resin-frames" className="hover:text-accent transition-colors">Personalized Resin Frames</Link></li>
            <li><Link to="/shop?category=letter-keychains" className="hover:text-accent transition-colors">Alphabet Keychains</Link></li>
            <li><Link to="/shop?category=wedding-gifts" className="hover:text-accent transition-colors">Wedding Garland Preservation</Link></li>
            <li><Link to="/shop?category=jewellery" className="hover:text-accent transition-colors">Resin Floral Jewellery</Link></li>
            <li><Link to="/shop?category=corporate-gifts" className="hover:text-accent transition-colors">Luxury Custom Coasters</Link></li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div className="space-y-4">
          <h4 className="font-serif text-sm font-bold text-primary uppercase tracking-wider">Join The Newsletter</h4>
          <p className="text-xs text-charcoal-muted leading-relaxed font-medium">
            Subscribe to receive styling ideas, preview new seasonal collections, and receive early commission slots.
          </p>
          <form onSubmit={handleSubscribe} className="relative flex items-center bg-bg-warm border border-border-beige rounded-xl overflow-hidden p-1">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="bg-transparent border-none py-2 px-3 text-xs w-full focus:ring-0 focus:outline-none"
              required
            />
            <button
              type="submit"
              className="p-2 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors cursor-pointer"
              aria-label="Subscribe"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
          {subscribed && (
            <span className="text-[10px] text-emerald-700 font-bold block bg-emerald-50 px-2 py-1 rounded border border-emerald-100">
              Thank you! You are subscribed to AK Resin Art updates.
            </span>
          )}
        </div>

      </div>

      {/* Trust Badges */}
      <div className="max-w-7xl mx-auto py-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-b border-border-beige/60 text-center sm:text-left">
        <div className="flex items-center gap-3 justify-center sm:justify-start">
          <Award className="w-6 h-6 text-accent shrink-0" />
          <div>
            <h5 className="font-serif text-xs font-bold text-primary">Award-Winning Craft</h5>
            <p className="text-[10px] text-charcoal-muted mt-0.5">Meticulous bubble-free layered casting</p>
          </div>
        </div>
        <div className="flex items-center gap-3 justify-center sm:justify-start">
          <Truck className="w-6 h-6 text-accent shrink-0" />
          <div>
            <h5 className="font-serif text-xs font-bold text-primary">Secure Packaging</h5>
            <p className="text-[10px] text-charcoal-muted mt-0.5">Heavy cardboard and luxury signed box packing</p>
          </div>
        </div>
        <div className="flex items-center gap-3 justify-center sm:justify-start">
          <ShieldCheck className="w-6 h-6 text-accent shrink-0" />
          <div>
            <h5 className="font-serif text-xs font-bold text-primary">WhatsApp Guided Fulfillment</h5>
            <p className="text-[10px] text-charcoal-muted mt-0.5">Direct chat ordering with personalized preview updates</p>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Fine Print */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-charcoal-muted font-medium">
        <span>© {new Date().getFullYear()} AK Resin Art. All Rights Reserved.</span>
        
        <div className="flex items-center gap-4">
          <Link to="/terms-privacy" className="hover:text-accent transition-colors">Privacy Policy</Link>
          <span>•</span>
          <Link to="/terms-privacy" className="hover:text-accent transition-colors">Terms of Service</Link>
          <span>•</span>
          <span>Crafted in India</span>
        </div>
      </div>
    </footer>
  );
}
