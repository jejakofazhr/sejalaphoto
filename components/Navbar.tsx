'use client';

import { useNavbar } from '@/hooks/useNavbar';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '#layanan', label: 'Layanan' },
  { href: '#paket', label: 'Paket' },
  { href: '#portofolio', label: 'Portofolio' },
  { href: '#booking', label: 'Booking' },
];

export default function Navbar() {
  const {
    isScrolled,
    activeSection,
    isMobileMenuOpen,
    toggleMobileMenu,
    closeMobileMenu,
  } = useNavbar();

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-white/90 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a
            href="#"
            className="font-heading text-2xl sm:text-3xl font-bold text-brand-blue tracking-tight"
          >
            SejalaPhoto
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeSection === link.href.slice(1)
                    ? 'text-brand-blue bg-brand-blue/10'
                    : 'text-brand-dark hover:text-brand-blue hover:bg-brand-blue/5'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile toggle */}
          <button
            id="mobile-menu-toggle"
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg text-brand-dark hover:bg-brand-blue/10 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-brand-white/95 backdrop-blur-md border-t border-brand-bg px-4 pb-4 pt-2 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMobileMenu}
              className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                activeSection === link.href.slice(1)
                  ? 'text-brand-blue bg-brand-blue/10'
                  : 'text-brand-dark hover:text-brand-blue hover:bg-brand-blue/5'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
