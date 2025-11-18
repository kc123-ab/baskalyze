'use client';

import Link from 'next/link';
import Image from 'next/image';

export function Footer() {
  return (
    <footer className="bg-orange-500 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">

          {/* Logo + Description – Bigger column */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-4 hover:opacity-90 transition">
              <div className="relative w-16 h-16 md:w-20 md:h-20">
                <Image
                  src="/logow.png"
                  alt="Baskalyze"
                  fill
                  className="object-contain drop-shadow-lg"
                  priority
                />
              </div>
              <span className="text-3xl md:text-4xl font-black">Baskalyze</span>
            </Link>
            <p className="mt-6 text-orange-100 text-base max-w-md leading-relaxed">
              The most advanced basketball intelligence platform — combining AI analytics, 
              player tracking, strategy automation, and fan engagement in one powerful system.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h4 className="font-bold text-lg mb-5">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-orange-100 hover:text-white transition text-base">Home</Link></li>
              <li><Link href="/about" className="text-orange-100 hover:text-white transition text-base">About</Link></li>
              <li><Link href="/contact" className="text-orange-100 hover:text-white transition text-base">Contact</Link></li>
            </ul>
          </div>

          {/* Product */}
          <div className="md:col-span-2">
            <h4 className="font-bold text-lg mb-5">Product</h4>
            <ul className="space-y-3">
              <li><Link href="/features" className="text-orange-100 hover:text-white transition text-base">Features</Link></li>
              <li><Link href="/documentation" className="text-orange-100 hover:text-white transition text-base">Documentation</Link></li>
              <li><Link href="/privacy" className="text-orange-100 hover:text-white transition text-base">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Follow Us */}
          <div className="md:col-span-3">
            <h4 className="font-bold text-lg mb-5">Follow Us</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-orange-100 hover:text-white transition text-base flex items-center gap-2">Twitter →</a></li>
              <li><a href="#" className="text-orange-100 hover:text-white transition text-base flex items-center gap-2">LinkedIn →</a></li>
              <li><a href="#" className="text-orange-100 hover:text-white transition text-base flex items-center gap-2">Instagram →</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-orange-400/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-orange-100 text-sm">
            © 2025 <span className="font-bold">Baskalyze</span>. Made with 🔥 for basketball.
          </p>

          <div className="flex gap-8 text-sm">
            <Link href="/privacy" className="text-orange-100 hover:text-white transition">
              Privacy
            </Link>
            <Link href="/terms" className="text-orange-100 hover:text-white transition">
              Terms
            </Link>
            <Link href="/cookies" className="text-orange-100 hover:text-white transition">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}