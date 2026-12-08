import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

export default function Contact({ selectedService }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Havan & Pooja',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  // Sync selected service if changed from other sections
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

    // Replace with desired WhatsApp number (e.g. 919876543210 or Panditji's number)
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
    <section id="contact" className="py-20 lg:py-28 bg-[#FFF9F0]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5">
            <span className="text-xs sm:text-sm font-bold tracking-widest text-vermillion-700 uppercase block mb-3">
              Contact Us
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 leading-tight mb-6">
              Begin your <span className="text-gradient-fire">journey</span>
            </h2>
            <p className="text-stone-600 text-base sm:text-lg leading-relaxed mb-10">
              Share your details and we will reach out to schedule your consultation, horoscope analysis, or sacred ceremony.
            </p>

            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-amber-100 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-orange-50 text-vermillion-700 border border-orange-200 flex items-center justify-center shrink-0">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-stone-400 uppercase tracking-wider">
                    Direct Call / WhatsApp
                  </h4>
                  <a
                    href="tel:+919876543210"
                    className="text-base sm:text-lg font-serif font-bold text-stone-900 hover:text-vermillion-700 transition-colors"
                  >
                    +91 98765 43210
                  </a>
                  <p className="text-xs text-stone-500 mt-0.5">Quick response guaranteed</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-amber-100 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center shrink-0">
                  <Mail size={22} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-stone-400 uppercase tracking-wider">
                    Email Inquiry
                  </h4>
                  <a
                    href="mailto:info@shivshaktijyotish.com"
                    className="text-base sm:text-lg font-serif font-bold text-stone-900 hover:text-vermillion-700 transition-colors"
                  >
                    info@shivshaktijyotish.com
                  </a>
                  <p className="text-xs text-stone-500 mt-0.5">For detailed queries & reports</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-amber-100 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 flex items-center justify-center shrink-0">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-stone-400 uppercase tracking-wider">
                    Consultation Center
                  </h4>
                  <p className="text-base sm:text-lg font-serif font-bold text-stone-900">
                    Pune, Maharashtra
                  </p>
                  <p className="text-xs text-stone-500 mt-0.5">In-person & Online Consultations</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-amber-100 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center shrink-0">
                  <Clock size={22} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-stone-400 uppercase tracking-wider">
                    Timings
                  </h4>
                  <p className="text-sm font-semibold text-stone-800">
                    Open Everyday: 8:00 AM – 9:00 PM
                  </p>
                  <p className="text-xs text-stone-500 mt-0.5">Prior appointment recommended</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Consultation Booking Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-amber-100 shadow-xl shadow-amber-900/5">
              <div className="mb-8">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mb-2">
                  Book Your Consultation
                </h3>
                <p className="text-stone-500 text-sm">
                  Fill this quick form and click below to connect with us directly on WhatsApp.
                </p>
              </div>

              {submitted && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-3 text-sm">
                  <CheckCircle2 size={20} className="text-emerald-600 shrink-0" />
                  <span>
                    Thank you! Redirecting to WhatsApp to send your details to Pandit ji...
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                    Your Name <span className="text-vermillion-600">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Ramesh Kulkarni"
                    className="w-full px-4 py-3.5 rounded-xl border border-stone-200 focus:border-vermillion-600 focus:ring-2 focus:ring-orange-100 outline-none text-stone-800 transition-all text-sm"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                    Phone Number <span className="text-vermillion-600">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3.5 rounded-xl border border-stone-200 focus:border-vermillion-600 focus:ring-2 focus:ring-orange-100 outline-none text-stone-800 transition-all text-sm"
                  />
                </div>

                {/* Service Dropdown */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                    Select Service
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl border border-stone-200 focus:border-vermillion-600 focus:ring-2 focus:ring-orange-100 outline-none text-stone-800 transition-all text-sm bg-white cursor-pointer"
                  >
                    {servicesList.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                    Your Message / Birth Details (Optional)
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Mention your requirements, preferred dates, or query..."
                    className="w-full px-4 py-3.5 rounded-xl border border-stone-200 focus:border-vermillion-600 focus:ring-2 focus:ring-orange-100 outline-none text-stone-800 transition-all text-sm resize-none"
                  ></textarea>
                </div>

                {/* Submit via WhatsApp */}
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-semibold text-white bg-gradient-fire hover:shadow-xl hover:shadow-orange-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Send size={18} />
                  <span>Send via WhatsApp</span>
                </button>

                <p className="text-center text-[11px] text-stone-400">
                  🔒 Your details remain 100% confidential and are never shared.
                </p>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
