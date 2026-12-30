import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Home } from 'lucide-react';

export default function Sidebar() {
  const { pathname } = useLocation();
  const items = [
    { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
    { label: 'Members', to: '/users', icon: Users },
    { label: 'Public Website', to: '/', icon: Home },
  ];

  return (
    <aside className="w-full md:w-64 shrink-0 border-b md:border-b-0 md:border-r border-kiaan-gold-dark/40 bg-kiaan-charcoal p-5">
      <p className="text-[11px] font-heading uppercase tracking-[0.24em] text-kiaan-gold mb-4">
        Studio Portal
      </p>
      <nav className="flex md:flex-col gap-2">
        {items.map(({ label, to, icon: Icon }) => {
          const active = pathname === to;
          return (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-3 rounded-sm px-3.5 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-kiaan-gold text-kiaan-black font-semibold'
                  : 'text-kiaan-silver hover:bg-kiaan-black/50 hover:text-kiaan-gold'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
