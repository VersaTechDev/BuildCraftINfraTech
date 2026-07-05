'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Building2, KeyRound, Mail, Loader2, AlertCircle } from 'lucide-react';

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@arbuildcraft.in');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // If already authenticated, redirect to dashboard
  useEffect(() => {
    if (localStorage.getItem('admin_authenticated') === 'true') {
      router.push('/admin/dashboard');
    }
  }, [router]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate verification delay
    setTimeout(() => {
      if (email === 'admin@arbuildcraft.in' && password === 'admin123') {
        localStorage.setItem('admin_authenticated', 'true');
        router.push('/admin/dashboard');
      } else {
        setError('Invalid admin credentials. Please use email: admin@arbuildcraft.in and password: admin123');
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="flex-grow flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full p-8 border border-zinc-900 bg-zinc-900/30 backdrop-blur rounded-2xl space-y-6">
        
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500 text-black shadow-lg">
            <Building2 className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-2xl font-extrabold text-white">Admin Dashboard Login</h2>
          <p className="mt-1.5 text-xs text-gray-400">
            Secure administration panel access gate
          </p>
        </div>

        {error && (
          <div className="rounded-lg border border-rose-500/20 bg-rose-500/5 p-3.5 flex items-start gap-2.5 text-xs text-rose-400 leading-relaxed">
            <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-amber-500"
                placeholder="admin@arbuildcraft.in"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">Password</label>
            <div className="relative">
              <KeyRound className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-zinc-850 bg-zinc-900/20 py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-amber-500"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center rounded-lg bg-amber-500 py-3.5 text-sm font-bold text-black hover:bg-amber-600 transition-colors shadow-lg disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin mr-2" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <span>Access Dashboard</span>
              )}
            </button>
          </div>
        </form>

        <div className="text-center pt-2">
          <p className="text-[10px] text-zinc-550">
            For local evaluation testing: Use the default filled credentials.
          </p>
        </div>

      </div>
    </div>
  );
}
