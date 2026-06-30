import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, MessageSquare, Instagram, Send, Sparkle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.name.trim() && formData.email.trim()) {
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <div className="min-h-screen pb-20 pt-32 px-4 md:px-8 max-w-7xl mx-auto text-left space-y-12">
      
      {/* Page Header */}
      <div className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-[10px] font-bold tracking-widest text-accent uppercase">Get In Touch</span>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary">Contact Our Art Studio</h1>
        <p className="text-xs md:text-sm text-charcoal-muted leading-relaxed font-medium">
          Have an inquiry about wedding flower block preservation or bulk corporate coaster sets? Send us a message or jump directly to WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Info Left Column */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Card: Contact vectors */}
          <div className="bg-white border border-border-beige p-6 rounded-3xl space-y-5 shadow-sm">
            <h2 className="font-serif text-base font-bold text-primary flex items-center gap-2">
              <Sparkle className="w-4 h-4 text-accent animate-pulse" />
              Studio Coordinates
            </h2>

            <div className="space-y-4 text-xs font-semibold text-charcoal-muted">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0" />
                <div>
                  <h3 className="text-primary font-bold">Boutique Art Studio Address</h3>
                  <p className="mt-0.5 font-medium leading-relaxed">
                    AK Resin Art Studio, 4th Floor, Creative Plaza, Linking Road, Bandra West, Mumbai, Maharashtra 400050
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <div>
                  <h3 className="text-primary font-bold">WhatsApp Direct Hotline</h3>
                  <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="hover:text-accent font-medium mt-0.5 block">
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <div>
                  <h3 className="text-primary font-bold">Email Inbox</h3>
                  <a href="mailto:create@akresinart.com" className="hover:text-accent font-medium mt-0.5 block">
                    create@akresinart.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent shrink-0" />
                <div>
                  <h3 className="text-primary font-bold">Visiting Hours</h3>
                  <p className="mt-0.5 font-medium leading-relaxed">
                    Mon - Sat: 10:00 AM - 07:00 PM <br />
                    Sunday: Closed (Artist drying cycles only)
                  </p>
                </div>
              </div>
            </div>

            {/* Quick buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 border border-border-beige bg-bg-warm/30 rounded-full text-[11px] font-bold text-primary hover:bg-bg-warm transition-colors flex items-center justify-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5 text-accent" />
                WhatsApp Chat
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 border border-border-beige bg-bg-warm/30 rounded-full text-[11px] font-bold text-primary hover:bg-bg-warm transition-colors flex items-center justify-center gap-1.5"
              >
                <Instagram className="w-3.5 h-3.5 text-accent" />
                Instagram DM
              </a>
            </div>
          </div>

          {/* Google Maps visual mockup frame */}
          <div className="bg-white border border-border-beige rounded-3xl overflow-hidden shadow-sm relative aspect-video flex flex-col items-center justify-center p-6 text-center">
            {/* Background design elements simulating map lines */}
            <div className="absolute inset-0 bg-[#F7F3EE]/60 opacity-30 pointer-events-none" />
            <div className="absolute w-24 h-24 rounded-full border-4 border-dashed border-[#D4B483]/30 animate-pulse pointer-events-none" />
            
            <div className="relative z-10 space-y-2">
              <MapPin className="w-8 h-8 text-primary mx-auto animate-bounce" />
              <h3 className="font-serif text-sm font-bold text-primary">AK Resin Studio, Mumbai</h3>
              <p className="text-[10px] text-charcoal-muted max-w-[200px] mx-auto font-semibold">
                Click below to open exact directions on Google Maps
              </p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d py-1.5 px-4 bg-primary text-white text-[9px] uppercase font-bold tracking-wider rounded-lg inline-block cursor-pointer"
              >
                Open Google Maps
              </a>
            </div>
          </div>

        </div>

        {/* Contact Form Right Column */}
        <div className="lg:col-span-7 bg-white border border-border-beige rounded-3xl p-6 md:p-8 shadow-sm">
          <h2 className="font-serif text-lg font-bold text-primary mb-4">Send Us A Message</h2>
          
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g. Aarav Sharma"
                className="w-full px-4 py-3 rounded-xl text-xs"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="e.g. aarav@gmail.com"
                className="w-full px-4 py-3 rounded-xl text-xs"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="e.g. Inquiry about wedding garland block preservation"
                className="w-full px-4 py-3 rounded-xl text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">Message / Inquiry Details *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Write your detailed query here..."
                rows="5"
                className="w-full px-4 py-3 rounded-xl text-xs"
                required
              />
            </div>

            <div className="pt-2 flex items-center justify-between">
              <p className="text-[10px] text-charcoal-muted leading-relaxed max-w-xs font-medium">
                * We usually respond to contact form emails within 24 working hours.
              </p>
              <button
                type="submit"
                className="btn-3d py-3 px-6 bg-primary text-white text-xs font-bold tracking-widest uppercase rounded-full flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Submit Form
              </button>
            </div>

            {submitted && (
              <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-xs text-emerald-800 font-bold text-center">
                Message Sent Successfully! We will write back to you soon.
              </div>
            )}

          </form>
        </div>

      </div>

    </div>
  );
}
