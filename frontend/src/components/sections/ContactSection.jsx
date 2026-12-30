import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_INFO, MEMBERSHIP_PLANS, PROGRAMS } from '../../data/studioData';
import { Reveal, SectionHeader } from '../common/SectionHeader';
import Button from '../common/Button';
import Input from '../common/Input';

export default function ContactSection({ preselectedInterest = '' }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    interest: preselectedInterest || 'General Studio Visit',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedInterest) {
      setForm((prev) => ({ ...prev, interest: preselectedInterest }));
    }
  }, [preselectedInterest]);

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    CONTACT_INFO.whatsappMessage
  )}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please enter your name and phone number so our team can reach you.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative py-16 lg:py-20 bg-kiaan-charcoal/40 border-t border-kiaan-gold-dark/30"
    >
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeader
          eyebrow="Visit & Connect"
          title="START YOUR"
          highlight="TRANSFORMATION"
          subtitle="Book a studio tour, enquire about memberships, or schedule your baseline InBody scan."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Info & Map */}
          <Reveal className="lg:col-span-5 flex flex-col gap-6">
            <div className="kiaan-card rounded-sm p-6 sm:p-7 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="h-5 w-5 text-kiaan-gold shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-heading uppercase tracking-[0.2em] text-kiaan-gold">
                    Studio Location
                  </p>
                  <p className="mt-1 text-sm text-kiaan-ivory">
                    {CONTACT_INFO.addressLine1}
                  </p>
                  <p className="text-sm text-kiaan-silver">{CONTACT_INFO.addressLine2}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="h-5 w-5 text-kiaan-gold shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-heading uppercase tracking-[0.2em] text-kiaan-gold">
                    Phone & WhatsApp
                  </p>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="mt-1 block text-sm text-kiaan-ivory hover:text-kiaan-gold transition-colors"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="h-5 w-5 text-kiaan-gold shrink-0 mt-1" />
                <div className="min-w-0">
                  <p className="text-xs font-heading uppercase tracking-[0.2em] text-kiaan-gold">
                    Email
                  </p>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="mt-1 block break-all text-sm text-kiaan-ivory hover:text-kiaan-gold transition-colors"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="h-5 w-5 text-kiaan-gold shrink-0 mt-1" />
                <div className="w-full">
                  <p className="text-xs font-heading uppercase tracking-[0.2em] text-kiaan-gold">
                    Opening Hours
                  </p>
                  <div className="mt-1.5 space-y-1">
                    {CONTACT_INFO.hours.map((h) => (
                      <div
                        key={h.day}
                        className="flex items-center justify-between text-xs sm:text-sm"
                      >
                        <span className="text-kiaan-silver">{h.day}</span>
                        <span className="text-kiaan-ivory">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-kiaan-gold px-3 py-2.5 text-xs font-heading font-semibold uppercase tracking-[0.14em] text-kiaan-black hover:bg-[#e5c24f] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Now
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-kiaan-gold/70 bg-kiaan-black px-3 py-2.5 text-xs font-heading font-semibold uppercase tracking-[0.14em] text-kiaan-gold hover:bg-kiaan-gold/10 transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
                <a
                  href={CONTACT_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-kiaan-gold-dark/60 bg-kiaan-black px-3 py-2.5 text-xs font-heading font-semibold uppercase tracking-[0.14em] text-kiaan-ivory hover:border-kiaan-gold hover:text-kiaan-gold transition-colors"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Directions
                </a>
              </div>
            </div>

            {/* Google Maps Integration */}
            <div className="overflow-hidden rounded-sm border border-kiaan-gold-dark/50 bg-kiaan-black h-56">
              <iframe
                title="KIAAN Fitness Studio Google Map"
                src={`https://maps.google.com/maps?q=${CONTACT_INFO.mapsEmbedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale contrast-125 invert-[0.9] opacity-85"
              />
            </div>
          </Reveal>

          {/* Right Enquiry Form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="kiaan-card h-full rounded-sm p-5 sm:p-8 lg:p-10">
              <p className="text-xs font-heading uppercase tracking-[0.22em] text-kiaan-gold">
                Studio Enquiry
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl uppercase tracking-wide text-kiaan-ivory">
                Book Your Visit or Membership Call
              </h3>
              <p className="mt-2 text-sm text-kiaan-silver">
                Share your goals below and our desk will reach out with timing and
                membership options.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-sm border border-kiaan-gold/60 bg-kiaan-black/90 p-6 sm:p-8 text-center">
                  <CheckCircle2 className="mx-auto h-11 w-11 text-kiaan-gold" />
                  <h4 className="mt-4 font-heading text-xl uppercase tracking-wide text-kiaan-ivory">
                    Enquiry Received
                  </h4>
                  <p className="mt-2 text-sm text-kiaan-silver">
                    Thank you, <span className="text-kiaan-gold">{form.name}</span>. Your
                    enquiry for <span className="text-kiaan-ivory">{form.interest}</span>{' '}
                    has been recorded.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: '',
                          phone: '',
                          email: '',
                          interest: 'General Studio Visit',
                          message: '',
                        });
                      }}
                    >
                      Send Another Enquiry
                    </Button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm bg-kiaan-gold px-4 py-2 text-xs font-heading font-semibold uppercase tracking-[0.14em] text-kiaan-black"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Input
                      id="enquiry-name"
                      label="Full Name *"
                      placeholder="Enter your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                    <Input
                      id="enquiry-phone"
                      label="Phone / WhatsApp *"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Input
                      id="enquiry-email"
                      label="Email Address"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="enquiry-interest"
                        className="text-xs font-heading uppercase tracking-[0.14em] text-kiaan-silver"
                      >
                        Program / Membership Interest
                      </label>
                      <select
                        id="enquiry-interest"
                        value={form.interest}
                        onChange={(e) =>
                          setForm({ ...form, interest: e.target.value })
                        }
                        className="w-full rounded-sm bg-kiaan-black/90 border border-kiaan-gold-dark/45 px-4 py-3 text-sm text-kiaan-ivory focus:border-kiaan-gold focus:outline-none"
                      >
                        <option value="General Studio Visit">
                          General Studio Visit
                        </option>
                        {MEMBERSHIP_PLANS.map((p) => (
                          <option
                            key={p.id}
                            value={`${p.name} (${p.duration})`}
                          >
                            Membership: {p.name} ({p.duration})
                          </option>
                        ))}
                        {PROGRAMS.map((pr) => (
                          <option key={pr.id} value={pr.name}>
                            Program: {pr.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <Input
                    id="enquiry-message"
                    label="Your Fitness Goals"
                    as="textarea"
                    rows={4}
                    placeholder="Tell us about your training goals or preferred visit time..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />

                  {error && (
                    <p role="alert" className="text-sm text-kiaan-gold">
                      {error}
                    </p>
                  )}

                  <Button type="submit" size="lg" className="w-full sm:w-auto">
                    <Send className="h-4 w-4" />
                    Send Enquiry
                  </Button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
