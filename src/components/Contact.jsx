import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function Contact({ selectedService }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Havan & Pooja',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const servicesList = [
    'Havan & Pooja',
    'Astrologer & Hasth Rekha',
    'Naam Karan & Greh Parvesh',
    'Vastu, Numerology & Pandit',
    'Victory Over Enemies',
    'Business Growth',
    'Kundli / Other',
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone) {
      alert('Please fill in your name and phone number.');
      return;
    }

    const targetWhatsAppNumber = '919876543210';

    const text = encodeURIComponent(
      `*New Consultation Inquiry - Shiv Shakti Jyotish*\n\n` +
      `👤 *Name:* ${formData.name}\n` +
      `📞 *Phone:* ${formData.phone}\n` +
      `🪔 *Service Requested:* ${formData.service}\n` +
      `📝 *Message / Query:* ${formData.message || 'I would like to schedule a consultation.'}\n\n` +
      `_Sent via Shiv Shakti Jyotish Web App_`
    );

    const waUrl = `https://wa.me/${targetWhatsAppNumber}?text=${text}`;
    window.open(waUrl, '_blank');

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-cream-glow text-obsidian-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase block mb-3">
              Contact Us
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-obsidian-900 leading-tight mb-5">
              We&apos;re Here{' '}
              <span className="italic font-medium text-gold-600">For You.</span>
            </h2>
            <p className="text-obsidian-800/75 text-base leading-relaxed mb-10">
              Share your details to schedule your consultation, horoscope analysis, or sacred ceremony.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-sand-50 border border-gold-500/25">
                <div className="w-11 h-11 rounded-full border border-gold-500/40 text-gold-600 flex items-center justify-center shrink-0">
                  <Phone size={18} strokeWidth={1.6} />
                </div>
                <div>
                  <h4 className="text-[11px] font-semibold text-obsidian-800/60 uppercase tracking-wider">
                    Direct Call / WhatsApp
                  </h4>
                  <a
                    href="tel:+919876543210"
                    className="text-lg font-serif font-semibold text-obsidian-900 hover:text-gold-600 transition-colors"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-sand-50 border border-gold-500/25">
                <div className="w-11 h-11 rounded-full border border-gold-500/40 text-gold-600 flex items-center justify-center shrink-0">
                  <Mail size={18} strokeWidth={1.6} />
                </div>
                <div>
                  <h4 className="text-[11px] font-semibold text-obsidian-800/60 uppercase tracking-wider">
                    Email Inquiry
                  </h4>
                  <a
                    href="mailto:info@shivshaktijyotish.com"
                    className="text-lg font-serif font-semibold text-obsidian-900 hover:text-gold-600 transition-colors"
                  >
                    info@shivshaktijyotish.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-sand-50 border border-gold-500/25">
                <div className="w-11 h-11 rounded-full border border-gold-500/40 text-gold-600 flex items-center justify-center shrink-0">
                  <MapPin size={18} strokeWidth={1.6} />
                </div>
                <div>
                  <h4 className="text-[11px] font-semibold text-obsidian-800/60 uppercase tracking-wider">
                    Consultation Center
                  </h4>
                  <p className="text-lg font-serif font-semibold text-obsidian-900">
                    Pune, Maharashtra
                  </p>
                  <p className="text-xs text-obsidian-800/65">In-person &amp; Online Consultations</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-sand-50 border border-gold-500/25">
                <div className="w-11 h-11 rounded-full border border-gold-500/40 text-gold-600 flex items-center justify-center shrink-0">
                  <Clock size={18} strokeWidth={1.6} />
                </div>
                <div>
                  <h4 className="text-[11px] font-semibold text-obsidian-800/60 uppercase tracking-wider">
                    Timings
                  </h4>
                  <p className="text-sm font-semibold text-obsidian-900">
                    Open Everyday: 8:00 AM – 9:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Consultation Booking Form */}
          <div className="lg:col-span-7">
            <div className="bg-sand-50 p-8 sm:p-10 border border-gold-500/30 shadow-sm">
              <div className="mb-8">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-obsidian-900 mb-2">
                  Book Your Consultation
                </h3>
                <p className="text-obsidian-800/70 text-sm">
                  Fill this quick form to connect with us directly on WhatsApp.
                </p>
              </div>

              {submitted && (
                <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-3 text-sm">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                  <span>
                    Thank you! Redirecting to WhatsApp to send your details to Pandit ji...
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[11px] font-semibold text-obsidian-800 uppercase tracking-[0.14em] mb-2">
                    Your Name <span className="text-gold-600">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Ramesh Kulkarni"
                    className="w-full px-4 py-3 bg-white border border-obsidian-900/20 focus:border-gold-600 outline-none text-obsidian-900 placeholder:text-obsidian-800/40 transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-obsidian-800 uppercase tracking-[0.14em] mb-2">
                    Phone Number <span className="text-gold-600">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 bg-white border border-obsidian-900/20 focus:border-gold-600 outline-none text-obsidian-900 placeholder:text-obsidian-800/40 transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-obsidian-800 uppercase tracking-[0.14em] mb-2">
                    Select Service
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-obsidian-900/20 focus:border-gold-600 outline-none text-obsidian-900 transition-colors text-sm cursor-pointer"
                  >
                    {servicesList.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-obsidian-800 uppercase tracking-[0.14em] mb-2">
                    Your Message / Birth Details (Optional)
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Mention your requirements, preferred dates, or query..."
                    className="w-full px-4 py-3 bg-white border border-obsidian-900/20 focus:border-gold-600 outline-none text-obsidian-900 placeholder:text-obsidian-800/40 transition-colors text-sm resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-obsidian-900 text-gold-300 border border-obsidian-900 hover:bg-obsidian-800 text-xs font-semibold tracking-[0.18em] uppercase transition-all"
                >
                  <Send size={15} />
                  <span>Send via WhatsApp</span>
                </button>

                <p className="text-center text-[11px] text-obsidian-800/55">
                  Your details remain 100% confidential and are never shared.
                </p>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
