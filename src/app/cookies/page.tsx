'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function CookiesPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [accepted, setAccepted] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    // Check if user has already accepted cookies
    const cookieConsent = localStorage.getItem('cookieConsent')
    if (cookieConsent === 'accepted') {
      setAccepted(true)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted')
    setAccepted(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/30 via-white to-emerald-50/30">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 px-4">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>

        <div className={`relative max-w-7xl mx-auto transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="flex justify-center mb-8">
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 text-sm font-medium border border-emerald-200">
              <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></span>
              Your Privacy Matters
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-amber-600 via-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Cookie Policy
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 text-center max-w-4xl mx-auto leading-relaxed">
            Learn about how Lumiyaa uses cookies to enhance your browsing experience 
            and provide personalized services.
          </p>
        </div>
      </section>

      {/* Cookie Consent Banner (if not accepted) */}
      {!accepted && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl z-50">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">We Value Your Privacy</h3>
                  <p className="text-gray-600 text-sm max-w-3xl">
                    We use cookies to enhance your browsing experience, serve personalized content, 
                    and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.
                  </p>
                </div>
              </div>
              <div className="flex gap-3 flex-shrink-0">
                <button
                  onClick={handleAccept}
                  className="px-6 py-3 bg-gradient-to-r from-amber-500 to-emerald-500 text-white rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                >
                  Accept All
                </button>
                <Link
                  href="/privacy-policy"
                  className="px-6 py-3 bg-gray-100 text-gray-700 rounded-full font-semibold hover:bg-gray-200 transition-all duration-300"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
            
            {/* Last Updated */}
            <div className="mb-8 text-sm text-gray-500 border-b border-gray-200 pb-4">
              Last Updated: March 1, 2026
            </div>

            {/* Introduction */}
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed">
                This Cookie Policy explains how Lumiyaa India Private Limited ("Lumiyaa," "we," "us," or "our") 
                uses cookies and similar technologies to recognize you when you visit our website at{' '}
                <Link href="/" className="text-amber-600 hover:text-emerald-600 transition-colors">www.lumiyaa.com</Link>.
                It explains what these technologies are and why we use them, as well as your rights to control our use of them.
              </p>
            </div>

            {/* What are Cookies */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                What Are Cookies?
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Cookies are small text files that are placed on your computer or mobile device when you visit a website. 
                They are widely used to make websites work more efficiently and provide information to the website owners.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Cookies can be "persistent" or "session" cookies. Persistent cookies remain on your device when you go offline, 
                while session cookies are deleted as soon as you close your web browser.
              </p>
            </div>

            {/* Types of Cookies We Use */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </span>
                Types of Cookies We Use
              </h2>
              
              <div className="space-y-6">
                {/* Essential Cookies */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Essential Cookies</h3>
                  <p className="text-gray-700 mb-3">
                    These cookies are necessary for the website to function and cannot be switched off. They are usually 
                    set in response to actions made by you such as setting your privacy preferences, logging in, or filling in forms.
                  </p>
                  <div className="bg-white rounded-lg p-4 text-sm text-gray-600">
                    <span className="font-medium">Examples:</span> Session cookies, authentication cookies, security cookies
                  </div>
                </div>

                {/* Performance Cookies */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Performance Cookies</h3>
                  <p className="text-gray-700 mb-3">
                    These cookies allow us to count visits and traffic sources so we can measure and improve the performance 
                    of our site. They help us know which pages are the most and least popular.
                  </p>
                  <div className="bg-white rounded-lg p-4 text-sm text-gray-600">
                    <span className="font-medium">Examples:</span> Google Analytics, page load timing, bounce rates
                  </div>
                </div>

                {/* Functionality Cookies */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Functionality Cookies</h3>
                  <p className="text-gray-700 mb-3">
                    These cookies enable the website to provide enhanced functionality and personalization. They may be set 
                    by us or by third-party providers whose services we have added to our pages.
                  </p>
                  <div className="bg-white rounded-lg p-4 text-sm text-gray-600">
                    <span className="font-medium">Examples:</span> Language preferences, region selection, saved settings
                  </div>
                </div>

                {/* Targeting Cookies */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Targeting Cookies</h3>
                  <p className="text-gray-700 mb-3">
                    These cookies may be set through our site by our advertising partners. They may be used by those companies 
                    to build a profile of your interests and show you relevant adverts on other sites.
                  </p>
                  <div className="bg-white rounded-lg p-4 text-sm text-gray-600">
                    <span className="font-medium">Examples:</span> Facebook Pixel, Google Ads, LinkedIn Insights
                  </div>
                </div>
              </div>
            </div>

            {/* Third-Party Cookies */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                </span>
                Third-Party Cookies
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                In addition to our own cookies, we may also use various third-party cookies to report usage statistics 
                of the website, deliver advertisements, and so on. These cookies may be set by:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Google Analytics (for traffic analysis)</li>
                <li>Facebook (for social media integration)</li>
                <li>LinkedIn (for professional networking features)</li>
                <li>Payment processors (for transaction security)</li>
              </ul>
            </div>

            {/* How to Control Cookies */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </span>
                How to Control Cookies
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                You have the right to decide whether to accept or reject cookies. You can exercise your cookie preferences 
                by clicking the appropriate opt-out links provided in our cookie banner.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                You can also set or amend your web browser controls to accept or refuse cookies. The means by which you 
                can refuse cookies through your web browser controls vary from browser to browser. You can generally find 
                these settings in the "Options" or "Preferences" menu of your browser.
              </p>
              
              <div className="grid md:grid-cols-2 gap-4 mt-6">
                {[
                  { name: 'Chrome', link: 'https://support.google.com/chrome/answer/95647' },
                  { name: 'Firefox', link: 'https://support.mozilla.org/en-US/kb/enable-and-disable-cookies-website-preferences' },
                  { name: 'Safari', link: 'https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac' },
                  { name: 'Edge', link: 'https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09' }
                ].map((browser, index) => (
                  <a
                    key={index}
                    href={browser.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-amber-50 transition-colors"
                  >
                    <span className="font-medium text-gray-700">{browser.name}</span>
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Updates to This Policy */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </span>
                Updates to This Policy
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We may update this Cookie Policy from time to time to reflect changes in technology, regulation, 
                or our business practices. Any changes will become effective when we post the revised policy on this site. 
                We encourage you to periodically review this page for the latest information on our cookie practices.
              </p>
            </div>

            {/* Contact Information */}
            <div className="mt-12 p-6 bg-gradient-to-br from-amber-50 to-emerald-50 rounded-2xl">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Have Questions About Cookies?</h3>
              <p className="text-gray-700 mb-4">
                If you have any questions about our use of cookies or other technologies, please contact us:
              </p>
              <div className="space-y-2">
                <p className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:lumiyaaind@gmail.com" className="hover:text-amber-600 transition-colors">
                    lumiyaaind@gmail.com
                  </a>
                </p>
                <p className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+919625606305" className="hover:text-emerald-600 transition-colors">
                    +91-9625606305
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Policies */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Related Policies</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { href: '/privacy-policy', label: 'Privacy Policy', icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' },
              { href: '/data-use', label: 'Data Use', icon: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7c0-2.21-3.582-4-8-4s-8 1.79-8 4z' },
              { href: '/terms-and-conditions', label: 'Terms & Conditions', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' }
            ].map((policy, index) => (
              <Link
                key={index}
                href={policy.href}
                className="group p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className="w-12 h-12 mx-auto mb-4 bg-amber-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={policy.icon} />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-amber-600 transition-colors">
                  {policy.label}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}