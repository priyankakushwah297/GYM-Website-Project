import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';
import conquerCardioImg from '../../assets/images/conquer-cardio.jpg';
import { BRAND } from '../../data/studioData';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please enter both your email and password.');
      return;
    }
    setError('');
    navigate('/dashboard');
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-kiaan-black px-4 py-12 overflow-hidden">
      <img
        src={conquerCardioImg}
        alt="KIAAN Fitness Studio interior"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-kiaan-black/90 via-kiaan-black/80 to-kiaan-black" />

      <div className="relative z-10 w-full max-w-md rounded-sm border border-kiaan-gold-dark/60 bg-kiaan-charcoal/95 p-7 sm:p-9 shadow-card-dark backdrop-blur-md">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-heading uppercase tracking-[0.2em] text-kiaan-silver hover:text-kiaan-gold transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Studio
        </Link>

        <div className="mt-6 flex flex-col items-center text-center">
          <img
            src={BRAND.logo}
            alt="KIAAN FITNESS STUDIO"
            className="h-9 sm:h-10 w-auto object-contain rounded-sm"
          />
          <p className="mt-3 text-[11px] font-heading uppercase tracking-[0.26em] text-kiaan-gold">
            Member Portal
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl uppercase tracking-wide text-kiaan-ivory">
            Member Login
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <Input
            id="login-email"
            label="Email"
            type="email"
            placeholder="member@kiaanfitness.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            id="login-password"
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="text-xs text-kiaan-gold">{error}</p>}

          <Button type="submit" className="w-full">
            <Lock className="h-4 w-4" />
            Sign In
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-kiaan-silver">
          New to KIAAN?{' '}
          <Link to="/register" className="text-kiaan-gold hover:underline">
            Create Member Account
          </Link>
        </p>
      </div>
    </div>
  );
}
