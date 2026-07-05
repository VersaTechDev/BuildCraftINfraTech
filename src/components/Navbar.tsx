'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Building2, HardHat } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Hide Navbar for Admin views to keep dashboard clean
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Projects Showcase', href: '/projects' },
    { name: 'Track Project', href: '/track' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/60 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white overflow-hidden shadow-md transition-transform group-hover:scale-105">
              <img src="/ARlogo.png" alt="AR Buildcraft" className="h-full w-full object-cover" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                AR <span className="text-amber-500">BUILDCRAFT</span>
              </span>
              <span className="hidden sm:block text-[10px] tracking-widest text-gray-400 uppercase font-semibold">
                Infra Tech
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-amber-500 ${
                    isActive ? 'text-amber-500 font-semibold' : 'text-gray-300'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Call to Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 text-sm font-semibold text-gray-300 hover:text-amber-500 transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>+91 98765 43210</span>
            </a>
            <Link
              href="/book"
              className="inline-flex items-center justify-center rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-bold text-black hover:bg-amber-600 transition-all shadow-[0_4px_14px_rgba(245,158,11,0.3)] hover:scale-[1.02]"
            >
              Book Site Visit (₹1200)
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-4">
            <Link
              href="/book"
              className="inline-flex items-center justify-center rounded-md bg-amber-500 px-3 py-1.5 text-xs font-bold text-black hover:bg-amber-600 transition-all"
            >
              Book Visit
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/10 hover:text-white focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden border-b border-white/10 bg-zinc-950 px-4 py-4 space-y-3">
          <div className="space-y-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block rounded-md px-3 py-2 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-amber-500/10 text-amber-500 font-semibold'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
          <div className="border-t border-white/10 pt-4 pb-2">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 px-3 py-2 text-base font-medium text-gray-300 hover:text-amber-500"
            >
              <Phone className="h-5 w-5" />
              <span>Call: +91 98765 43210</span>
            </a>
            <div className="mt-3 px-3">
              <Link
                href="/book"
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center rounded-md bg-amber-500 py-3 text-center text-sm font-bold text-black hover:bg-amber-600 transition-colors shadow-lg"
              >
                Book Site Visit (₹1200)
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
