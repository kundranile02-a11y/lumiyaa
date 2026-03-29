'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function ServicesPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeTab, setActiveTab] = useState('farmers')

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

        <div className={`relative max-w-7xl mx-auto transition-all duration-1000 transform \${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="flex justify-center mb-8">
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 text-sm font-medium border border-emerald-200">
              <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></span>
              Complete Dairy Ecosystem
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-amber-600 via-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Our Services
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 text-center max-w-4xl mx-auto leading-relaxed">
            From farm to factory, we provide end-to-end solutions that empower farmers, 
            satisfy companies, and build a transparent dairy ecosystem for India.
          </p>
        </div>
      </section>

      {/* Service Tabs */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center mb-12">
            <div className="inline-flex p-1 bg-gray-100 rounded-2xl">
              <button
                onClick={() => setActiveTab('farmers')}
                className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 \${
                  activeTab === 'farmers'
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-amber-600'
                }`}
              >
                For Farmers
              </button>
              <button
                onClick={() => setActiveTab('companies')}
                className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 \${
                  activeTab === 'companies'
                    ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-emerald-600'
                }`}
              >
                For Companies
              </button>
            </div>
          </div>

          {/* Farmers Services */}
          {activeTab === 'farmers' && (
            <div className="space-y-16">
              {/* Hero Card for Farmers */}
              <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-3xl p-8 text-white shadow-2xl">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h2 className="text-3xl font-bold mb-4">Empowering India's Dairy Farmers</h2>
                    <p className="text-amber-100 text-lg mb-6">
                      We put farmers first. Our services are designed to maximize your income, 
                      minimize your worries, and give you the respect you deserve.
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="flex -space-x-2">
                        {[1,2,3,4].map((i) => (
                          <div key={i} className="w-10 h-10 rounded-full bg-white/20 border-2 border-white flex items-center justify-center text-white font-bold">
                            {i}
                          </div>
                        ))}
                      </div>
                      <span className="text-amber-100">5,000+ farmers trust us</span>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 bg-white/20 rounded-full blur-3xl"></div>
                    <img 
                      src="https://images.unsplash.com/photo-1500595046743-fd4d19457e4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      alt="Happy Indian farmer"
                      className="relative rounded-2xl shadow-2xl"
                    />
                  </div>
                </div>
              </div>

              {/* Farmers Services Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: 'Fair Price Discovery',
                    desc: 'Get the best market price through transparent bidding. No middlemen, no exploitation.',
                    icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
                    color: 'amber',
                    features: ['Real-time market rates', 'Multiple buyer bidding', 'Instant payment settlement']
                  },
                  {
                    title: 'Quality Testing Labs',
                    desc: 'Advanced milk testing at your village. Know your milk quality instantly.',
                    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
                    color: 'blue',
                    features: ['Fat & SNF testing', 'Adulteration checks', 'Digital certificates']
                  },
                  {
                    title: ' doorstep Collection',
                    desc: 'We collect milk from your doorstep. No more traveling long distances.',
                    icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
                    color: 'emerald',
                    features: ['Scheduled pickups', 'Morning & evening slots', 'Real-time tracking']
                  },
                  {
                    title: 'Training & Support',
                    desc: 'Learn modern farming techniques to increase yield and improve quality.',
                    icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
                    color: 'purple',
                    features: ['Expert workshops', 'Veterinary support', 'Best practices guides']
                  },
                  {
                    title: 'Financial Services',
                    desc: 'Access to loans, insurance, and savings products designed for farmers.',
                    icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
                    color: 'pink',
                    features: ['Low-interest loans', 'Cattle insurance', 'Daily savings']
                  },
                  {
                    title: 'Mobile App',
                    desc: 'Track your earnings, collection history, and market prices on your phone.',
                    icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
                    color: 'indigo',
                    features: ['Hindi & regional languages', 'Voice-enabled', 'Offline mode']
                  }
                ].map((service, index) => (
                  <div key={index} className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
                    <div className={`absolute inset-0 bg-gradient-to-br from-\${service.color}-400 to-\${service.color}-600 rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                    <div className="relative">
                      <div className={`w-16 h-16 bg-\${service.color}-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-\${service.color}-200 transition-all duration-300`}>
                        <svg className={`w-8 h-8 text-\${service.color}-600`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={service.icon} />
                        </svg>
                      </div>
                      <h3 className={`text-xl font-bold text-gray-900 mb-3 group-hover:text-\${service.color}-600 transition-colors`}>
                        {service.title}
                      </h3>
                      <p className="text-gray-600 mb-4">{service.desc}</p>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-sm text-gray-500">
                            <svg className={`w-4 h-4 mr-2 text-\${service.color}-500`} fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Companies Services */}
          {activeTab === 'companies' && (
            <div className="space-y-16">
              {/* Hero Card for Companies */}
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl p-8 text-white shadow-2xl">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h2 className="text-3xl font-bold mb-4">Quality Milk, Direct from Source</h2>
                    <p className="text-emerald-100 text-lg mb-6">
                      Source high-quality milk directly from verified farmers. Complete traceability, 
                      consistent quality, and competitive prices.
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="flex -space-x-2">
                        {[1,2,3,4].map((i) => (
                          <div key={i} className="w-10 h-10 rounded-full bg-white/20 border-2 border-white flex items-center justify-center text-white font-bold">
                            {String.fromCharCode(64 + i)}
                          </div>
                        ))}
                      </div>
                      <span className="text-emerald-100">50+ companies trust us</span>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 bg-white/20 rounded-full blur-3xl"></div>
                    <img 
                      src="https://images.unsplash.com/photo-1567345294290-4c2b6b4c6b6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      alt="Dairy processing plant"
                      className="relative rounded-2xl shadow-2xl"
                    />
                  </div>
                </div>
              </div>

              {/* Companies Services Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: 'Bulk Milk Procurement',
                    desc: 'Source large quantities of quality milk directly from farmer clusters.',
                    icon: 'M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3',
                    color: 'emerald',
                    features: ['Flexible volumes', 'Consistent supply', 'Competitive pricing']
                  },
                  {
                    title: 'Blockchain Traceability',
                    desc: 'Track every drop from farm to factory with complete transparency.',
                    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
                    color: 'blue',
                    features: ['Farm to factory tracking', 'Quality certificates', 'Real-time data']
                  },
                  {
                    title: 'Quality Assurance',
                    desc: 'Guaranteed quality with multi-layer testing and certification.',
                    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
                    color: 'amber',
                    features: ['FSSAI certified', 'Third-party audits', 'Lab reports']
                  },
                  {
                    title: 'Logistics Support',
                    desc: 'Temperature-controlled transportation from collection to processing.',
                    icon: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4',
                    color: 'purple',
                    features: ['Cold chain', 'Route optimization', 'Real-time tracking']
                  },
                  {
                    title: 'Market Intelligence',
                    desc: 'Data-driven insights on pricing, demand, and supply trends.',
                    icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
                    color: 'pink',
                    features: ['Price forecasts', 'Demand predictions', 'Market reports']
                  },
                  {
                    title: 'Farmer Connect',
                    desc: 'Build relationships with farmer communities for long-term partnerships.',
                    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
                    color: 'indigo',
                    features: ['Farmer meetups', 'Co-op partnerships', 'Community programs']
                  }
                ].map((service, index) => (
                  <div key={index} className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
                    <div className={`absolute inset-0 bg-gradient-to-br from-\${service.color}-400 to-\${service.color}-600 rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                    <div className="relative">
                      <div className={`w-16 h-16 bg-\${service.color}-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-\${service.color}-200 transition-all duration-300`}>
                        <svg className={`w-8 h-8 text-\${service.color}-600`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={service.icon} />
                        </svg>
                      </div>
                      <h3 className={`text-xl font-bold text-gray-900 mb-3 group-hover:text-\${service.color}-600 transition-colors`}>
                        {service.title}
                      </h3>
                      <p className="text-gray-600 mb-4">{service.desc}</p>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-sm text-gray-500">
                            <svg className={`w-4 h-4 mr-2 text-\${service.color}-500`} fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full mx-auto"></div>
            <p className="text-lg text-gray-600 mt-6">Simple, transparent process from farm to company</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Collection', desc: 'Milk collected from farmers with quality testing', color: 'amber' },
              { step: '2', title: 'Aggregation', desc: 'Chilled and stored at collection centers', color: 'emerald' },
              { step: '3', title: 'Quality Check', desc: 'Multi-layer lab testing and certification', color: 'blue' },
              { step: '4', title: 'Delivery', desc: 'Temperature-controlled transport to companies', color: 'purple' }
            ].map((step, index) => (
              <div key={index} className="relative">
                {index < 3 && (
                  <div className="hidden md:block absolute top-16 left-1/2 w-full h-0.5 bg-gradient-to-r from-amber-200 to-emerald-200"></div>
                )}
                <div className="relative text-center">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-\${step.color}-100 flex items-center justify-center text-2xl font-bold text-\${step.color}-600 shadow-lg`}>
                    {step.step}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Calculator Preview */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-amber-500 to-emerald-600 rounded-3xl p-12 text-white shadow-2xl">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">Calculate Your Earnings</h2>
                <p className="text-white/90 text-lg mb-6">
                  See how much more you could earn with Lumiyaa's fair pricing model.
                </p>
                <Link 
                  href="/contact" 
                  className="inline-block px-8 py-4 bg-white text-emerald-600 rounded-full font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  Try Calculator
                </Link>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span>Average market price</span>
                    <span className="font-bold">₹30/L</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Lumiyaa price</span>
                    <span className="font-bold text-amber-300">₹38/L</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <div className="w-3/4 h-full bg-amber-300 rounded-full"></div>
                  </div>
                  <p className="text-xs text-white/80">Farmers earn 25% more with Lumiyaa</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="relative bg-gradient-to-br from-amber-500 via-emerald-500 to-blue-500 rounded-3xl p-12 text-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1500"></div>
            
            <h2 className="relative text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="relative text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Whether you're a farmer looking for better prices or a company seeking quality milk, 
              Lumiyaa is here to help.
            </p>
            <div className="relative flex flex-wrap gap-4 justify-center">
              <Link 
                href="/contact" 
                className="px-8 py-4 bg-white text-gray-900 rounded-full font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                Join as Farmer
              </Link>
              <Link 
                href="/contact" 
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-gray-900 transform hover:scale-105 transition-all duration-300"
              >
                Partner with Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style jsx global>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .duration-1500 {
          transition-duration: 1500ms;
        }
      `}</style>
    </div>
  )
}
