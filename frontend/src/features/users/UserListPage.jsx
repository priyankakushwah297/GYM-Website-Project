import { Link } from 'react-router-dom';
import Sidebar from '../../components/layout/Sidebar';

export default function UserListPage() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-kiaan-black text-kiaan-ivory">
      <Sidebar />
      <main className="flex-1 p-6 sm:p-10">
        <h1 className="font-display text-2xl sm:text-3xl uppercase tracking-wide">
          Studio Members
        </h1>
        <p className="mt-2 text-sm text-kiaan-silver">
          Connect your backend `/users` endpoint to list active KIAAN members.
        </p>
        <div className="mt-6 kiaan-card rounded-sm p-6">
          <Link
            to="/users/sample"
            className="text-sm font-heading uppercase tracking-wider text-kiaan-gold hover:underline"
          >
            View Sample Member Profile →
          </Link>
        </div>
      </main>
    </div>
  );
}
