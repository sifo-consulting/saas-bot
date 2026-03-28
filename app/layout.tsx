import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Custom Chatbot Services | 800€',
  description: 'Deploy a custom AI chatbot for your business. 24/7 customer support at your fingertips.',
  keywords: 'chatbot, AI chatbot, customer support, custom chatbot, FAQ bot',
  openGraph: {
    title: 'Custom Chatbot Services',
    description: 'Deploy a custom AI chatbot for your business',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">{children}</body>
    </html>
  )
}
