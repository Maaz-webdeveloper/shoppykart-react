'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-gray-800 hover:text-gray-600 transition">
            Maazi
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-gray-900 font-medium transition">
              Home
            </Link>
            <Link href="/#men" className="text-gray-700 hover:text-gray-900 font-medium transition">
              Men
            </Link>
            <Link href="/#women" className="text-gray-700 hover:text-gray-900 font-medium transition">
              Women
            </Link>
            <Link href="/#all" className="text-gray-700 hover:text-gray-900 font-medium transition">
              All Products
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 space-y-4 pb-4">
            <Link 
              href="/" 
              className="block text-gray-700 hover:text-gray-900 font-medium transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/#men" 
              className="block text-gray-700 hover:text-gray-900 font-medium transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Men
            </Link>
            <Link 
              href="/#women" 
              className="block text-gray-700 hover:text-gray-900 font-medium transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Women
            </Link>
            <Link 
              href="/#all" 
              className="block text-gray-700 hover:text-gray-900 font-medium transition"
              onClick={() => setIsMenuOpen(false)}
            >
              All Products
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
