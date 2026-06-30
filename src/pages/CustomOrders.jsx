import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, CheckCircle, Sparkles, Send, Calendar, Crop, Brush, Upload, ArrowRight } from 'lucide-react';

export default function CustomOrders() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    whatsapp: '',
    email: '',
    serviceType: 'wedding-garland',
    dimensions: 'Hexagon 8-inch',
    colorTheme: 'Gold Leaf & White Blooms',
    inclusions: [],
    details: '',
    targetDate: '',
    photoName: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const inclusionsList = [
    '24k Gold Leaf Flakes',
    'Silver Foil Accents',
    'Pearl Shimmer Pigments',
    'Dried White Baby\'s Breath',
    'Dried Red Rose Petals',
    'Custom Printed Photograph Enclosed',
    'Engagement Ring Mockup Encased',
    'Metallic Cursive Name Text'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (inc) => {
    setFormData(prev => {
      const inclusions = prev.inclusions.includes(inc)
        ? prev.inclusions.filter(item => item !== inc)
        : [...prev.inclusions, inc];
      return { ...prev, inclusions };
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, photoName: file.name }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Compile WhatsApp Commission message
    const phone = "+919876543210";
    const serviceLabels = {
      'wedding-garland': 'Bridal Garland Flower Preservation Block',
      'name-plaque': 'Bespoke Table/Wall Name Plaque',
      'agate-coasters': 'Agate Geode Coasters Set',
      'milestone-keepsake': 'Baby Milestone Keepsake Tray',
      'custom-tray': 'Epoxy Resin Serving Platter',
      'other': 'Bespoke Custom Idea'
    };

    const msg = `Hello AK Resin Art 👋

I would like to request a Custom Commission slot.

*Client Details*

Name: ${formData.name}
Phone: ${formData.phone}
WhatsApp: ${formData.whatsapp}
Email: ${formData.email || 'N/A'}

*Commission Specifications*

Project Type: ${serviceLabels[formData.serviceType]}
Requested Size/Dimensions: ${formData.dimensions}
Color Palette Accent: ${formData.colorTheme}
Custom Inclusions Selected:
${formData.inclusions.length > 0 ? formData.inclusions.map(inc => `- ${inc}`).join('\n') : '- None'}

*Artistic Brief & Instructions:*
${formData.details || 'None'}

*Target Completion Date:* ${formData.targetDate || 'Flexible'}
*Reference Photo:* ${formData.photoName ? `✓ File: ${formData.photoName}` : 'No photo uploaded'}

Please review my commission request and share quotes.

Thank you ❤️`;

    const encodedText = encodeURIComponent(msg);
    const whatsappUrl = `https://wa.me/${phone}?text=${encodedText}`;
    
    window.open(whatsappUrl, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen pb-20 pt-32 px-4 md:px-8 max-w-5xl mx-auto text-left space-y-10">
      
      {/* Page Header */}
      <div className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-[10px] font-bold tracking-widest text-accent uppercase">Bespoke Commissions</span>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary">Custom Order Studio</h1>
        <p className="text-xs md:text-sm text-charcoal-muted leading-relaxed font-medium">
          Collaborate with our resin artists to craft heirloom-quality floral preservations, custom initials, and geode platters tailored to your layout.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Info Left Column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-primary text-bg-warm rounded-3xl p-6 space-y-5">
            <span className="text-[9px] uppercase tracking-widest font-bold text-accent">Studio Slots</span>
            <h2 className="font-serif text-lg font-bold">Commission Policy</h2>
            
            <ul className="space-y-4 text-xs font-light text-bg-warm/80 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span><b>50% Deposit:</b> Required before our artists source wood bases or start floral drying cycles.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span><b>Flower Dispatch:</b> For preservation blocks, courier your garlands within 48 hours of event.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span><b>Layout Approval:</b> We share photographs of floral layout arrangements for your final check before pouring the resin.</span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-border-beige rounded-3xl p-6 text-center space-y-3 shadow-sm">
            <span className="text-[9px] uppercase tracking-wider text-charcoal-muted font-bold block">Need Inspiration?</span>
            <p className="text-xs text-charcoal-muted">Check out our visual gallery showcasing past flower block pours and personalized couple frames.</p>
            <a href="/gallery" className="text-xs font-bold text-primary hover:text-accent flex items-center justify-center gap-1">
              Browse Past Commissions <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Custom Form Right Column */}
        <div className="lg:col-span-8 bg-white border border-border-beige rounded-3xl p-6 md:p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">WhatsApp Contact *</label>
                <input
                  type="tel"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleInputChange}
                  placeholder="e.g. +91 98765 43210"
                  className="w-full px-4 py-3 rounded-xl text-xs"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="e.g. +91 98765 43210"
                  className="w-full px-4 py-3 rounded-xl text-xs"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="e.g. aarav@gmail.com"
                  className="w-full px-4 py-3 rounded-xl text-xs"
                />
              </div>
            </div>

            {/* Select Commission Category */}
            <div>
              <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">Type of Resin Artwork *</label>
              <select
                name="serviceType"
                value={formData.serviceType}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl text-xs border border-border-beige"
              >
                <option value="wedding-garland">Bridal Garland Flower Preservation Block</option>
                <option value="name-plaque">Bespoke Table/Wall Name Plaque</option>
                <option value="agate-coasters">Agate Geode Coasters Set</option>
                <option value="milestone-keepsake">Baby Milestone Keepsake Tray</option>
                <option value="custom-tray">Epoxy Resin Serving Platter</option>
                <option value="other">Bespoke Custom Idea (Describe below)</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <Crop className="w-3.5 h-3.5 text-accent" />
                  Dimensions / Size
                </label>
                <input
                  type="text"
                  name="dimensions"
                  value={formData.dimensions}
                  onChange={handleInputChange}
                  placeholder="e.g. 10x10 inches, Hexagon"
                  className="w-full px-4 py-3 rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <Brush className="w-3.5 h-3.5 text-accent" />
                  Color Palette Theme
                </label>
                <input
                  type="text"
                  name="colorTheme"
                  value={formData.colorTheme}
                  onChange={handleInputChange}
                  placeholder="e.g. Emerald, Gold & Ivory"
                  className="w-full px-4 py-3 rounded-xl text-xs"
                />
              </div>
            </div>

            {/* Inclusions checklist */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-charcoal uppercase tracking-wider">Custom Embedded Inclusions</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {inclusionsList.map((inc) => (
                  <label key={inc} className="flex items-center gap-2.5 p-2 bg-bg-warm/30 rounded-xl border border-border-beige/50 text-xs cursor-pointer select-none hover:bg-bg-warm/80">
                    <input
                      type="checkbox"
                      checked={formData.inclusions.includes(inc)}
                      onChange={() => handleCheckboxChange(inc)}
                      className="rounded border-border-beige text-primary focus:ring-primary w-4.5 h-4.5"
                    />
                    <span className="font-semibold text-primary">{inc}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Photo reference upload */}
            <div>
              <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">Reference Drawing or Image</label>
              <div className="relative border border-dashed border-border-beige bg-bg-warm/10 rounded-xl p-4 text-center hover:bg-bg-beige/20 transition-all cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <Upload className="w-5 h-5 text-accent mx-auto mb-1.5" />
                <span className="text-xs text-charcoal-muted font-medium">
                  {formData.photoName ? (
                    <span className="text-emerald-700 font-bold">✓ Selected: {formData.photoName}</span>
                  ) : (
                    'Click to upload reference file (Optional)'
                  )}
                </span>
              </div>
            </div>

            {/* Target Delivery Date */}
            <div>
              <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-accent" />
                Requested Completion Date
              </label>
              <input
                type="date"
                name="targetDate"
                value={formData.targetDate}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl text-xs"
              />
            </div>

            {/* Detailed Brief */}
            <div>
              <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">Artistic Brief & Instructions</label>
              <textarea
                name="details"
                value={formData.details}
                onChange={handleInputChange}
                placeholder="Describe your design vision in detail (flowers, placement, lettering style, wood textures)..."
                rows="4"
                className="w-full px-4 py-3 rounded-xl text-xs"
              />
            </div>

            {/* Submitions */}
            <div className="pt-4 border-t border-border-beige flex items-center justify-between">
              <p className="text-[10px] text-charcoal-muted leading-snug max-w-xs font-semibold">
                * Clicking button redirects you to WhatsApp with this detailed custom form.
              </p>
              <button
                type="submit"
                className="btn-3d py-3.5 px-8 bg-primary text-white text-xs font-bold tracking-widest uppercase rounded-full flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Inquiry</span>
              </button>
            </div>

            {submitted && (
              <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-xs text-emerald-800 font-bold text-center">
                Inquiry formatted! Redirecting to WhatsApp...
              </div>
            )}

          </form>
        </div>

      </div>

    </div>
  );
}
