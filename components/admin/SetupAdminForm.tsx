'use client';

import { useState } from 'react';
import { Shield, Loader2, CheckCircle2, Eye, EyeOff, Key } from 'lucide-react';

export default function SetupAdminForm() {
  const [email, setEmail] = useState('admin@sejalaphoto.com');
  const [password, setPassword] = useState('');
  const [setupToken, setSetupToken] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showToken, setShowToken] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/setup-admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, setupToken }),
      });

      const data = await res.json();

      if (!res.ok) {
        setResult({ type: 'error', message: data.error || 'Gagal membuat admin' });
      } else {
        setResult({
          type: 'success',
          message: `${data.message} Sekarang kamu bisa login di /admin/login dengan email: ${data.email}`,
        });
      }
    } catch {
      setResult({ type: 'error', message: 'Terjadi kesalahan jaringan. Coba lagi.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-12"
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'fixed',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ width: '100%', maxWidth: '460px', position: 'relative' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '64px',
              height: '64px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
              marginBottom: '1rem',
              boxShadow: '0 8px 32px rgba(59,130,246,0.35)',
            }}
          >
            <Shield size={32} color="white" />
          </div>
          <h1
            style={{
              fontSize: '1.75rem',
              fontWeight: 700,
              color: '#f1f5f9',
              letterSpacing: '-0.025em',
              marginBottom: '0.375rem',
            }}
          >
            Setup Admin
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
            Buat akun admin untuk pertama kali
          </p>
        </div>

        {/* Warning Banner */}
        <div
          style={{
            background: 'rgba(245,158,11,0.1)',
            border: '1px solid rgba(245,158,11,0.3)',
            borderRadius: '12px',
            padding: '0.75rem 1rem',
            marginBottom: '1.5rem',
            display: 'flex',
            gap: '0.625rem',
            alignItems: 'flex-start',
          }}
        >
          <span style={{ fontSize: '1rem', flexShrink: 0, marginTop: '1px' }}>⚠️</span>
          <p style={{ color: '#fbbf24', fontSize: '0.8125rem', lineHeight: '1.5', margin: 0 }}>
            Halaman ini hanya untuk setup awal. Setelah akun admin dibuat, hapus atau nonaktifkan
            halaman ini.
          </p>
        </div>

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          style={{
            background: 'rgba(30, 41, 59, 0.8)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(148,163,184,0.12)',
            borderRadius: '20px',
            padding: '2rem',
            boxShadow: '0 25px 50px rgba(0,0,0,0.4)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
          }}
        >
          {/* Email */}
          <div>
            <label
              htmlFor="setup-email"
              style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#94a3b8', marginBottom: '0.5rem' }}
            >
              Email Admin
            </label>
            <input
              id="setup-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="admin@sejalaphoto.com"
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                background: 'rgba(15,23,42,0.6)',
                border: '1px solid rgba(148,163,184,0.15)',
                borderRadius: '10px',
                color: '#f1f5f9',
                fontSize: '0.9375rem',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="setup-password"
              style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#94a3b8', marginBottom: '0.5rem' }}
            >
              Password (min. 6 karakter)
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="setup-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                placeholder="Buat password yang kuat"
                style={{
                  width: '100%',
                  padding: '0.75rem 3rem 0.75rem 1rem',
                  background: 'rgba(15,23,42,0.6)',
                  border: '1px solid rgba(148,163,184,0.15)',
                  borderRadius: '10px',
                  color: '#f1f5f9',
                  fontSize: '0.9375rem',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '0.75rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: '#64748b',
                  cursor: 'pointer',
                  padding: '0.25rem',
                  display: 'flex',
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Setup Token */}
          <div>
            <label
              htmlFor="setup-token"
              style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#94a3b8', marginBottom: '0.5rem' }}
            >
              Setup Token
              <span style={{ color: '#64748b', fontWeight: 400, marginLeft: '0.375rem' }}>
                (dari ADMIN_SETUP_TOKEN di .env.local)
              </span>
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="setup-token"
                type={showToken ? 'text' : 'password'}
                value={setupToken}
                onChange={(e) => setSetupToken(e.target.value)}
                required
                placeholder="Masukkan ADMIN_SETUP_TOKEN"
                style={{
                  width: '100%',
                  padding: '0.75rem 3rem 0.75rem 1rem',
                  background: 'rgba(15,23,42,0.6)',
                  border: '1px solid rgba(148,163,184,0.15)',
                  borderRadius: '10px',
                  color: '#f1f5f9',
                  fontSize: '0.9375rem',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
              <button
                type="button"
                onClick={() => setShowToken(!showToken)}
                style={{
                  position: 'absolute',
                  right: '0.75rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: '#64748b',
                  cursor: 'pointer',
                  padding: '0.25rem',
                  display: 'flex',
                }}
              >
                {showToken ? <EyeOff size={18} /> : <Key size={18} />}
              </button>
            </div>
          </div>

          {/* Result message */}
          {result && (
            <div
              style={{
                padding: '0.875rem 1rem',
                borderRadius: '10px',
                background:
                  result.type === 'success'
                    ? 'rgba(34,197,94,0.1)'
                    : 'rgba(239,68,68,0.1)',
                border: `1px solid ${result.type === 'success' ? 'rgba(34,197,94,0.25)' : 'rgba(239,68,68,0.25)'}`,
                color: result.type === 'success' ? '#4ade80' : '#f87171',
                fontSize: '0.875rem',
                lineHeight: '1.5',
                display: 'flex',
                gap: '0.5rem',
                alignItems: 'flex-start',
              }}
            >
              {result.type === 'success' && (
                <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '1px' }} />
              )}
              <span>{result.message}</span>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            style={{
              width: '100%',
              padding: '0.875rem',
              background: isLoading
                ? 'rgba(59,130,246,0.5)'
                : 'linear-gradient(135deg, #3b82f6, #6366f1)',
              border: 'none',
              borderRadius: '12px',
              color: 'white',
              fontSize: '0.9375rem',
              fontWeight: 600,
              cursor: isLoading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              boxShadow: '0 4px 16px rgba(59,130,246,0.3)',
              transition: 'opacity 0.2s',
            }}
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
                Membuat akun...
              </>
            ) : (
              <>
                <Shield size={18} />
                Buat Akun Admin
              </>
            )}
          </button>

          {/* Link to login */}
          {result?.type === 'success' && (
            <a
              href="/admin/login"
              style={{
                display: 'block',
                textAlign: 'center',
                color: '#60a5fa',
                fontSize: '0.875rem',
                textDecoration: 'none',
                fontWeight: 500,
              }}
            >
              → Pergi ke halaman login
            </a>
          )}
        </form>

        {/* Instructions */}
        <div
          style={{
            marginTop: '1.5rem',
            background: 'rgba(30,41,59,0.5)',
            border: '1px solid rgba(148,163,184,0.1)',
            borderRadius: '12px',
            padding: '1rem 1.25rem',
          }}
        >
          <p style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Langkah Setup
          </p>
          <ol style={{ color: '#94a3b8', fontSize: '0.8125rem', lineHeight: '1.8', margin: 0, paddingLeft: '1.25rem' }}>
            <li>Tambahkan <code style={{ background: 'rgba(59,130,246,0.15)', color: '#60a5fa', padding: '0 4px', borderRadius: '4px' }}>SUPABASE_SERVICE_ROLE_KEY</code> ke <code style={{ background: 'rgba(59,130,246,0.15)', color: '#60a5fa', padding: '0 4px', borderRadius: '4px' }}>.env.local</code></li>
            <li>Tambahkan <code style={{ background: 'rgba(59,130,246,0.15)', color: '#60a5fa', padding: '0 4px', borderRadius: '4px' }}>ADMIN_SETUP_TOKEN</code> dengan nilai sembarang</li>
            <li>Isi form di atas dan klik tombol</li>
            <li>Login di <code style={{ background: 'rgba(59,130,246,0.15)', color: '#60a5fa', padding: '0 4px', borderRadius: '4px' }}>/admin/login</code></li>
          </ol>
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
