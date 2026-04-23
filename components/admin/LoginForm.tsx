'use client';

import { useAdminAuth } from '@/hooks/useAdminAuth';
import { LogIn, Loader2 } from 'lucide-react';

export default function LoginForm() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    error,
    isLoading,
    handleLogin,
  } = useAdminAuth();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleLogin();
  };

  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="font-heading text-3xl font-bold text-brand-blue mb-2">
            SejalaPhoto
          </h1>
          <p className="text-brand-muted text-sm">Admin Panel</p>
        </div>

        {/* Login Card */}
        <form
          onSubmit={onSubmit}
          className="bg-brand-white rounded-2xl shadow-xl p-8 space-y-5"
        >
          <div>
            <label
              htmlFor="login-email"
              className="block text-sm font-semibold text-brand-dark mb-2"
            >
              Email
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@sejalaphoto.com"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-brand-bg/30 text-brand-dark placeholder:text-brand-muted/50 focus-visible:outline-none focus-visible:ring-2 focus:ring-brand-blue/30 transition"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-sm font-semibold text-brand-dark mb-2"
            >
              Password
            </label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-brand-bg/30 text-brand-dark placeholder:text-brand-muted/50 focus-visible:outline-none focus-visible:ring-2 focus:ring-brand-blue/30 transition"
            />
          </div>

          {error && (
            <div className="px-4 py-3 rounded-xl bg-red-50 text-brand-danger text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-full bg-brand-blue text-white font-semibold text-sm hover:bg-brand-blue-dark transition duration-300 shadow-lg shadow-brand-blue/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Masuk…
              </>
            ) : (
              <>
                <LogIn size={18} />
                Masuk
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
