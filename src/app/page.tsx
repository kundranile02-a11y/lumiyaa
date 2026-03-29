'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Home() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeTab, setActiveTab] = useState('products')

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const dairyProducts = [
    { name: 'Fresh Milk', category: 'Liquid Dairy', variants: ['Cow Milk', 'Buffalo Milk', 'Organic Milk', 'A2 Milk'], description: 'Farm-fresh milk collected twice daily, tested for quality and purity.' },
    { name: 'Curd & Yogurt', category: 'Fermented', variants: ['Plain Curd', 'Greek Yogurt', 'Flavored Yogurt', 'Probiotic Curd'], description: 'Cultured dairy products made with traditional methods.' },
    { name: 'Paneer', category: 'Fresh Cheese', variants: ['Soft Paneer', 'Firm Paneer', 'Organic Paneer', 'Low-Fat Paneer'], description: 'High-protein fresh cheese, perfect for cooking.' },
    { name: 'Ghee', category: 'Clarified Butter', variants: ['Cow Ghee', 'Buffalo Ghee', 'A2 Ghee', 'Organic Ghee'], description: 'Pure clarified butter made using traditional methods.' },
    { name: 'Butter', category: 'Dairy Fat', variants: ['Salted Butter', 'Unsalted Butter', 'White Butter', 'Cultured Butter'], description: 'Creamy butter churned from fresh cream.' },
    { name: 'Cheese', category: 'Aged Products', variants: ['Processed Cheese', 'Mozzarella', 'Cheddar', 'Cream Cheese'], description: 'Wide range of cheeses for various applications.' },
    { name: 'Milk Powder', category: 'Powdered Dairy', variants: ['Skimmed Milk Powder', 'Whole Milk Powder', 'Infant Formula Grade'], description: 'High-quality milk powder for industrial use.' },
    { name: 'Ice Cream Mix', category: 'Frozen Desserts', variants: ['Vanilla Base', 'Chocolate Base', 'Premium Mix'], description: 'Ready-to-use ice cream mixes for manufacturers.' },
    { name: 'Khoya', category: 'Traditional', variants: ['Normal Khoya', 'Low-Fat Khoya', 'Frozen Khoya'], description: 'Traditional evaporated milk solids for sweets.' },
    { name: 'Buttermilk', category: 'Beverages', variants: ['Spiced Buttermilk', 'Plain Buttermilk', 'Masala Chaas'], description: 'Refreshing traditional buttermilk drinks.' },
  ]

  const howItWorks = [
    {
      step: '01',
      title: 'Farmers & Suppliers Register',
      description: 'Dairy farmers and suppliers create their profile, list their products, and specify production capacity. Our team verifies credentials and quality standards.',
      icon: '👨‍🌾',
      details: ['Free registration', 'Profile verification', 'Quality assessment']
    },
    {
      step: '02',
      title: 'Companies & Buyers Browse',
      description: 'Dairy companies, processors, and retailers browse through verified suppliers, compare products, prices, and quality certifications.',
      icon: '🏭',
      details: ['Browse supplier profiles', 'Compare quality parameters', 'Request quotations']
    },
    {
      step: '03',
      title: 'Connect & Negotiate',
      description: 'Our platform facilitates direct communication between buyers and sellers. Negotiate pricing, delivery terms, and long-term contracts online.',
      icon: '🤝',
      details: ['Direct messaging', 'Price negotiation', 'Contract management']
    },
    {
      step: '04',
      title: 'Quality Assurance',
      description: 'We ensure quality through third-party testing, documentation support, and dispute resolution mechanisms.',
      icon: '✓',
      details: ['Quality testing', 'Documentation support', 'Dispute resolution']
    },
    {
      step: '05',
      title: 'Logistics Support',
      description: 'End-to-end logistics support including cold chain transportation for perishable dairy products.',
      icon: '🚚',
      details: ['Cold chain logistics', 'Real-time tracking', 'Delivery coordination']
    },
    {
      step: '06',
      title: 'Payment Settlement',
      description: 'Secure payment gateway with timely settlements and flexible payment terms for regular buyers.',
      icon: '💰',
      details: ['Secure payments', 'Timely settlements', 'Flexible terms']
    },
  ]

  const buyerTypes = [
    { type: 'Dairy Processors', description: 'Large-scale dairy companies looking for consistent milk supply', minVolume: '5,000 L/day' },
    { type: 'Food Manufacturers', description: 'Companies needing milk products as raw ingredients', minVolume: '1,000 L/day' },
    { type: 'Hotels & Restaurants', description: 'Premium establishments requiring fresh dairy daily', minVolume: '200 L/day' },
    { type: 'Retail Chains', description: 'Supermarkets and stores selling packaged dairy', minVolume: '500 L/day' },
    { type: 'Exporters', description: 'International buyers looking for Indian dairy products', minVolume: 'Container loads' },
    { type: 'Small Businesses', description: 'Cafes, bakeries, and small-scale users', minVolume: '50 L/day' },
  ]

  const supplierTypes = [
    { type: 'Individual Farmers', description: 'Small-scale farmers with 5-50 animals', support: 'Collection center access, training' },
    { type: 'Dairy Cooperatives', description: 'Farmer groups with organized collection', support: 'Bulk agreements, logistics support' },
    { type: 'Large Farms', description: 'Commercial farms with 100+ animals', support: 'Direct contracts, premium pricing' },
    { type: 'Milk Unions', description: 'Regional milk procurement organizations', support: 'Volume commitments, quality incentives' },
    { type: 'Processors', description: 'Companies producing value-added dairy', support: 'B2B marketplace, export support' },
  ]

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

        <div className={`relative max-w-7xl mx-auto transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="flex justify-center mb-8">
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 text-sm font-medium border border-emerald-200">
              <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></span>
              India's Largest B2B Dairy Marketplace
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-amber-600 via-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Connecting Dairy Farmers
            </span>
            <br />
            <span className="text-gray-800">to Global Buyers Online</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 text-center max-w-4xl mx-auto leading-relaxed">
            India's premier B2B platform connecting dairy farmers, suppliers, and manufacturers 
            with buyers across the globe. Transparent online marketplace for all dairy products.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mt-12">
            <Link 
              href="/contact?type=supplier" 
              className="px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-full font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              List Your Products
            </Link>
            <Link 
              href="/contact?type=buyer" 
              className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-full font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              Find Suppliers
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center gap-6 mt-12 text-sm text-gray-500">
            <span className="flex items-center">✓ 10,000+ Verified Suppliers</span>
            <span className="flex items-center">✓ 500+ Active Buyers</span>
            <span className="flex items-center">✓ 24/7 Online Platform</span>
            <span className="flex items-center">✓ Quality Assured</span>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { number: '10,000+', label: 'Verified Farmers & Suppliers' },
              { number: '500+', label: 'Active Companies & Buyers' },
              { number: '50M L', label: 'Daily Transaction Volume' },
              { number: '25+', label: 'States Covered' },
            ].map((stat, index) => (
              <div key={index} className="text-center bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-3xl md:text-4xl font-bold text-amber-600 mb-2">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dairy Products We Deal In */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">Dairy Products We Deal In</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full mx-auto mb-6"></div>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            From fresh milk to specialty dairy ingredients, we connect buyers with quality suppliers 
            across India. All products are quality-tested and certified.
          </p>

          {/* Product Categories Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {['All', 'Liquid Dairy', 'Fermented', 'Fresh Cheese', 'Clarified Butter', 'Dairy Fat', 'Aged Products', 'Powdered Dairy', 'Frozen Desserts', 'Traditional', 'Beverages'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === tab.toLowerCase() || (tab === 'All' && activeTab === 'products')
                    ? 'bg-gradient-to-r from-amber-500 to-emerald-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dairyProducts
              .filter(product => activeTab === 'products' || activeTab === 'all' || product.category.toLowerCase() === activeTab)
              .map((product, index) => (
                <div key={index} className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
                    <span className="px-3 py-1 bg-amber-100 text-amber-700 text-xs rounded-full">{product.category}</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.slice(0, 3).map((variant, idx) => (
                      <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">{variant}</span>
                    ))}
                    {product.variants.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">+{product.variants.length - 3} more</span>
                    )}
                  </div>
                  <div className="mt-4 pt-3 border-t border-gray-100">
                    <Link href="/contact?type=buyer" className="text-emerald-600 text-sm font-medium hover:text-emerald-700 flex items-center">
                      Request Quote →
                    </Link>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* How It Works - B2B Platform */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">How Our B2B Platform Works</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full mx-auto mb-6"></div>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            A seamless online marketplace connecting dairy suppliers with buyers. Everything happens 
            digitally - from discovery to delivery.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {howItWorks.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-100 to-emerald-100 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <span className="text-4xl font-bold text-gray-200">{item.step}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                <ul className="space-y-1">
                  {item.details.map((detail, idx) => (
                    <li key={idx} className="text-xs text-gray-500 flex items-center">
                      <span className="w-1 h-1 bg-emerald-500 rounded-full mr-2"></span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Online Platform Highlight */}
          <div className="mt-12 bg-gradient-to-r from-amber-50 to-emerald-50 rounded-2xl p-8 text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white shadow-md mb-4">
              <span className="text-2xl mr-2">💻</span>
              <span className="text-sm font-medium text-gray-700">100% Online Platform</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Everything Happens Online</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From supplier discovery to contract signing, quality verification to payment settlement - 
              our digital platform handles it all. No middlemen, transparent pricing, direct connections.
            </p>
          </div>
        </div>
      </section>

      {/* For Buyers Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-amber-500 rounded-full mr-2"></span>
                For Buyers & Companies
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Find Quality Dairy Products
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Whether you're a large dairy processor, food manufacturer, hotel chain, or small business - 
                find verified suppliers for all your dairy needs. Compare prices, quality parameters, 
                and negotiate directly with suppliers.
              </p>
              
              <div className="space-y-4 mb-8">
                {buyerTypes.map((buyer, index) => (
                  <div key={index} className="flex items-start p-4 bg-gray-50 rounded-xl">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-xl mr-4 flex-shrink-0">
                      🏢
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{buyer.type}</h4>
                      <p className="text-sm text-gray-600">{buyer.description}</p>
                      <p className="text-xs text-emerald-600 mt-1">Min. Volume: {buyer.minVolume}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link 
                href="/contact?type=buyer" 
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Start Sourcing Now
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-emerald-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Buyer Benefits</h3>
              <ul className="space-y-3">
                {[
                  'Access to 10,000+ verified dairy suppliers',
                  'Compare quality parameters and pricing',
                  'Request samples before bulk orders',
                  'Quality testing and certification support',
                  'Flexible payment terms for regular buyers',
                  'Dedicated account manager',
                  'Logistics and cold chain support',
                  '24/7 online platform access'
                ].map((benefit, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <span className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center text-white text-xs mr-3">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* For Suppliers Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 bg-gradient-to-br from-amber-50 to-emerald-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Supplier Benefits</h3>
              <ul className="space-y-3">
                {[
                  'Access to 500+ active dairy buyers',
                  'Fair market prices through direct negotiation',
                  'Free listing and profile creation',
                  'Quality certification assistance',
                  'Timely payments and settlement',
                  'Training and capacity building',
                  'Logistics support for deliveries',
                  'Dedicated supplier support team'
                ].map((benefit, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <span className="w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center text-white text-xs mr-3">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></span>
                For Farmers & Suppliers
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Connect with Dairy Buyers
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Join India's largest B2B dairy marketplace. List your products, connect with genuine buyers, 
                and get fair prices for your dairy products. From small farmers to large cooperatives - 
                everyone is welcome.
              </p>
              
              <div className="space-y-4 mb-8">
                {supplierTypes.map((supplier, index) => (
                  <div key={index} className="flex items-start p-4 bg-gray-50 rounded-xl">
                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-xl mr-4 flex-shrink-0">
                      👨‍🌾
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{supplier.type}</h4>
                      <p className="text-sm text-gray-600">{supplier.description}</p>
                      <p className="text-xs text-amber-600 mt-1">We provide: {supplier.support}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link 
                href="/contact?type=supplier" 
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                List Your Products
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-amber-100 flex items-center justify-center text-3xl">
                🔬
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Quality Testing</h3>
              <p className="text-gray-600 text-sm">Third-party testing at NABL-accredited labs for all products</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-emerald-100 flex items-center justify-center text-3xl">
                📄
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Documentation Support</h3>
              <p className="text-gray-600 text-sm">Complete documentation for domestic and export transactions</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center text-3xl">
                🚛
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Logistics Network</h3>
              <p className="text-gray-600 text-sm">Cold chain logistics across India with real-time tracking</p>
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
              Ready to Transform Your Dairy Business?
            </h2>
            <p className="relative text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Join India's fastest-growing B2B dairy marketplace. Connect with genuine buyers and suppliers, 
              negotiate online, and grow your business.
            </p>
            <div className="relative flex flex-wrap gap-4 justify-center">
              <Link 
                href="/contact" 
                className="px-8 py-4 bg-white text-gray-900 rounded-full font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                Get Started Today
              </Link>
              <Link 
                href="/faq" 
                className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white rounded-full font-semibold hover:bg-white/30 transition-all duration-300"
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