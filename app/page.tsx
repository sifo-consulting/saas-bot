'use client'

import { useState } from 'react'
import ContactForm from './components/ContactForm'

export default function Home() {
  const [showForm, setShowForm] = useState(false)

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50">
      {/* Hero Section */}
      <section className="px-4 py-20 md:py-32 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Your <span className="text-emerald-600">AI Chatbot</span> Ready in Days
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Deploy a custom chatbot tailored to your business. Handle FAQs, support tickets, and sales inquiries 24/7.
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition"
            >
              Start Now - 800€
            </button>
          </div>

          {/* Demo Screenshot Placeholder */}
          <div className="bg-white rounded-lg shadow-xl p-8 border border-emerald-200">
            <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
              <div className="text-center">
                <div className="text-5xl mb-3">💬</div>
                <p className="text-gray-600 font-semibold">Your Custom Chatbot</p>
                <p className="text-gray-500 text-sm mt-2">Live demo coming soon</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">Perfect For</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* FAQ */}
            <div className="p-8 rounded-lg bg-emerald-50 border border-emerald-200 hover:shadow-lg transition">
              <div className="text-4xl mb-4">❓</div>
              <h3 className="text-xl font-bold mb-4">FAQ Management</h3>
              <p className="text-gray-600">
                Answer customer questions instantly. No more repetitive support emails.
              </p>
            </div>

            {/* Support */}
            <div className="p-8 rounded-lg bg-teal-50 border border-teal-200 hover:shadow-lg transition">
              <div className="text-4xl mb-4">🎧</div>
              <h3 className="text-xl font-bold mb-4">Customer Support</h3>
              <p className="text-gray-600">
                Handle routine support tickets. Escalate complex issues to your team.
              </p>
            </div>

            {/* Sales */}
            <div className="p-8 rounded-lg bg-cyan-50 border border-cyan-200 hover:shadow-lg transition">
              <div className="text-4xl mb-4">💼</div>
              <h3 className="text-xl font-bold mb-4">Sales Qualification</h3>
              <p className="text-gray-600">
                Qualify leads automatically. Schedule demos with interested prospects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">What's Included</h2>
          <div className="space-y-4">
            {['Custom AI training on your data', 'Web widget integration', '24/7 uptime guarantee', 'Conversation analytics', 'Team escalation workflow', '3 months of free updates'].map((feature, i) => (
              <div key={i} className="flex items-center p-4 bg-white rounded-lg border border-gray-200">
                <span className="text-emerald-600 text-2xl mr-4">✓</span>
                <span className="text-gray-700 font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Transparent Pricing</h2>
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto border-2 border-emerald-600">
            <h3 className="text-2xl font-bold mb-4">Custom Chatbot</h3>
            <div className="text-5xl font-bold text-emerald-600 mb-2">€800</div>
            <p className="text-gray-600 mb-6">One-time setup fee</p>
            <ul className="text-left mb-8 space-y-3">
              <li className="flex items-center">
                <span className="text-emerald-500 mr-3">✓</span>
                <span>AI model training</span>
              </li>
              <li className="flex items-center">
                <span className="text-emerald-500 mr-3">✓</span>
                <span>Integration & deployment</span>
              </li>
              <li className="flex items-center">
                <span className="text-emerald-500 mr-3">✓</span>
                <span>3 months support</span>
              </li>
              <li className="flex items-center">
                <span className="text-emerald-500 mr-3">✓</span>
                <span>Performance optimization</span>
              </li>
            </ul>
            <button
              onClick={() => setShowForm(true)}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg font-semibold transition"
            >
              Get Your Chatbot
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-emerald-600 text-white py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Ready for Better Customer Engagement?</h2>
          <p className="text-lg mb-8">
            Deploy your custom chatbot in days, not weeks.
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition"
          >
            Schedule a Demo
          </button>
        </div>
      </section>

      {/* Contact Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-8 relative">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-6">Tell Us About Your Needs</h2>
            <ContactForm />
          </div>
        </div>
      )}
    </main>
  )
}
