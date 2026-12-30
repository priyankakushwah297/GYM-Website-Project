import { useState } from 'react';
import { Expand } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/studioData';
import { Reveal, SectionHeader } from '../common/SectionHeader';

const BENTO_ORDER = ['gal-1', 'gal-2', 'gal-3', 'gal-5', 'gal-4', 'gal-6'];

const BENTO_SPANS = {
  'gal-1': 'lg:col-span-5',
  'gal-2': 'lg:col-span-4',
  'gal-3': 'lg:col-span-3',
  'gal-5': 'lg:col-span-3',
  'gal-4': 'lg:col-span-5',
  'gal-6': 'lg:col-span-4',
};

export default function GallerySection({ onOpenLightbox }) {
  const [category, setCategory] = useState('All');
  const categories = [
    'All',
    'Strength Floor',
    'Cardio & Conditioning',
    'Machines & Functional',
    'Diagnostics',
  ];

  const isAll = category === 'All';
  const visibleItems = isAll
    ? BENTO_ORDER.map((id) => GALLERY_ITEMS.find((g) => g.id === id)).filter(Boolean)
    : GALLERY_ITEMS.filter((item) => item.category === category);

  const filteredGridClass =
    visibleItems.length === 1
      ? 'grid-cols-1 max-w-3xl'
      : visibleItems.length === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="gallery"
      className="relative py-16 lg:py-20 bg-kiaan-charcoal/35 border-t border-kiaan-gold-dark/25"
    >
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Studio Gallery"
            title="CAPTURED INSIDE"
            highlight="KIAAN"
            subtitle="Every image below is an authentic photograph of KIAAN Fitness Studio—click any frame to open the fullscreen lightbox."
          />

          <div className="flex flex-wrap gap-2 shrink-0">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-sm border px-3 py-1.5 text-xs font-heading uppercase tracking-[0.15em] transition-all ${
                  category === cat
                    ? 'border-kiaan-gold bg-kiaan-gold text-kiaan-black font-semibold'
                    : 'border-kiaan-gold-dark/45 bg-kiaan-black text-kiaan-silver hover:border-kiaan-gold hover:text-kiaan-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Balanced Responsive Architectural Grid */}
        <div
          className={`mt-8 grid gap-4 lg:gap-5 ${
            isAll ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-12' : filteredGridClass
          }`}
        >
          {visibleItems.map((item, idx) => {
            const spanClass = isAll ? BENTO_SPANS[item.id] || 'lg:col-span-4' : '';
            const focalClass =
              item.aspect === 'tall' ? 'object-cover object-top' : 'object-cover object-center';

            return (
              <Reveal key={item.id} delay={idx * 0.04} className={spanClass}>
                <button
                  type="button"
                  onClick={() => onOpenLightbox?.(visibleItems, idx)}
                  className="kiaan-card group relative block w-full h-[240px] sm:h-[270px] lg:h-[310px] overflow-hidden rounded-sm text-left"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className={`h-full w-full ${focalClass} transition-transform duration-700 group-hover:scale-105`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-kiaan-black/90 via-kiaan-black/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                  <div className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-sm border border-kiaan-gold/60 bg-kiaan-black/80 text-kiaan-gold opacity-85 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                    <Expand className="h-4 w-4" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-[10px] font-heading uppercase tracking-[0.22em] text-kiaan-gold">
                      {item.category}
                    </p>
                    <p className="mt-0.5 font-heading text-base sm:text-lg uppercase tracking-wide text-kiaan-ivory">
                      {item.title}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
