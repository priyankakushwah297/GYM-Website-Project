import { Link, useParams } from 'react-router-dom';
import Sidebar from '../../components/layout/Sidebar';

export default function UserDetailPage() {
  const { id } = useParams();

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-kiaan-black text-kiaan-ivory">
      <Sidebar />
      <main className="flex-1 p-6 sm:p-10">
        <Link
          to="/users"
          className="text-xs font-heading uppercase tracking-[0.2em] text-kiaan-gold hover:underline"
        >
          ← Back to Members
        </Link>
        <h1 className="mt-4 font-display text-2xl sm:text-3xl uppercase tracking-wide">
          Member Details ({id || 'Profile'})
        </h1>
        <p className="mt-2 text-sm text-kiaan-silver">
          Ready for backend member records and InBody scan history integration.
        </p>
      </main>
    </div>
  );
}
