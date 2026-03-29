'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function PrivacyPolicyPage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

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
              Privacy Policy
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 text-center max-w-4xl mx-auto leading-relaxed">
            At Lumiyaa, we take your privacy seriously. This policy explains how we collect, 
            use, and protect your personal information when you use our platform.
          </p>
        </div>
      </section>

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
                This Privacy Policy describes how Lumiyaa India Private Limited ("Lumiyaa," "we," "us," or "our") 
                collects, uses, and shares your personal information when you visit our website, use our mobile 
                application, or engage with our services. By using Lumiyaa, you agree to the collection and use 
                of information in accordance with this policy.
              </p>
            </div>

            {/* Quick Summary Card */}
            <div className="mt-8 p-6 bg-gradient-to-br from-amber-50 to-emerald-50 rounded-2xl border border-amber-100">
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <svg className="w-5 h-5 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                Privacy at a Glance
              </h3>
              <p className="text-gray-700 text-sm">
                We collect only the information necessary to provide our services. We never sell your personal data. 
                You have control over your information and can request access, correction, or deletion at any time.
              </p>
            </div>

            {/* Information We Collect */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </span>
                Information We Collect
              </h2>
              
              <div className="space-y-6">
                {/* Information You Provide */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Information You Provide to Us</h3>
                  <p className="text-gray-700 mb-3">
                    When you register, use our services, or contact us, you provide:
                  </p>
                  <ul className="grid md:grid-cols-2 gap-3">
                    {[
                      'Name and contact information',
                      'Email address and phone number',
                      'Physical address',
                      'Government-issued ID (for verification)',
                      'Bank account details',
                      'GST number (for companies)',
                      'FSSAI license (for companies)',
                      'Profile information and preferences'
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                        <svg className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Information Collected Automatically */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Information Collected Automatically</h3>
                  <p className="text-gray-700 mb-3">
                    When you use our platform, we automatically collect:
                  </p>
                  <ul className="grid md:grid-cols-2 gap-3">
                    {[
                      'Device information (IP address, browser type)',
                      'Usage data (pages visited, time spent)',
                      'Location data (with permission)',
                      'Transaction history',
                      'App interaction data',
                      'Cookies and similar technologies'
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                        <svg className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Information from Third Parties */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Information from Third Parties</h3>
                  <p className="text-gray-700 mb-3">
                    We may receive information about you from:
                  </p>
                  <ul className="grid md:grid-cols-2 gap-3">
                    {[
                      'Payment processors (for transaction verification)',
                      'Credit bureaus (for financial verification)',
                      'Government databases (for identity verification)',
                      'Business partners (with your consent)'
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                        <svg className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* How We Use Your Information */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </span>
                How We Use Your Information
              </h2>

              <div className="grid md:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Service Delivery',
                    desc: 'To provide, maintain, and improve our services',
                    icon: 'M13 10V3L4 14h7v7l9-11h-7z'
                  },
                  {
                    title: 'Transaction Processing',
                    desc: 'To facilitate milk sales, payments, and deliveries',
                    icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
                  },
                  {
                    title: 'Communication',
                    desc: 'To send updates, alerts, and respond to inquiries',
                    icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
                  },
                  {
                    title: 'Security & Fraud Prevention',
                    desc: 'To protect against unauthorized access and fraud',
                    icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'
                  },
                  {
                    title: 'Legal Compliance',
                    desc: 'To comply with applicable laws and regulations',
                    icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
                  },
                  {
                    title: 'Analytics & Improvement',
                    desc: 'To analyze usage and improve user experience',
                    icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
                  }
                ].map((item, index) => (
                  <div key={index} className="bg-gray-50 rounded-xl p-5 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sharing Your Information */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                </span>
                When We Share Your Information
              </h2>

              <div className="space-y-4">
                <p className="text-gray-700">
                  We may share your information in the following circumstances:
                </p>
                <div className="grid gap-3">
                  {[
                    'With transaction counterparties (farmers see company names, companies see farmer details for transactions)',
                    'With payment processors and financial institutions to process transactions',
                    'With service providers who assist in operating our platform (under strict confidentiality agreements)',
                    'With law enforcement or regulatory authorities when required by law',
                    'With your explicit consent for specific purposes'
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                      <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 text-sm font-bold">
                        {index + 1}
                      </span>
                      <span className="text-gray-700 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-600 mt-4 p-4 bg-amber-50 rounded-lg">
                  <span className="font-semibold">Important:</span> We never sell your personal information to third parties for marketing or advertising purposes.
                </p>
              </div>
            </div>

            {/* Data Security */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </span>
                Data Security
              </h2>

              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { title: 'Encryption', desc: '256-bit SSL encryption for all data in transit and at rest' },
                  { title: 'Access Control', desc: 'Strict role-based access controls and multi-factor authentication' },
                  { title: 'Regular Audits', desc: 'Quarterly security audits and penetration testing' },
                  { title: 'Data Backup', desc: 'Automated, encrypted backups to prevent data loss' },
                  { title: 'Employee Training', desc: 'Regular privacy and security training for all staff' },
                  { title: 'Incident Response', desc: '24/7 monitoring and rapid incident response team' }
                ].map((item, index) => (
                  <div key={index} className="bg-gray-50 rounded-xl p-4 text-center">
                    <div className="w-10 h-10 mx-auto mb-3 bg-purple-100 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-xs text-gray-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Your Privacy Rights */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </span>
                Your Privacy Rights
              </h2>

              <div className="space-y-4">
                <p className="text-gray-700">
                  Depending on your location, you may have the following rights:
                </p>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    'Right to access your personal data',
                    'Right to rectify inaccurate data',
                    'Right to erasure ("right to be forgotten")',
                    'Right to restrict processing',
                    'Right to data portability',
                    'Right to object to processing',
                    'Right to withdraw consent',
                    'Right to lodge a complaint'
                  ].map((right, index) => (
                    <div key={index} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                      <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm text-gray-700">{right}</span>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-600 mt-4 p-4 bg-amber-50 rounded-lg">
                  To exercise any of these rights, please contact us at{' '}
                  <a href="mailto:lumiyaaind@gmail.com" className="text-amber-600 font-semibold hover:underline">
                    lumiyaaind@gmail.com
                  </a>
                  . We will respond to your request within 30 days.
                </p>
              </div>
            </div>

            {/* Data Retention */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Retention</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, 
                unless a longer retention period is required or permitted by law.
              </p>
              <div className="bg-gray-50 rounded-xl p-4">
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="font-medium">• Account information:</span> Retained for as long as your account is active, plus 3 years after closure
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-medium">• Transaction records:</span> Retained for 8 years (as required by tax laws)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-medium">• Usage data:</span> Retained for 24 months for analytics purposes
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-medium">• Communications:</span> Retained for 3 years for customer service purposes
                  </li>
                </ul>
              </div>
            </div>

            {/* Children's Privacy */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Children's Privacy</h2>
              <p className="text-gray-700 leading-relaxed">
                Our services are not intended for individuals under the age of 18. We do not knowingly collect 
                personal information from minors. If you are a parent or guardian and believe your child has provided 
                us with personal information, please contact us immediately so we can take appropriate action.
              </p>
            </div>

            {/* International Data Transfers */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">International Data Transfers</h2>
              <p className="text-gray-700 leading-relaxed">
                Your information may be transferred to and processed in countries other than India where our service providers 
                operate. We ensure appropriate safeguards are in place to protect your data in accordance with this policy 
                and applicable data protection laws.
              </p>
            </div>

            {/* Changes to This Policy */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to This Privacy Policy</h2>
              <p className="text-gray-700 leading-relaxed">
                We may update this Privacy Policy from time to time to reflect changes in our practices, legal requirements, 
                or operational considerations. We will notify you of any material changes by posting the new policy on this 
                page and updating the "Last Updated" date. We encourage you to review this policy periodically.
              </p>
            </div>

            {/* Contact Information */}
            <div className="mt-12 p-6 bg-gradient-to-br from-amber-50 to-emerald-50 rounded-2xl">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Us</h3>
              <p className="text-gray-700 mb-4">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="space-y-3">
                <p className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:privacy@lumiyaa.com" className="hover:text-amber-600 transition-colors">
                    privacy@lumiyaa.com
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
                <p className="flex items-start gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>
                    Lumiyaa India Private Limited<br />
                    808B, DLF Prime Tower<br />
                    Pocket F, Okhla Phase I<br />
                    Okhla Industrial Estate<br />
                    New Delhi, Delhi 110020
                  </span>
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
              { href: '/cookies', label: 'Cookie Policy', icon: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7c0-2.21-3.582-4-8-4s-8 1.79-8 4z' },
              { href: '/data-use', label: 'Data Use', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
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