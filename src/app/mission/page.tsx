'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function MissionPage() {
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

        <div className={`relative max-w-7xl mx-auto transition-all duration-1000 transform \${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="flex justify-center mb-8">
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 text-sm font-medium border border-emerald-200">
              <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></span>
              Our Purpose & Direction
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-amber-600 via-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Our Mission
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 text-center max-w-4xl mx-auto leading-relaxed">
            To empower every Indian dairy farmer with technology, fair prices, and direct market access, 
            while creating a sustainable and transparent dairy ecosystem that benefits all.
          </p>
        </div>
      </section>

      {/* Core Mission Statement */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="p-12 bg-gradient-to-br from-amber-500 to-emerald-600 text-white">
                <h2 className="text-3xl font-bold mb-6">Our Promise</h2>
                <p className="text-lg leading-relaxed mb-8 text-white/90">
                  "To bridge the gap between India's hardworking farmers and the dairy industry through 
                  technology, transparency, and trust, ensuring fair value for every drop of milk."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold">Dr. Rajesh Patel</p>
                    <p className="text-sm text-white/80">Founder, Lumiyaa</p>
                  </div>
                </div>
              </div>
              <div className="p-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">What This Means</h3>
                <div className="space-y-4">
                  {[
                    'Fair price discovery through transparent bidding',
                    'Direct market access eliminating middlemen',
                    'Quality assurance with blockchain traceability',
                    'Financial inclusion for rural farming communities',
                    'Sustainable farming practices and training',
                    'Technology empowerment at the grassroots'
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Pillars */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Mission Pillars</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full mx-auto"></div>
            <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto">
              Four foundational pillars that guide everything we do at Lumiyaa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Farmer First',
                desc: 'Every decision prioritizes the welfare and prosperity of our farming community.',
                icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
                color: 'amber'
              },
              {
                title: 'Tech Innovation',
                desc: 'Leveraging cutting-edge technology to solve age-old dairy industry challenges.',
                icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
                color: 'blue'
              },
              {
                title: 'Quality Excellence',
                desc: 'Maintaining the highest standards of milk quality through rigorous testing.',
                icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
                color: 'emerald'
              },
              {
                title: 'Sustainable Growth',
                desc: 'Building a self-sustaining ecosystem that benefits farmers, companies, and the planet.',
                icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
                color: 'green'
              }
            ].map((pillar, index) => (
              <div key={index} className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
                <div className={`absolute inset-0 bg-gradient-to-br from-\${pillar.color}-400 to-\${pillar.color}-600 rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                <div className="relative">
                  <div className={`w-16 h-16 bg-\${pillar.color}-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-\${pillar.color}-200 transition-all duration-300`}>
                    <svg className={`w-8 h-8 text-\${pillar.color}-600`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={pillar.icon} />
                    </svg>
                  </div>
                  <h3 className={`text-xl font-bold text-gray-900 mb-3 group-hover:text-\${pillar.color}-600 transition-colors`}>
                    {pillar.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Goals & Objectives */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">2026 Goals</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full mb-8"></div>
              
              <div className="space-y-6">
                {[
                  { label: 'Farmer Network', value: 75, current: 5000, target: 100000, color: 'amber' },
                  { label: 'Company Partners', value: 60, current: 50, target: 500, color: 'emerald' },
                  { label: 'Daily Milk Volume (L)', value: 40, current: 1000000, target: 5000000, color: 'blue' },
                  { label: 'Geographic Coverage', value: 25, current: 5, target: 20, color: 'purple' }
                ].map((goal, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-gray-700">{goal.label}</span>
                      <span className="text-gray-600">{goal.current.toLocaleString()} / {goal.target.toLocaleString()}</span>
                    </div>
                    <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r from-\${goal.color}-500 to-\${goal.color}-600 rounded-full transition-all duration-1000`}
                        style={{ width: `${goal.value}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-emerald-50 rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Strategic Objectives</h3>
              <div className="space-y-4">
                {[
                  'Expand to 20 states by 2026',
                  'Achieve 100% traceable milk supply chain',
                  'Empower 100,000+ farmers with fair prices',
                  'Reduce post-harvest losses by 40%',
                  'Implement AI-based quality prediction',
                  'Launch farmer training programs in 50 districts'
                ].map((objective, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-white rounded-xl shadow-sm">
                    <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0 font-bold text-sm">
                      {index + 1}
                    </span>
                    <span className="text-gray-700">{objective}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Impact So Far</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full mx-auto"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { number: '5,000+', label: 'Farmers Empowered', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
              { number: '₹50Cr+', label: 'Farmer Payments', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
              { number: '50+', label: 'Partner Companies', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
              { number: '10M L', label: 'Daily Capacity', icon: 'M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3' }
            ].map((metric, index) => (
              <div key={index} className="group relative bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-emerald-600 rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity"></div>
                <div className="relative">
                  <div className="w-16 h-16 mx-auto mb-4 bg-amber-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={metric.icon} />
                    </svg>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{metric.number}</div>
                  <div className="text-sm text-gray-600">{metric.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="relative bg-gradient-to-br from-amber-500 via-emerald-500 to-blue-500 rounded-3xl p-12 text-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1500"></div>
            
            <h2 className="relative text-3xl md:text-4xl font-bold text-white mb-6">
              Join Our Mission
            </h2>
            <p className="relative text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Whether you're a farmer ready for fair prices or a company seeking quality milk, 
              let's work together to transform India's dairy industry.
            </p>
            <div className="relative flex flex-wrap gap-4 justify-center">
              <Link 
                href="/contact" 
                className="px-8 py-4 bg-white text-gray-900 rounded-full font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                Become a Partner
              </Link>
              <Link 
                href="/about" 
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-gray-900 transform hover:scale-105 transition-all duration-300"
              >
                Learn More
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