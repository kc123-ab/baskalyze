'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, isAuthenticated } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white">
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        {/* Logo Only – Larger, No Background, No Text */}
        <Link href="/" className="flex items-center hover:opacity-90 transition">
          <div className="relative w-20 h-20 md:w-16 md:h-16">  {/* ← A little larger */}
            <Image
              src="/logo.png"
              alt="Baskalyze"
              fill
              priority
              className="object-contain drop-shadow-sm"
            />
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          <Link href="/" className="text-foreground hover:text-primary transition font-medium">
            Home
          </Link>
          <Link href="/about" className="text-foreground hover:text-primary transition font-medium">
            About
          </Link>
          <Link href="/contact" className="text-foreground hover:text-primary transition font-medium">
            Contact
          </Link>
        </div>

        {/* Auth + Mobile Toggle */}
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground hidden lg:block">
                {user?.name}
              </span>
              <Link
                href="/dashboard" className="px-6 py-2.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-medium">
                Dashboard
              </Link>
            </div>
          ) : (
            <>
              <Link href="/auth/login" className="text-foreground hover:text-primary transition font-medium">
                Login
              </Link>
              <Link href="/auth/signup" className="px-6 py-2.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-medium">
                Sign Up
              </Link>
            </>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-card">
          <div className="px-6 py-5 space-y-4">
            <Link href="/" className="block text-foreground hover:text-primary font-medium">
              Home
            </Link>
            <Link href="/about" className="block text-foreground hover:text-primary font-medium">
              About
            </Link>
            <Link href="/contact" className="block text-foreground hover:text-primary font-medium">
              Contact
            </Link>
            {isAuthenticated && (
              <Link href="/dashboard" className="block text-primary font-medium">
                Dashboard
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}