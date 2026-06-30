import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, ShieldCheck, Flame, Compass, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen pb-20 pt-32 px-4 md:px-8 max-w-5xl mx-auto text-left space-y-16">
      
      {/* 1. Page Header Story Intro */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="space-y-4">
          <span className="text-[10px] font-bold tracking-widest text-accent uppercase">Our Story</span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-primary leading-tight">
            Preserving Life's <br />
            <span className="text-gold-gradient italic">Fleeting Moments</span>
          </h1>
          <p className="text-xs md:text-sm text-charcoal-muted leading-relaxed font-medium">
            Founded in 2021 in Mumbai, AK Resin Art started with a simple, emotional mission: to lock the transient beauty of fresh floral milestones inside timeless, crystal-clear resin blocks. What began as a tiny kitchen table experiment has grown into a premium digital boutique, collaborating with couples and families across India.
          </p>
          <p className="text-xs text-charcoal-muted leading-relaxed font-medium">
            We do not believe in mass production. Every initial keychain, name plate, or garland block that leaves our studio is meticulously handcrafted, spending days in our specialized temperature-regulated curing cabinets to ensure a smooth, bubble-free glaze.
          </p>
        </div>
        <div className="relative flex justify-center">
          <div className="absolute w-60 h-60 rounded-full bg-[#D4B483]/15 blur-2xl -z-10 animate-float" />
          <div className="aspect-[4/3] w-full max-w-[420px] rounded-3xl overflow-hidden border border-border-beige p-3 bg-white shadow-luxury">
            <img
              src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80"
              alt="Artisan workspace"
              className="w-full h-full object-cover rounded-2xl border border-border-beige"
            />
          </div>
        </div>
      </section>

      <hr className="border-border-beige" />

      {/* 2. The Chemistry and Curing Process details */}
      <section className="space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[10px] font-bold tracking-widest text-accent uppercase">The Process</span>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary">Precision, Chemistry & Art</h2>
          <p className="text-xs text-charcoal-muted font-medium">
            Resin casting is a delicate science. Small variations in ambient humidity or temperature can ruin weeks of work.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white border border-border-beige p-6 rounded-3xl space-y-3">
            <div className="w-10 h-10 rounded-full bg-bg-warm flex items-center justify-center text-accent">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-sm font-bold text-primary">Garland Dehydration</h3>
            <p className="text-[11px] text-charcoal-muted leading-relaxed font-medium">
              We employ a 3-step slow drying silica dehydration technique. This sucks out moisture while locking the bloom's natural geometry and preserving the rich reds, yellows, and pinks.
            </p>
          </div>

          <div className="bg-white border border-border-beige p-6 rounded-3xl space-y-3">
            <div className="w-10 h-10 rounded-full bg-bg-warm flex items-center justify-center text-accent">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-sm font-bold text-primary">Multi-Layer Pouring</h3>
            <p className="text-[11px] text-charcoal-muted leading-relaxed font-medium">
              To prevent deep castings from overheating (exothermic reaction) and cracking, we pour liquid resin in thin, 1.5cm layers, waiting 24 hours between pours to release micro air bubbles.
            </p>
          </div>

          <div className="bg-white border border-border-beige p-6 rounded-3xl space-y-3">
            <div className="w-10 h-10 rounded-full bg-bg-warm flex items-center justify-center text-accent">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-sm font-bold text-primary">Mirror Polish Finishes</h3>
            <p className="text-[11px] text-charcoal-muted leading-relaxed font-medium">
              Once fully cured, we sand each piece through 8 different grit levels (from rough 120-grit to ultra-fine 3000-grit) followed by high-speed cotton buffing to achieve a flawless mirror glaze.
            </p>
          </div>
        </div>
      </section>

      <hr className="border-border-beige" />

      {/* 3. Material Sourcing Statement */}
      <section className="bg-primary text-bg-warm rounded-[2rem] p-8 md:p-12 relative overflow-hidden shadow-luxury">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4B483]/10 blur-2xl rounded-full" />
        <div className="max-w-3xl space-y-4 relative z-10">
          <span className="text-[9px] uppercase tracking-widest font-bold text-accent flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-accent animate-pulse" />
            Museum-Grade Ingredients
          </span>
          <h2 className="font-serif text-2xl md:text-3xl font-bold leading-tight">
            UV-Resistant Formulations Sourced For Longevity
          </h2>
          <p className="text-xs text-bg-warm/80 leading-relaxed font-light">
            We purchase specialized epoxy resins containing high-performance HALS (Hindered Amine Light Stabilizers) and UV inhibitors. This chemical shielding blocks the ultraviolet rays that cause typical craft store resins to yellow or degrade. Every gold leaf inclusion is real tarnish-free metallic gold, and botanical specimens are organic, natural blossoms selected from certified nursery partners.
          </p>
          <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-accent">
            <Heart className="w-4 h-4 fill-accent text-accent" />
            <span>Handmade with Love & Mathematical Precision in India.</span>
          </div>
        </div>
      </section>

    </div>
  );
}
