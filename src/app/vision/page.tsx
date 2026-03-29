'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function VisionPage() {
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
              Looking Ahead
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-amber-600 via-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Our Vision
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 text-center max-w-4xl mx-auto leading-relaxed">
            To create India's most trusted and transparent dairy ecosystem where every farmer prospers, 
            every company thrives, and every glass of milk tells a story of quality and care.
          </p>
        </div>
      </section>

      {/* Vision Statement */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-32 h-32 bg-amber-200 rounded-full -translate-x-16 -translate-y-16 opacity-20"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-emerald-200 rounded-full translate-x-16 translate-y-16 opacity-20"></div>
            
            <div className="relative">
              <svg className="w-16 h-16 mx-auto mb-6 text-amber-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M4.5 4.5a3 3 0 00-3 3v9a3 3 0 003 3h8.25a3 3 0 003-3v-9a3 3 0 00-3-3H4.5zM19.94 18.75l-2.69-2.69V7.94l2.69-2.69c.944-.945 2.56-.276 2.56 1.06v11.38c0 1.336-1.616 2.005-2.56 1.06z" />
              </svg>
              
              <p className="text-2xl md:text-3xl text-gray-800 italic leading-relaxed">
                "A India where dairy farmers are empowered entrepreneurs, not just suppliers. 
                Where technology bridges the gap between rural prosperity and urban demand. 
                Where every drop of milk is traceable, quality is guaranteed, and value is shared fairly."
              </p>
              
              <div className="mt-8 flex justify-center">
                <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Future Goals */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Vision for 2030</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full mx-auto"></div>
            <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto">
              The future we're building, one milestone at a time
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                number: '1M+',
                label: 'Farmers Empowered',
                desc: 'Supporting over a million farming families across India',
                icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
                color: 'amber'
              },
              {
                number: '100%',
                label: 'Traceable Milk',
                desc: 'Every drop of milk traceable from farm to consumer',
                icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
                color: 'emerald'
              },
              {
                number: '₹10,000Cr',
                label: 'Farmer Payments',
                desc: 'Facilitating fair value payments to farming communities',
                icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
                color: 'blue'
              },
              {
                number: '50K Cr',
                label: 'Milk Volume',
                desc: 'Processing millions of liters of quality milk daily',
                icon: 'M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3',
                color: 'purple'
              }
            ].map((goal, index) => (
              <div key={index} className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
                <div className={`absolute inset-0 bg-gradient-to-br from-${goal.color}-400 to-${goal.color}-600 rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                <div className="relative">
                  <div className={`w-16 h-16 bg-${goal.color}-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-${goal.color}-200 transition-all duration-300`}>
                    <svg className={`w-8 h-8 text-${goal.color}-600`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={goal.icon} />
                    </svg>
                  </div>
                  <div className={`text-3xl font-bold text-${goal.color}-600 mb-2`}>{goal.number}</div>
                  <h3 className={`text-lg font-bold text-gray-900 mb-2 group-hover:text-${goal.color}-600 transition-colors`}>
                    {goal.label}
                  </h3>
                  <p className="text-gray-600 text-sm">{goal.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars of Vision */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Pillars of Our Vision</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Technological Leadership',
                desc: 'Leveraging AI, IoT, and blockchain to create the most advanced dairy platform in India.',
                icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
                color: 'blue'
              },
              {
                title: 'Farmer Prosperity',
                desc: 'Ensuring every partner farmer earns a sustainable income with fair prices and financial inclusion.',
                icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
                color: 'amber'
              },
              {
                title: 'National Reach',
                desc: 'Building a pan-India network connecting farmers from every dairy-producing region.',
                icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
                color: 'emerald'
              }
            ].map((pillar, index) => (
              <div key={index} className="group relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className={`w-14 h-14 bg-${pillar.color}-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-${pillar.color}-200 transition-all duration-300`}>
                  <svg className={`w-7 h-7 text-${pillar.color}-600`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={pillar.icon} />
                  </svg>
                </div>
                <h3 className={`text-xl font-bold text-gray-900 mb-3 group-hover:text-${pillar.color}-600 transition-colors`}>
                  {pillar.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Roadmap</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full mx-auto"></div>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-amber-200 via-emerald-200 to-blue-200 hidden md:block"></div>
            
            <div className="space-y-12">
              {[
                {
                  year: '2024',
                  title: 'Foundation',
                  desc: 'Establish presence in 5 states with 5,000+ farmers',
                  align: 'left',
                  color: 'amber'
                },
                {
                  year: '2026',
                  title: 'Expansion',
                  desc: 'Scale to 20 states, onboard 50,000+ farmers',
                  align: 'right',
                  color: 'emerald'
                },
                {
                  year: '2028',
                  title: 'Technology Integration',
                  desc: 'Full blockchain traceability, AI-based quality prediction',
                  align: 'left',
                  color: 'blue'
                },
                {
                  year: '2030',
                  title: 'Market Leadership',
                  desc: "Become India's most trusted dairy platform with 1M+ farmers",
                  align: 'right',
                  color: 'purple'
                }
              ].map((milestone, index) => (
                <div key={index} className={`relative flex flex-col md:flex-row ${milestone.align === 'right' ? 'md:justify-end' : ''}`}>
                  <div className={`md:w-1/2 ${milestone.align === 'right' ? 'md:pl-12' : 'md:pr-12'}`}>
                    <div className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border-l-4 border-${milestone.color}-500`}>
                      <div className={`inline-block px-4 py-2 bg-${milestone.color}-100 text-${milestone.color}-800 rounded-full text-sm font-semibold mb-4`}>
                        {milestone.year}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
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
              Be Part of Our Vision
            </h2>
            <p className="relative text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Join us in building the future of India's dairy industry. Whether you're a farmer, 
              a company, or an investor, there's a place for you in our vision.
            </p>
            <div className="relative flex flex-wrap gap-4 justify-center">
              <Link 
                href="/contact" 
                className="px-8 py-4 bg-white text-gray-900 rounded-full font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                Join the Movement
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
    </div>
  )
}