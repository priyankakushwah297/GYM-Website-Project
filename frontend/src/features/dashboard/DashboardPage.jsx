import { Link } from 'react-router-dom';
import Sidebar from '../../components/layout/Sidebar';
import { BRAND } from '../../data/studioData';

export default function DashboardPage() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-kiaan-black text-kiaan-ivory">
      <Sidebar />
      <main className="flex-1 p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-kiaan-gold-dark/35 pb-6">
          <div>
            <p className="text-xs font-heading uppercase tracking-[0.24em] text-kiaan-gold">
              {BRAND.name}
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl uppercase tracking-wide">
              Studio Dashboard
            </h1>
          </div>
          <Link
            to="/"
            className="rounded-sm border border-kiaan-gold/70 px-4 py-2 text-xs font-heading uppercase tracking-[0.16em] text-kiaan-gold hover:bg-kiaan-gold hover:text-kiaan-black transition-colors"
          >
            View Public Site
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="kiaan-card rounded-sm p-6">
            <p className="text-xs font-heading uppercase tracking-[0.2em] text-kiaan-silver">
              Active Focus
            </p>
            <p className="mt-2 font-display text-2xl text-kiaan-gold">
              Strength & InBody
            </p>
          </div>
          <div className="kiaan-card rounded-sm p-6">
            <p className="text-xs font-heading uppercase tracking-[0.2em] text-kiaan-silver">
              Member Directory
            </p>
            <Link
              to="/users"
              className="mt-2 inline-block font-heading text-xl uppercase text-kiaan-ivory hover:text-kiaan-gold transition-colors"
            >
              Manage Members →
            </Link>
          </div>
          <div className="kiaan-card rounded-sm p-6">
            <p className="text-xs font-heading uppercase tracking-[0.2em] text-kiaan-silver">
              Tagline
            </p>
            <p className="mt-2 font-heading text-lg uppercase tracking-wider text-kiaan-ivory">
              {BRAND.tagline}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
