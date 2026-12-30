import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import SplashScreen from '../../components/layout/SplashScreen';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import HeroSection from '../../components/sections/HeroSection';
import AboutSection from '../../components/sections/AboutSection';
import ProgramsSection from '../../components/sections/ProgramsSection';
import WhyChooseSection from '../../components/sections/WhyChooseSection';
import TrainersSection from '../../components/sections/TrainersSection';
import FacilitiesSection from '../../components/sections/FacilitiesSection';
import TransformationSection from '../../components/sections/TransformationSection';
import MembershipSection from '../../components/sections/MembershipSection';
import GallerySection from '../../components/sections/GallerySection';
import TestimonialsSection from '../../components/sections/TestimonialsSection';
import ContactSection from '../../components/sections/ContactSection';
import LightboxModal from '../../components/common/LightboxModal';
import { BackToTop } from '../../components/common/MotionChrome';

export default function HomePage() {
  const [lightboxItems, setLightboxItems] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [preselectedInterest, setPreselectedInterest] = useState('');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const openLightbox = (items, index) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  return (
    <div className="min-h-screen bg-kiaan-black text-kiaan-ivory">
      <SplashScreen />
      <Navbar
        onJoinClick={() => {
          document.querySelector('#membership')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <main>
        <HeroSection
          onJoinClick={() => {
            document.querySelector('#membership')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
        <AboutSection />
        <ProgramsSection
          onSelectProgram={(name) => setPreselectedInterest(name)}
        />
        <WhyChooseSection />
        <TrainersSection />
        <FacilitiesSection onOpenLightbox={openLightbox} />
        <TransformationSection />
        <MembershipSection
          onSelectPlan={(plan) => setPreselectedInterest(plan)}
        />
        <GallerySection onOpenLightbox={openLightbox} />
        <TestimonialsSection />
        <ContactSection preselectedInterest={preselectedInterest} />
      </main>

      <Footer />
      <BackToTop />

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
