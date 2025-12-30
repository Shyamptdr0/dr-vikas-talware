'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsSticky(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Conditions', href: '/conditions' },
  ];

  return (
    <>
      {/* Spacer to prevent jump */}
      {isSticky && <div style={{ height: 64 }} />}

      <nav
        className={`transition-all duration-300 ${
          isSticky
            ? 'fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur-xl shadow-md border-b'
            : 'relative bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between">

            {/* Logo */}
            <Link href="/" className="text-lg font-extrabold text-gray-900">
              Dr. Vikas Talware
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
              {navItems.map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-semibold text-gray-700 hover:text-blue-600 transition"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* CTA + Mobile */}
            <div className="flex items-center gap-3">
              <Link href="/contact">
                <Button
                  size="sm"
                  className="hidden sm:flex gap-2 rounded-full bg-blue-600 text-white px-5 hover:bg-blue-700 shadow"
                >
                  <Phone className="h-4 w-4" />
                  Contact
                </Button>
              </Link>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2 rounded-xl text-gray-700 hover:bg-blue-50"
              >
                {isOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mx-4 mt-2 rounded-2xl bg-white shadow-lg border p-4 space-y-2">
            {navItems.map(item => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-lg font-semibold text-gray-700 hover:bg-blue-50"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setIsOpen(false)}>
              <Button className="w-full rounded-xl bg-blue-600 text-white">
                Contact Clinic
              </Button>
            </Link>
          </div>
        )}
      </nav>
    </>
  );
}
