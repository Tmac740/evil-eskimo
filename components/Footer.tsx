'use client';

import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-gray border-t border-gold/20 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-gold mb-4">EvilEskimo</h3>
            <p className="text-gray-400">Premium custom CNC machining and engraving services.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-gold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/" className="hover:text-gold transition">Home</Link></li>
              <li><Link href="/gallery" className="hover:text-gold transition">Gallery</Link></li>
              <li><Link href="/services" className="hover:text-gold transition">Services</Link></li>
              <li><Link href="/about" className="hover:text-gold transition">About</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-gold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="mailto:contact@evileskimo.com" className="hover:text-gold transition">Email</a></li>
              <li><a href="tel:+1234567890" className="hover:text-gold transition">Phone</a></li>
              <li><Link href="/contact" className="hover:text-gold transition">Contact Form</Link></li>
            </ul>
          </div>

          {/* Members */}
          <div>
            <h4 className="text-lg font-semibold text-gold mb-4">Members</h4>
            <p className="text-gray-400 mb-4">Get exclusive access to latest products and updates.</p>
            <Link href="/members" className="inline-block bg-gold text-dark px-6 py-2 rounded font-semibold hover:bg-accent transition">
              Join Now
            </Link>
          </div>
        </div>

        <div className="border-t border-gold/20 pt-8 text-center text-gray-500">
          <p>&copy; {currentYear} EvilEskimo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
