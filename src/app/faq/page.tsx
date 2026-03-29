'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

interface FAQItem {
  q: string
  a: string
}

interface FAQCategory {
  title: string
  icon: string
  color: string
  questions: FAQItem[]
}

interface FAQData {
  general: FAQCategory
  farmers: FAQCategory
  companies: FAQCategory
  technical: FAQCategory
  payments: FAQCategory
}

export default function FAQPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [openCategory, setOpenCategory] = useState<keyof FAQData>('general')
  const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({})

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const toggleItem = (category: string, index: number) => {
    setOpenItems((prev: { [key: string]: boolean }) => ({
      ...prev,
      [`${category}-${index}`]: !prev[`${category}-${index}`]
    }))
  }

  const faqData: FAQData = {
    general: {
      title: 'General Questions',
      icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
      color: 'amber',
      questions: [
        {
          q: 'What is Lumiyaa?',
          a: 'Lumiyaa is India\'s premier dairy technology platform that connects farmers directly with companies. We eliminate middlemen to ensure farmers get fair prices for their milk while companies receive quality-assured, traceable milk directly from the source.'
        },
        {
          q: 'How does Lumiyaa work?',
          a: 'Farmers register on our platform and get their milk collected from their doorstep with instant quality testing. Companies bid for the milk through our transparent bidding system. Once a deal is made, payment is processed instantly to the farmer\'s bank account.'
        },
        {
          q: 'Is Lumiyaa available across India?',
          a: 'We are currently operational in 15 states across India, with plans to expand to all dairy-producing regions by 2026. Contact us to check availability in your area.'
        },
        {
          q: 'How does Lumiyaa ensure milk quality?',
          a: 'We use advanced IoT-enabled testing equipment at every collection point. Each milk sample is tested for fat content, SNF, adulteration, and other quality parameters. Results are shared instantly with farmers via our app and stored on the blockchain for complete traceability.'
        }
      ]
    },
    farmers: {
      title: 'For Farmers',
      icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
      color: 'amber',
      questions: [
        {
          q: 'How do I register as a farmer?',
          a: 'You can register by visiting our website or contacting our field representative in your area. You\'ll need to provide basic details like name, address, Aadhaar card, and bank account information. Our team will help you complete the registration process.'
        },
        {
          q: 'Is there any registration fee for farmers?',
          a: 'No, registration on Lumiyaa is completely free for farmers. We only charge a nominal transaction fee when you successfully sell your milk through our platform.'
        },
        {
          q: 'How are milk prices determined?',
          a: 'Prices are determined through a transparent bidding process. Multiple companies bid for your milk based on quality parameters. You can see all bids in real-time and accept the best offer. This ensures you always get the best market price.'
        },
        {
          q: 'When and how do I get paid?',
          a: 'Payments are processed instantly upon successful delivery and quality verification. The amount is transferred directly to your registered bank account within 24 hours. You can track all payments in our mobile app.'
        },
        {
          q: 'Do I need to travel to deliver milk?',
          a: 'No, we collect milk from your doorstep! Our collection vans visit your village at scheduled times. You just need to have your milk ready for collection.'
        },
        {
          q: 'What documents do I need to register?',
          a: 'You\'ll need: 1) Aadhaar card, 2) Bank passbook or cancelled cheque, 3) Recent photograph, 4) Land records (if available). Our field team can help you with the documentation process.'
        },
        {
          q: 'How is milk quality tested?',
          a: 'Our collection vans are equipped with automatic milk analyzers that test fat, SNF, protein, and check for adulteration within seconds. The results are displayed on our app immediately, ensuring complete transparency.'
        },
        {
          q: 'What if my milk doesn\'t meet quality standards?',
          a: 'If your milk doesn\'t meet the minimum quality standards, our team will explain the specific issues and provide guidance on how to improve quality. You can also get your milk tested at our local collection centers for a nominal fee.'
        }
      ]
    },
    companies: {
      title: 'For Companies',
      icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
      color: 'emerald',
      questions: [
        {
          q: 'How can my company partner with Lumiyaa?',
          a: 'Companies can partner with us by filling out the partnership form on our website or contacting our business development team. You\'ll need to provide your company registration details, GST number, FSSAI license, and estimated milk requirements.'
        },
        {
          q: 'What are the benefits of sourcing through Lumiyaa?',
          a: 'Benefits include: 1) Direct sourcing from farmers, 2) Complete traceability with blockchain, 3) Consistent quality with multi-layer testing, 4) Competitive pricing through transparent bidding, 5) Reliable supply with temperature-controlled logistics, 6) Digital records and automated reporting.'
        },
        {
          q: 'How does the bidding process work for companies?',
          a: 'When farmers\' milk becomes available, companies receive notifications with quality parameters. You can place bids in real-time through our platform. The farmer sees all bids and can accept the best offer. This ensures fair competition and optimal pricing.'
        },
        {
          q: 'Is the milk traceable?',
          a: 'Yes, 100%! We use blockchain technology to track every drop of milk from farm to factory. You can see which farmer supplied the milk, when it was collected, quality test results, and the entire cold chain journey.'
        },
        {
          q: 'What volumes can we source?',
          a: 'We can accommodate various volume requirements - from small batches to bulk quantities. Our current daily capacity is 10 million liters, and we\'re expanding rapidly. Contact us to discuss your specific volume needs.'
        },
        {
          q: 'How is milk transported?',
          a: 'We maintain a temperature-controlled supply chain. Milk is chilled immediately after collection at our village-level centers, then transported in insulated vehicles to your facility. Real-time temperature monitoring ensures quality throughout transit.'
        },
        {
          q: 'What are the payment terms for companies?',
          a: 'Standard payment terms are 7-15 days, with discounts available for faster payments. We also offer volume-based pricing and long-term contracts for consistent supply.'
        },
        {
          q: 'Do you provide quality certificates?',
          a: 'Yes, every shipment comes with detailed quality certificates including fat, SNF, protein content, and microbiological parameters. All certificates are digitally signed and can be accessed through our portal.'
        }
      ]
    },
    technical: {
      title: 'Technical Support',
      icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
      color: 'blue',
      questions: [
        {
          q: 'Is there a mobile app?',
          a: 'Yes, we have mobile apps for both farmers and companies available on Android and iOS. Farmers can track collections, payments, and market prices. Companies can manage bids, track shipments, and access quality reports.'
        },
        {
          q: 'What if I forget my password?',
          a: 'You can reset your password by clicking "Forgot Password" on the login page. Enter your registered mobile number or email, and you\'ll receive an OTP to create a new password.'
        },
        {
          q: 'Is my data secure?',
          a: 'Absolutely. We use bank-level encryption to protect your data. All transactions are secured with two-factor authentication. We never share your personal information with third parties without your consent.'
        },
        {
          q: 'I\'m having trouble with the app. What should I do?',
          a: 'If you\'re experiencing technical issues, try: 1) Updating to the latest app version, 2) Clearing app cache, 3) Restarting your device. If problems persist, contact our support team at support@lumiyaa.com or call +91-9625606305.'
        },
        {
          q: 'Do I need internet to use the app?',
          a: 'The app requires internet connectivity for real-time features like bidding and payments. However, farmers can still record milk submissions offline, which will sync automatically when connectivity is restored.'
        }
      ]
    },
    payments: {
      title: 'Payments & Transactions',
      icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
      color: 'purple',
      questions: [
        {
          q: 'How are payments processed?',
          a: 'All payments are processed through secure, RBI-approved payment gateways. Farmers receive payments directly in their bank accounts. Companies can pay via NEFT, RTGS, or through our integrated payment system.'
        },
        {
          q: 'When do farmers get paid?',
          a: 'Farmers receive payment within 24 hours of milk delivery and quality verification. The exact timing depends on your bank, but most payments are credited within a few hours.'
        },
        {
          q: 'What are the transaction charges?',
          a: 'For farmers, there are no charges for receiving payments. Companies pay a small transaction fee based on the invoice amount, which is clearly displayed before each transaction.'
        },
        {
          q: 'Can I track my payments?',
          a: 'Yes, both farmers and companies can track all payments in real-time through our app and web portal. You\'ll receive SMS and email notifications for every transaction.'
        },
        {
          q: 'What if there\'s a payment dispute?',
          a: 'In case of any payment discrepancies, our support team is available 24/7 to help resolve issues. All transactions are recorded and timestamped, making it easy to trace and resolve disputes quickly.'
        }
      ]
    }
  }

  const categories = [
    { id: 'general' as const, label: 'General', color: 'amber' },
    { id: 'farmers' as const, label: 'For Farmers', color: 'amber' },
    { id: 'companies' as const, label: 'For Companies', color: 'emerald' },
    { id: 'technical' as const, label: 'Technical', color: 'blue' },
    { id: 'payments' as const, label: 'Payments', color: 'purple' }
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

        <div className={`relative max-w-7xl mx-auto transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="flex justify-center mb-8">
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 text-sm font-medium border border-emerald-200">
              <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></span>
              Got Questions? We've Got Answers
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-amber-600 via-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Frequently Asked Questions
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 text-center max-w-4xl mx-auto leading-relaxed">
            Find answers to common questions about Lumiyaa, our platform, and how we're 
            transforming India's dairy industry.
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setOpenCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  openCategory === category.id
                    ? `bg-${category.color}-500 text-white shadow-lg scale-105`
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Category Header */}
          <div className="mb-8">
            <div className={`flex items-center gap-4 p-6 bg-${faqData[openCategory].color}-50 rounded-2xl border border-${faqData[openCategory].color}-200`}>
              <div className={`w-16 h-16 bg-${faqData[openCategory].color}-100 rounded-xl flex items-center justify-center`}>
                <svg className={`w-8 h-8 text-${faqData[openCategory].color}-600`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={faqData[openCategory].icon} />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{faqData[openCategory].title}</h2>
                <p className="text-gray-600">Find answers to common questions in this category</p>
              </div>
            </div>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqData[openCategory].questions.map((item, index) => {
              const itemKey = `${openCategory}-${index}`
              const isOpen = openItems[itemKey]

              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
                >
                  <button
                    onClick={() => toggleItem(openCategory, index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left"
                  >
                    <span className="text-lg font-semibold text-gray-900 pr-8">{item.q}</span>
                    <svg
                      className={`w-6 h-6 text-${faqData[openCategory].color}-500 transform transition-transform duration-300 flex-shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                      {item.a}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Still Have Questions */}
          <div className="mt-12 p-8 bg-gradient-to-br from-amber-50 to-emerald-50 rounded-3xl text-center">
            <div className="w-20 h-20 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-lg">
              <svg className="w-10 h-10 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Still Have Questions?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Can't find the answer you're looking for? Please reach out to our friendly support team.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/contact"
                className="px-6 py-3 bg-gradient-to-r from-amber-500 to-emerald-500 text-white rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Contact Support
              </Link>
              <a
                href="mailto:lumiyaaind@gmail.com"
                className="px-6 py-3 bg-white text-gray-700 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 border border-gray-200"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
                title: 'Call Us',
                value: '+91-9625606305',
                link: 'tel:+919625606305',
                color: 'amber'
              },
              {
                icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
                title: 'Email Us',
                value: 'lumiyaaind@gmail.com',
                link: 'mailto:lumiyaaind@gmail.com',
                color: 'emerald'
              },
              {
                icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
                title: 'Support Hours',
                value: 'Mon-Fri, 9AM-6PM',
                color: 'blue'
              }
            ].map((item, index) => (
              item.link ? (
                <a
                  key={index}
                  href={item.link}
                  className="group p-6 bg-gray-50 rounded-2xl hover:shadow-lg transition-all duration-300 text-center"
                >
                  <div className={`w-14 h-14 mx-auto mb-4 bg-${item.color}-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <svg className={`w-7 h-7 text-${item.color}-600`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                    </svg>
                  </div>
                  <h3 className="text-sm text-gray-500 mb-1">{item.title}</h3>
                  <p className={`font-semibold text-gray-900 group-hover:text-${item.color}-600 transition-colors`}>
                    {item.value}
                  </p>
                </a>
              ) : (
                <div
                  key={index}
                  className="group p-6 bg-gray-50 rounded-2xl text-center"
                >
                  <div className={`w-14 h-14 mx-auto mb-4 bg-${item.color}-100 rounded-full flex items-center justify-center`}>
                    <svg className={`w-7 h-7 text-${item.color}-600`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                    </svg>
                  </div>
                  <h3 className="text-sm text-gray-500 mb-1">{item.title}</h3>
                  <p className="font-semibold text-gray-900">{item.value}</p>
                </div>
              )
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}