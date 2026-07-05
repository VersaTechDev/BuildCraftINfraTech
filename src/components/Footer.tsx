'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Building2, Mail, Phone, MapPin, Hammer, Award } from 'lucide-react';

export default function Footer() {
  const pathname = usePathname();

  // Hide Footer for Admin views
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-white/10 bg-zinc-950 text-gray-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-white overflow-hidden">
                <img src="/ARlogo.png" alt="AR Buildcraft" className="h-full w-full object-cover" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                AR <span className="text-amber-500">BUILDCRAFT</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              We design, build, and deliver state-of-the-art modern spaces in Bihar. Dedicated to construction quality, transparent planning, and customer satisfaction.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-amber-500 transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-amber-500 transition-colors">Our Services</Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-amber-500 transition-colors">Projects Showcase</Link>
              </li>
              <li>
                <Link href="/track" className="hover:text-amber-500 transition-colors">Track Project</Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-amber-500 transition-colors">Book Site Visit</Link>
              </li>
            </ul>
          </div>

          {/* Services Quick links */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              <li>Architectural Design & 3D planning</li>
              <li>Residential & Commercial Construction</li>
              <li>Electrical & Plumbing Solutions</li>
              <li>Interior Design & Decoration</li>
              <li>Renovation & Remodeling</li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                <span>Patna, Bihar, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-amber-500 shrink-0" />
                <a href="tel:+919876543210" className="hover:text-amber-500 transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-amber-500 shrink-0" />
                <a href="mailto:info@arbuildcraft.in" className="hover:text-amber-500 transition-colors">info@arbuildcraft.in</a>
              </li>
            </ul>
            <div className="mt-4 pt-2">
              <Link href="/admin/login" className="text-xs text-gray-600 hover:text-amber-500 transition-colors">
                Admin Dashboard Access
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            &copy; {currentYear} AR Buildcraft Infra Tech. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-gray-500">
            <span>Designed & Built with Trust</span>
            <span>•</span>
            <span>Bihar's Premium Infrastructure Builder</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
