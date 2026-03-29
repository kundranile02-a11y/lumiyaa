'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function TermsAndConditionsPage() {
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
              Please Read Carefully
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-amber-600 via-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Terms and Conditions
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 text-center max-w-4xl mx-auto leading-relaxed">
            These terms govern your use of Lumiyaa's platform and services. By using our platform, 
            you agree to be bound by these terms and conditions.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
            
            {/* Last Updated */}
            <div className="mb-8 text-sm text-gray-500 border-b border-gray-200 pb-4">
              Last Updated: March 1, 2026 | Effective Date: March 1, 2026
            </div>

            {/* Introduction */}
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed">
                Welcome to Lumiyaa India Private Limited ("Lumiyaa," "we," "us," or "our"). These Terms and Conditions 
                ("Terms") govern your access to and use of our website, mobile applications, and services (collectively, 
                the "Platform"). By accessing or using our Platform, you agree to be bound by these Terms.
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                If you do not agree to these Terms, you may not access or use the Platform. These Terms apply to all 
                users, including farmers, companies, and visitors.
              </p>
            </div>

            {/* Quick Summary Card */}
            <div className="mt-8 p-6 bg-gradient-to-br from-amber-50 to-emerald-50 rounded-2xl border border-amber-100">
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <svg className="w-5 h-5 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                Quick Summary
              </h3>
              <p className="text-gray-700 text-sm">
                These terms create a legally binding agreement between you and Lumiyaa. Key points: you must be 18+ to use our services, 
                we facilitate milk transactions but don't guarantee outcomes, fees apply, and disputes are resolved through arbitration.
              </p>
            </div>

            {/* 1. Account Registration */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <span className="text-amber-600 font-bold text-lg">1</span>
                </span>
                Account Registration
              </h2>
              
              <div className="space-y-4 text-gray-700">
                <p>1.1. <span className="font-semibold">Eligibility:</span> You must be at least 18 years old to create an account and use our services. By creating an account, you represent and warrant that you are 18 years or older.</p>
                <p>1.2. <span className="font-semibold">Account Information:</span> You agree to provide accurate, current, and complete information during registration and to update such information to keep it accurate, current, and complete.</p>
                <p>1.3. <span className="font-semibold">Account Security:</span> You are responsible for safeguarding your password and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.</p>
                <p>1.4. <span className="font-semibold">Verification:</span> We may require additional verification documents (such as Aadhaar, PAN, GST, FSSAI license) depending on your user type. Failure to provide valid documents may result in account suspension.</p>
              </div>
            </div>

            {/* 2. Platform Services */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                  <span className="text-emerald-600 font-bold text-lg">2</span>
                </span>
                Platform Services
              </h2>
              
              <div className="space-y-4 text-gray-700">
                <p>2.1. <span className="font-semibold">Role of Lumiyaa:</span> Lumiyaa provides a technology platform that connects farmers and companies for milk transactions. We facilitate communication, bidding, quality testing, and payments but are not a party to the actual sale agreement between farmers and companies.</p>
                <p>2.2. <span className="font-semibold">Transaction Facilitation:</span> We enable farmers to list milk and companies to bid on it. The final transaction is between the farmer and the company. Lumiyaa is not responsible for the quality, quantity, or delivery of milk beyond what is stated in our quality assurance process.</p>
                <p>2.3. <span className="font-semibold">Quality Testing:</span> All milk undergoes testing at collection points using calibrated equipment. Test results are shared with both parties. If you dispute a test result, you may request a re-test at an accredited lab at your own expense.</p>
                <p>2.4. <span className="font-semibold">Payment Processing:</span> We facilitate payments between companies and farmers. Companies must maintain sufficient funds or credit to complete transactions. Payments are processed within 24 hours of successful delivery and verification.</p>
              </div>
            </div>

            {/* 3. User Obligations */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold text-lg">3</span>
                </span>
                User Obligations
              </h2>
              
              <div className="space-y-4 text-gray-700">
                <p>3.1. <span className="font-semibold">Farmers agree to:</span></p>
                <ul className="list-disc pl-10 space-y-2">
                  <li>Provide accurate information about their milk production capacity and quality</li>
                  <li>Make milk available for collection as scheduled</li>
                  <li>Allow quality testing at collection points</li>
                  <li>Not adulterate milk or misrepresent quality</li>
                  <li>Maintain hygiene standards as per FSSAI guidelines</li>
                </ul>
                
                <p className="mt-4">3.2. <span className="font-semibold">Companies agree to:</span></p>
                <ul className="list-disc pl-10 space-y-2">
                  <li>Provide accurate company information and valid licenses</li>
                  <li>Maintain sufficient funds for bid commitments</li>
                  <li>Accept delivery of milk as per agreed terms</li>
                  <li>Make timely payments as per transaction terms</li>
                  <li>Comply with all applicable food safety regulations</li>
                </ul>
                
                <p className="mt-4">3.3. <span className="font-semibold">Prohibited Activities:</span> You agree not to:</p>
                <ul className="list-disc pl-10 space-y-2">
                  <li>Use the Platform for any illegal purpose</li>
                  <li>Impersonate any person or entity</li>
                  <li>Manipulate bids or engage in collusive practices</li>
                  <li>Upload malicious code or interfere with Platform operation</li>
                  <li>Attempt to gain unauthorized access to other accounts</li>
                  <li>Use automated scripts or bots to interact with the Platform</li>
                </ul>
              </div>
            </div>

            {/* 4. Fees and Payments */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-600 font-bold text-lg">4</span>
                </span>
                Fees and Payments
              </h2>
              
              <div className="space-y-4 text-gray-700">
                <p>4.1. <span className="font-semibold">Service Fees:</span> Lumiyaa charges service fees for transactions facilitated through the Platform. Current fee structures are:</p>
                <ul className="list-disc pl-10 space-y-2">
                  <li><span className="font-semibold">Farmers:</span> No registration fee. Transaction fee of 2% of sale value (capped at ₹5 per liter)</li>
                  <li><span className="font-semibold">Companies:</span> Registration fee of ₹10,000 (one-time). Transaction fee of 3% of purchase value</li>
                </ul>
                <p>4.2. <span className="font-semibold">Fee Changes:</span> We may modify our fees upon 30 days' notice. Continued use of the Platform after fee changes constitutes acceptance of the new fees.</p>
                <p>4.3. <span className="font-semibold">Payment Terms:</span> Companies must pay for milk within 7 days of delivery. Late payments incur interest at 18% per annum. We may suspend accounts with overdue payments.</p>
                <p>4.4. <span className="font-semibold">Taxes:</span> You are responsible for all taxes applicable to your transactions. Lumiyaa may collect and remit taxes where required by law.</p>
              </div>
            </div>

            {/* 5. Intellectual Property */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
                  <span className="text-pink-600 font-bold text-lg">5</span>
                </span>
                Intellectual Property
              </h2>
              
              <div className="space-y-4 text-gray-700">
                <p>5.1. <span className="font-semibold">Ownership:</span> The Platform, including all content, features, and functionality, is owned by Lumiyaa and protected by Indian and international copyright, trademark, and other intellectual property laws.</p>
                <p>5.2. <span className="font-semibold">License:</span> We grant you a limited, non-exclusive, non-transferable license to access and use the Platform for its intended purpose.</p>
                <p>5.3. <span className="font-semibold">Restrictions:</span> You may not copy, modify, distribute, sell, or lease any part of the Platform without our written consent.</p>
                <p>5.4. <span className="font-semibold">User Content:</span> By posting content on the Platform, you grant us a worldwide, royalty-free license to use, reproduce, and display such content to provide our services.</p>
              </div>
            </div>

            {/* 6. Disclaimers and Limitation of Liability */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <span className="text-amber-600 font-bold text-lg">6</span>
                </span>
                Disclaimers and Limitation of Liability
              </h2>
              
              <div className="space-y-4 text-gray-700">
                <p>6.1. <span className="font-semibold">Platform Provided "As Is":</span> The Platform is provided on an "AS IS" and "AS AVAILABLE" basis. We make no warranties, express or implied, regarding the Platform's operation or the information, content, or materials included.</p>
                <p>6.2. <span className="font-semibold">No Guarantee of Transactions:</span> We do not guarantee that farmers will find buyers or that companies will find sellers. We are not responsible for the quality, safety, or legality of milk listed on the Platform.</p>
                <p>6.3. <span className="font-semibold">Limitation of Liability:</span> To the maximum extent permitted by law, Lumiyaa shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or relating to your use of the Platform.</p>
                <p>6.4. <span className="font-semibold">Cap on Liability:</span> Our total liability to you for any claim arising from these Terms shall not exceed the greater of ₹10,000 or the fees paid by you to us in the 12 months preceding the claim.</p>
              </div>
            </div>

            {/* 7. Indemnification */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Indemnification</h2>
              <p className="text-gray-700 leading-relaxed">
                You agree to indemnify, defend, and hold harmless Lumiyaa, its officers, directors, employees, and agents 
                from and against any claims, liabilities, damages, losses, and expenses arising out of or in any way 
                connected with your access to or use of the Platform, your violation of these Terms, or your violation 
                of any rights of another party.
              </p>
            </div>

            {/* 8. Termination */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Termination</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We may terminate or suspend your account and access to the Platform immediately, without prior notice or liability, 
                for any reason, including without limitation if you breach these Terms.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Upon termination, your right to use the Platform will immediately cease. All provisions of these Terms which 
                by their nature should survive termination shall survive, including ownership provisions, warranty disclaimers, 
                indemnity, and limitations of liability.
              </p>
            </div>

            {/* 9. Dispute Resolution */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                  <span className="text-emerald-600 font-bold text-lg">9</span>
                </span>
                Dispute Resolution
              </h2>
              
              <div className="space-y-4 text-gray-700">
                <p>9.1. <span className="font-semibold">Informal Resolution:</span> Before initiating any formal dispute, you agree to contact us at disputes@lumiyaa.com to attempt to resolve the matter informally.</p>
                <p>9.2. <span className="font-semibold">Arbitration:</span> Any dispute arising out of or relating to these Terms shall be resolved by binding arbitration in accordance with the Arbitration and Conciliation Act, 1996. The arbitration shall be conducted in New Delhi by a sole arbitrator appointed by mutual agreement.</p>
                <p>9.3. <span className="font-semibold">Class Action Waiver:</span> You agree to resolve disputes with us on an individual basis and not as a class, consolidated, or representative action.</p>
                <p>9.4. <span className="font-semibold">Governing Law:</span> These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions.</p>
                <p>9.5. <span className="font-semibold">Jurisdiction:</span> Subject to the arbitration provisions, the courts in New Delhi shall have exclusive jurisdiction over any disputes.</p>
              </div>
            </div>

            {/* 10. Modifications to Terms */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Modifications to Terms</h2>
              <p className="text-gray-700 leading-relaxed">
                We reserve the right to modify or replace these Terms at any time. If a revision is material, we will try 
                to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change 
                will be determined at our sole discretion. By continuing to access or use our Platform after revisions become 
                effective, you agree to be bound by the revised terms.
              </p>
            </div>

            {/* 11. Miscellaneous */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Miscellaneous</h2>
              <div className="space-y-3 text-gray-700">
                <p><span className="font-semibold">11.1. Entire Agreement:</span> These Terms constitute the entire agreement between you and Lumiyaa regarding your use of the Platform.</p>
                <p><span className="font-semibold">11.2. Waiver:</span> Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.</p>
                <p><span className="font-semibold">11.3. Severability:</span> If any provision of these Terms is held to be invalid or unenforceable, the remaining provisions will remain in full force and effect.</p>
                <p><span className="font-semibold">11.4. Assignment:</span> You may not assign or transfer these Terms without our prior written consent. We may assign these Terms without restriction.</p>
                <p><span className="font-semibold">11.5. Notices:</span> We may provide notices to you via email or through the Platform. You agree to receive notices electronically.</p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="mt-12 p-6 bg-gradient-to-br from-amber-50 to-emerald-50 rounded-2xl">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Questions About These Terms?</h3>
              <p className="text-gray-700 mb-4">
                If you have any questions about these Terms and Conditions, please contact us:
              </p>
              <div className="space-y-3">
                <p className="flex items-center gap-3 text-gray-700">
                  <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:legal@lumiyaa.com" className="hover:text-amber-600 transition-colors">
                    legal@lumiyaa.com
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

            {/* Acknowledgement */}
            <div className="mt-8 text-center text-sm text-gray-500">
              <p>By using Lumiyaa's Platform, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.</p>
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
              { href: '/cookies', label: 'Cookie Policy', icon: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7c0-2.21-3.582-4-8-4s-8 1.79-8 4z' },
              { href: '/data-use', label: 'Data Use', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' }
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