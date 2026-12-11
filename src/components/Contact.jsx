import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import Reveal from './Reveal';
import SectionDivider from './SectionDivider';

export default function Contact({ t, selectedServiceId }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    serviceId: 'havan',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedServiceId) {
      setFormData((prev) => ({ ...prev, serviceId: selectedServiceId }));
    }
  }, [selectedServiceId]);

  const serviceOptions = [
    ...t.services.items.map((item) => ({ id: item.id, label: item.title })),
    { id: 'other', label: t.services.otherOption },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone) {
      alert(t.contact.validationAlert);
      return;
    }

    const selectedOption = serviceOptions.find((o) => o.id === formData.serviceId);
    const serviceTitle = selectedOption ? selectedOption.label : formData.serviceId;

    const targetWhatsAppNumber = '919876543210';

    const text = encodeURIComponent(
      `*New Consultation Inquiry - ${t.brand.fullName}*\n\n` +
      `👤 *Name:* ${formData.name}\n` +
      `📞 *Phone:* ${formData.phone}\n` +
      `🪔 *Service Requested:* ${serviceTitle}\n` +
      `📝 *Message / Query:* ${formData.message || t.contact.waDefaultQuery}\n\n` +
      `_Sent via Shiv Shakti Jyotish Web App_`
    );

    const waUrl = `https://wa.me/${targetWhatsAppNumber}?text=${text}`;
    window.open(waUrl, '_blank');

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-14 sm:py-20 lg:py-24 bg-[var(--bg-contact)] text-[var(--text-body)] border-t border-[var(--accent-border)] relative transition-colors duration-300">
      <SectionDivider bgVar="--bg-contact" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Left Column: Direct Contact Info */}
          <Reveal className="lg:col-span-5">
            <span className="text-xs font-semibold tracking-[0.22em] text-[var(--accent)] uppercase block mb-3">
              {t.contact.eyebrow}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[var(--text-heading)] leading-tight mb-5">
              {t.contact.titleStart}{' '}
              <span className="italic font-medium text-[var(--accent-strong)]">{t.contact.titleHighlight}</span>
            </h2>
            <p className="text-[var(--text-body)] text-base leading-relaxed mb-10 font-light">
              {t.contact.subtitle}
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--accent-border)] shadow-sm transition-transform duration-300 hover:-translate-y-0.5">
                <div className="w-11 h-11 rounded-full border border-[var(--accent-border-strong)] text-[var(--accent)] flex items-center justify-center shrink-0">
                  <Phone size={18} strokeWidth={1.6} />
                </div>
                <div>
                  <h4 className="text-[11px] font-semibold text-[var(--accent)] uppercase tracking-wider">
                    {t.contact.callLabel}
                  </h4>
                  <a
                    href="tel:+919876543210"
                    className="text-lg font-serif font-semibold text-[var(--text-heading)] hover:text-[var(--accent-strong)] transition-colors"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--accent-border)] shadow-sm transition-transform duration-300 hover:-translate-y-0.5">
                <div className="w-11 h-11 rounded-full border border-[var(--accent-border-strong)] text-[var(--accent)] flex items-center justify-center shrink-0">
                  <Mail size={18} strokeWidth={1.6} />
                </div>
                <div>
                  <h4 className="text-[11px] font-semibold text-[var(--accent)] uppercase tracking-wider">
                    {t.contact.emailLabel}
                  </h4>
                  <a
                    href="mailto:info@shivshaktijyotish.com"
                    className="text-lg font-serif font-semibold text-[var(--text-heading)] hover:text-[var(--accent-strong)] transition-colors"
                  >
                    info@shivshaktijyotish.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--accent-border)] shadow-sm transition-transform duration-300 hover:-translate-y-0.5">
                <div className="w-11 h-11 rounded-full border border-[var(--accent-border-strong)] text-[var(--accent)] flex items-center justify-center shrink-0">
                  <MapPin size={18} strokeWidth={1.6} />
                </div>
                <div>
                  <h4 className="text-[11px] font-semibold text-[var(--accent)] uppercase tracking-wider">
                    {t.contact.locationLabel}
                  </h4>
                  <p className="text-lg font-serif font-semibold text-[var(--text-heading)]">
                    {t.contact.locationCity}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">{t.contact.locationNote}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--accent-border)] shadow-sm transition-transform duration-300 hover:-translate-y-0.5">
                <div className="w-11 h-11 rounded-full border border-[var(--accent-border-strong)] text-[var(--accent)] flex items-center justify-center shrink-0">
                  <Clock size={18} strokeWidth={1.6} />
                </div>
                <div>
                  <h4 className="text-[11px] font-semibold text-[var(--accent)] uppercase tracking-wider">
                    {t.contact.timingsLabel}
                  </h4>
                  <p className="text-sm font-semibold text-[var(--text-heading)]">
                    {t.contact.timingsValue}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Clean Consultation Booking Form */}
          <Reveal delay={140} className="lg:col-span-7">
            <div className="bg-[var(--bg-surface)] p-6 sm:p-10 rounded-2xl border border-[var(--accent-border)] shadow-xl shadow-black/5 transition-colors duration-300">
              <div className="mb-8">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-heading)] mb-2">
                  {t.contact.formTitle}
                </h3>
                <p className="text-[var(--text-muted)] text-sm">
                  {t.contact.formSubtitle}
                </p>
              </div>

              {submitted && (
                <div className="mb-6 p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/40 text-[var(--text-heading)] flex items-center gap-3 text-sm">
                  <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
                  <span>{t.contact.successMsg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[11px] font-semibold text-[var(--accent-strong)] uppercase tracking-[0.12em] mb-2">
                    {t.contact.nameLabel} <span>*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.contact.namePlaceholder}
                    className="w-full px-4 py-3 rounded-sm bg-[var(--bg-input)] border border-[var(--accent-border)] focus:border-[var(--accent)] outline-none text-[var(--text-heading)] placeholder:text-[var(--text-muted)] transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[var(--accent-strong)] uppercase tracking-[0.12em] mb-2">
                    {t.contact.phoneLabel} <span>*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t.contact.phonePlaceholder}
                    className="w-full px-4 py-3 rounded-sm bg-[var(--bg-input)] border border-[var(--accent-border)] focus:border-[var(--accent)] outline-none text-[var(--text-heading)] placeholder:text-[var(--text-muted)] transition-colors text-sm"
                  />
                </div>

                {/* Clickable Service Pills */}
                <div>
                  <label className="block text-[11px] font-semibold text-[var(--accent-strong)] uppercase tracking-[0.12em] mb-2.5">
                    {t.contact.serviceLabel}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {serviceOptions.map((opt) => {
                      const active = formData.serviceId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, serviceId: opt.id }))}
                          className={`px-3.5 py-2 rounded-sm text-xs font-medium border transition-all duration-200 ${
                            active
                              ? 'bg-[var(--accent)] text-[var(--btn-filled-text)] border-[var(--accent)] shadow-sm'
                              : 'bg-[var(--bg-input)] text-[var(--text-body)] border-[var(--accent-border)] hover:border-[var(--accent-strong)] hover:text-[var(--accent-strong)]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[var(--accent-strong)] uppercase tracking-[0.12em] mb-2">
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full px-4 py-3 rounded-sm bg-[var(--bg-input)] border border-[var(--accent-border)] focus:border-[var(--accent)] outline-none text-[var(--text-heading)] placeholder:text-[var(--text-muted)] transition-colors text-sm resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn-theme-filled w-full inline-flex items-center justify-center gap-3 px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase rounded-sm"
                >
                  <Send size={15} />
                  <span>{t.contact.submitBtn}</span>
                </button>

                <p className="text-center text-[11px] text-[var(--text-muted)]">
                  {t.contact.privacyNote}
                </p>
              </form>
            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
}
