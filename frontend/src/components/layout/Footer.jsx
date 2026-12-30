import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, CONTACT_INFO, NAV_LINKS, PROGRAMS } from '../../data/studioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-kiaan-black text-kiaan-ivory">
      {/* Subtle gold gradient top hairline */}
      <div
        aria-hidden="true"
        className="h-[1px] w-full bg-gradient-to-r from-transparent via-kiaan-gold/65 to-transparent"
      />

      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-9 lg:py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12 items-start">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <img
              src={BRAND.logo}
              alt="KIAAN FITNESS STUDIO"
              className="h-8 sm:h-9 w-auto object-contain"
            />
            <p className="mt-3 font-heading text-xs uppercase tracking-[0.26em] text-kiaan-gold">
              {BRAND.tagline}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-kiaan-silver">
              Premium strength floor, commercial cardio conditioning, and InBody
              progress diagnostics engineered for disciplined transformation.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {CONTACT_INFO.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="inline-flex items-center gap-1 rounded-sm border border-kiaan-gold-dark/50 bg-kiaan-charcoal px-2.5 py-1 text-[11px] font-heading uppercase tracking-wider text-kiaan-ivory hover:border-kiaan-gold hover:text-kiaan-gold transition-colors"
                >
                  {social.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation (2-column compact grid to avoid tall empty gap) */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs uppercase tracking-[0.24em] text-kiaan-gold">
              Navigation
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-kiaan-silver hover:text-kiaan-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to="/login"
                  className="text-sm text-kiaan-silver hover:text-kiaan-gold transition-colors"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs (2-column compact grid matching height) */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs uppercase tracking-[0.24em] text-kiaan-gold">
              Programs
            </h3>
            <ul className="mt-3 space-y-2">
              {PROGRAMS.slice(0, 5).map((prog) => (
                <li key={prog.id}>
                  <a
                    href="#programs"
                    className="text-sm text-kiaan-silver hover:text-kiaan-gold transition-colors"
                  >
                    {prog.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#programs"
                  className="inline-flex items-center gap-1 text-xs font-heading uppercase tracking-[0.16em] text-kiaan-gold hover:text-kiaan-ivory transition-colors pt-0.5"
                >
                  View All Programs
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Studio Contact & Hours */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs uppercase tracking-[0.24em] text-kiaan-gold">
              Studio Contact
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-kiaan-silver">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-kiaan-gold shrink-0 mt-0.5" />
                <span className="leading-snug">
                  {CONTACT_INFO.addressLine1}, {CONTACT_INFO.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-kiaan-gold shrink-0" />
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="hover:text-kiaan-gold transition-colors"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5 min-w-0">
                <Mail className="h-4 w-4 text-kiaan-gold shrink-0" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="break-all hover:text-kiaan-gold transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-kiaan-gold shrink-0 mt-0.5" />
                <span className="text-xs leading-snug">
                  Mon–Sat: 5:30 AM – 10:00 PM · Sun: 7:00 AM – 1:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-kiaan-charcoal pt-5 text-xs text-kiaan-silver">
          <p>© {year} KIAAN FITNESS STUDIO. All rights reserved.</p>
          <p className="hidden md:block text-[11px] uppercase tracking-[0.18em] text-kiaan-silver/70">
            {BRAND.positioning}
          </p>
          <p className="font-heading uppercase tracking-[0.22em] text-kiaan-gold/85 sm:pr-12 lg:pr-14">
            {BRAND.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
