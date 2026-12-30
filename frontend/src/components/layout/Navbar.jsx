import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../../data/studioData';
import Button from '../common/Button';

export default function Navbar({ onJoinClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      if (location.pathname !== '/') return;
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i -= 1) {
        const el = document.querySelector(NAV_LINKS[i].href);
        if (el && el.offsetTop <= scrollPos) {
          setActiveHash(NAV_LINKS[i].href);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveHash(href);

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const target = document.querySelector(href);
        target?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
      return;
    }

    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleJoin = () => {
    setMobileOpen(false);
    if (onJoinClick) {
      onJoinClick();
      return;
    }
    const target = document.querySelector('#membership');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#membership');
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-kiaan-black/95 backdrop-blur-md border-b border-kiaan-gold-dark/40 shadow-card-dark py-2.5'
          : 'bg-gradient-to-b from-kiaan-black/90 via-kiaan-black/50 to-transparent py-4'
      }`}
    >
      <div className="mx-auto flex w-full items-center justify-between px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Brand Logo (never distorted or recolored) */}
        <Link
          to="/"
          onClick={(e) => handleNavClick(e, '#home')}
          aria-label="KIAAN Fitness Studio Home"
          className="relative flex items-center shrink-0"
        >
          <img
            src={BRAND.logo}
            alt="KIAAN FITNESS STUDIO"
            className="h-7 sm:h-8 w-auto object-contain rounded-sm"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-6">
          {NAV_LINKS.map((item) => {
            const isActive = activeHash === item.href && location.pathname === '/';
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative py-1 text-xs font-heading uppercase tracking-[0.18em] transition-colors duration-200 ${
                  isActive
                    ? 'text-kiaan-gold'
                    : 'text-kiaan-ivory/85 hover:text-kiaan-gold'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="kiaan-nav-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-kiaan-gold"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <Button
            size="sm"
            variant="outline"
            onClick={() => navigate('/login')}
            className="hidden sm:inline-flex"
          >
            Login
          </Button>
          <Button size="sm" onClick={handleJoin} className="hidden sm:inline-flex">
            Join Now
          </Button>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden flex h-10 w-10 items-center justify-center rounded-sm border border-kiaan-gold-dark/60 bg-kiaan-charcoal/90 text-kiaan-ivory hover:border-kiaan-gold hover:text-kiaan-gold transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden max-h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain border-t border-kiaan-gold-dark/40 bg-kiaan-black/98 backdrop-blur-lg"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex w-full flex-col gap-1 px-4 sm:px-6 py-6"
            >
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03 }}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="border-b border-kiaan-charcoal py-3 font-heading text-base uppercase tracking-[0.2em] text-kiaan-ivory hover:text-kiaan-gold transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}
              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <Button onClick={handleJoin} className="w-full">
                  Join Now
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/login');
                  }}
                  className="w-full"
                >
                  Login
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
