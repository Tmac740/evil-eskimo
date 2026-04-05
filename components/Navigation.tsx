'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-dark-gray border-b border-gold/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold text-gold">
            EvilEskimo
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-gold transition">Home</Link>
            <Link href="/gallery" className="hover:text-gold transition">Gallery</Link>
            <Link href="/services" className="hover:text-gold transition">Services</Link>
            <Link href="/about" className="hover:text-gold transition">About</Link>
            <Link href="/contact" className="hover:text-gold transition">Contact</Link>
            <Link href="/members" className="text-gold border border-gold px-4 py-2 rounded hover:bg-gold/10 transition">
              Members
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gold"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block hover:text-gold transition py-2">Home</Link>
            <Link href="/gallery" className="block hover:text-gold transition py-2">Gallery</Link>
            <Link href="/services" className="block hover:text-gold transition py-2">Services</Link>
            <Link href="/about" className="block hover:text-gold transition py-2">About</Link>
            <Link href="/contact" className="block hover:text-gold transition py-2">Contact</Link>
            <Link href="/members" className="block text-gold border border-gold px-4 py-2 rounded hover:bg-gold/10 transition">
              Members
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
