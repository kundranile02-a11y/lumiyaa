'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '/', label: 'Home' },
    { 
      label: 'Company', 
      dropdown: [
        { href: '/about', label: 'About Us' },
        { href: '/vision', label: 'Our Vision' },
        { href: '/mission', label: 'Our Mission' },
        { href: '/careers', label: 'Careers' },
      ]
    },
    { href: '/services', label: 'Services' },
    { 
      label: 'Resources', 
      dropdown: [
        { href: '/faq', label: 'FAQ' },
        { href: '/privacy-policy', label: 'Privacy Policy' },
        { href: '/terms-and-conditions', label: 'Terms & Conditions' },
        { href: '/cookies', label: 'Cookie Policy' },
        { href: '/data-use', label: 'Data Use' },
      ]
    },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className={`w-10 h-10 bg-gradient-to-r from-amber-500 to-emerald-500 rounded-xl flex items-center justify-center transform group-hover:rotate-6 transition-all duration-300 ${
              isScrolled ? 'shadow-lg' : ''
            }`}>
              <span className="text-2xl font-bold text-white">L</span>
            </div>
            <div className="flex flex-col">
              <span className={`text-xl font-bold transition-colors duration-300 ${
                isScrolled ? 'text-gray-900' : 'text-white'
              }`}>
                Lumiyaa
              </span>
              <span className={`text-[10px] tracking-wider transition-colors duration-300 ${
                isScrolled ? 'text-gray-500' : 'text-white/80'
              }`}>
                INDIA PVT LTD
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link, index) => (
              <div
                key={index}
                className="relative group"
                onMouseEnter={() => setActiveDropdown(index)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {link.dropdown ? (
                  <>
                    <button
                      className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-1 ${
                        isScrolled 
                          ? 'text-gray-700 hover:text-amber-600 hover:bg-amber-50' 
                          : 'text-white/90 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <span>{link.label}</span>
                      <svg 
                        className={`w-4 h-4 transition-transform duration-300 ${
                          activeDropdown === index ? 'rotate-180' : ''
                        }`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {/* Dropdown Menu */}
                    <div className={`absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-2xl py-2 transform transition-all duration-300 ${
                      activeDropdown === index 
                        ? 'opacity-100 translate-y-0 visible' 
                        : 'opacity-0 -translate-y-2 invisible'
                    }`}>
                      {link.dropdown.map((item, idx) => (
                        <Link
                          key={idx}
                          href={item.href}
                          className="block px-4 py-2 text-gray-700 hover:bg-gradient-to-r hover:from-amber-50 hover:to-emerald-50 hover:text-amber-600 transition-all duration-300"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link
                    href={link.href}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 inline-block ${
                      isScrolled 
                        ? 'text-gray-700 hover:text-amber-600 hover:bg-amber-50' 
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}

            {/* Action Buttons */}
            <div className="flex items-center space-x-3 ml-4 pl-4 border-l-2 border-amber-200">
              <Link
                href="/contact?type=farmer"
                className={`px-5 py-2 rounded-lg font-semibold text-sm transition-all duration-300 transform hover:scale-105 ${
                  isScrolled
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md hover:shadow-lg'
                    : 'bg-white/20 backdrop-blur-sm text-white border border-white/30 hover:bg-white/30'
                }`}
              >
                Join as Farmer
              </Link>
              <Link
                href="/contact?type=company"
                className={`px-5 py-2 rounded-lg font-semibold text-sm transition-all duration-300 transform hover:scale-105 ${
                  isScrolled
                    ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-md hover:shadow-lg'
                    : 'bg-gradient-to-r from-amber-500 to-emerald-500 text-white shadow-lg hover:shadow-xl'
                }`}
              >
                Partner with Us
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-all duration-300 ${
              isScrolled 
                ? 'text-gray-700 hover:bg-gray-100' 
                : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ${
            isOpen ? 'max-h-[600px] opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className={`rounded-2xl p-4 space-y-2 ${
            isScrolled ? 'bg-white shadow-xl' : 'bg-white/10 backdrop-blur-md'
          }`}>
            {navLinks.map((link, index) => (
              <div key={index}>
                {link.dropdown ? (
                  <div className="space-y-2">
                    <div className={`px-4 py-2 font-medium ${
                      isScrolled ? 'text-gray-900' : 'text-white'
                    }`}>
                      {link.label}
                    </div>
                    <div className="pl-4 space-y-1 border-l-2 border-amber-200">
                      {link.dropdown.map((item, idx) => (
                        <Link
                          key={idx}
                          href={item.href}
                          className={`block px-4 py-2 rounded-lg transition-all duration-300 ${
                            isScrolled 
                              ? 'text-gray-600 hover:bg-amber-50 hover:text-amber-600' 
                              : 'text-white/80 hover:bg-white/20 hover:text-white'
                          }`}
                          onClick={() => setIsOpen(false)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    href={link.href}
                    className={`block px-4 py-2 rounded-lg transition-all duration-300 ${
                      isScrolled 
                        ? 'text-gray-700 hover:bg-amber-50 hover:text-amber-600' 
                        : 'text-white hover:bg-white/20'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}

            {/* Mobile Action Buttons */}
            <div className="pt-4 mt-4 border-t border-gray-200 space-y-2">
              <Link
                href="/contact?type=farmer"
                className="block w-full px-4 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-semibold text-center hover:shadow-lg transition-all duration-300"
                onClick={() => setIsOpen(false)}
              >
                Join as Farmer
              </Link>
              <Link
                href="/contact?type=company"
                className="block w-full px-4 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl font-semibold text-center hover:shadow-lg transition-all duration-300"
                onClick={() => setIsOpen(false)}
              >
                Partner with Us
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Progress bar (optional) */}
      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gray-200/20">
        <div className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-300" style={{ width: '0%' }}></div>
      </div>
    </nav>
  )
}