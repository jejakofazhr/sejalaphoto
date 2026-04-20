'use client';

import { Mail, Phone, AtSign } from 'lucide-react';

const navLinks = [
  { href: '#layanan', label: 'Layanan' },
  { href: '#paket', label: 'Paket' },
  { href: '#portofolio', label: 'Portofolio' },
  { href: '#booking', label: 'Booking' },
];

export default function FooterSection() {
  return (
    <footer id="footer" className="bg-brand-dark text-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-bold text-white mb-3">
              SejalaPhoto
            </h3>
            <p className="text-brand-bg/60 text-sm leading-relaxed">
              Mengabadikan momen berharga Anda dengan sentuhan profesional.
              Berbasis di Purwokerto, Jawa Tengah.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-white mb-4">Navigasi</h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-brand-bg/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Kontak</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:hello@sejalaphoto.com"
                  className="flex items-center gap-3 text-brand-bg/60 text-sm hover:text-white transition-colors"
                >
                  <Mail size={16} className="shrink-0" />
                  hello@sejalaphoto.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-brand-bg/60 text-sm hover:text-white transition-colors"
                >
                  <Phone size={16} className="shrink-0" />
                  +62 812-3456-7890
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/sejalaphoto"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-brand-bg/60 text-sm hover:text-white transition-colors"
                >
                  <AtSign size={16} className="shrink-0" />
                  @sejalaphoto
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-brand-bg/40 text-sm">
            © 2025 SejalaPhoto. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
