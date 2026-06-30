import React from 'react';

export default function TermsPrivacy() {
  return (
    <div className="min-h-screen pb-20 pt-32 px-4 md:px-8 max-w-4xl mx-auto text-left space-y-12">
      
      <div className="space-y-3 border-b border-border-beige pb-6">
        <h1 className="font-serif text-3xl font-bold text-primary">Studio Policies</h1>
        <p className="text-xs text-charcoal-muted font-medium">Last updated: June 30, 2026</p>
      </div>

      {/* Privacy Policy */}
      <section className="space-y-4">
        <h2 className="font-serif text-xl font-bold text-primary">1. Privacy Policy</h2>
        <p className="text-xs text-charcoal-muted leading-relaxed font-medium">
          At AK Resin Art, we respect your personal privacy. Because our ordering system is completed directly over WhatsApp, your contact details, conversation history, shipping coordinates, and reference pictures are stored securely in encrypted systems.
        </p>
        <div className="pl-4 border-l-2 border-accent space-y-3 text-xs text-charcoal-muted font-medium">
          <p>
            <b>Data Collected:</b> We collect information you enter into our Checkout and Commission forms, specifically name, phone number, shipping address, and reference photos.
          </p>
          <p>
            <b>Data Usage:</b> Your contact and address details are used solely to draft invoice summaries, communicate custom design revisions via WhatsApp, and book logistics delivery partners (such as Delhivery or Blue Dart).
          </p>
          <p>
            <b>No Third-Party Share:</b> We never sell, lease, or rent client contact phone numbers or email databases to third-party advertising companies.
          </p>
        </div>
      </section>

      {/* Terms & Conditions */}
      <section className="space-y-4">
        <h2 className="font-serif text-xl font-bold text-primary">2. Terms & Conditions of Commission</h2>
        <p className="text-xs text-charcoal-muted leading-relaxed font-medium">
          By initiating a custom resin order or garland preservation block with AK Resin Art via WhatsApp, you agree to the following terms regarding handmade production:
        </p>
        <div className="pl-4 border-l-2 border-accent space-y-3 text-xs text-charcoal-muted font-medium">
          <p>
            <b>Handcrafted Nature:</b> Every piece is cast individually. Minor organic inclusions, small microscopic air bubbles, or differences in blossom color hues are natural characteristics of liquid epoxy casting and are not considered manufacturing defects.
          </p>
          <p>
            <b>Curing Timelines:</b> Estimated shipping timelines (e.g. 15-20 days for preservation blocks) are guidelines. Resin curing cannot be rushed, and studio timelines may shift slightly during high-humidity monsoon periods to maintain design quality.
          </p>
          <p>
            <b>Refund Policy:</b> Once casting layers are poured, custom commissions cannot be refunded or canceled due to the bespoke, personalized nature of the materials used.
          </p>
          <p>
            <b>Flower Transport:</b> The customer is responsible for the courier charges and protective packing when shipping wedding garland blossoms to our studio.
          </p>
        </div>
      </section>

      {/* Governing Law */}
      <section className="space-y-4">
        <h2 className="font-serif text-xl font-bold text-primary">3. Contact Studio</h2>
        <p className="text-xs text-charcoal-muted leading-relaxed font-medium">
          For queries regarding custom layouts or shipping updates, write to us at <a href="mailto:legal@akresinart.com" className="text-accent hover:underline font-bold">legal@akresinart.com</a> or message our artist support directly on WhatsApp.
        </p>
      </section>

    </div>
  );
}
