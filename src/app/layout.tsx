import type { Metadata } from 'next'
import '../index.css'

export const metadata: Metadata = {
  title: 'EtsyGen.ai - AI-Powered Etsy Listing Generator',
  description: 'Generate professional Etsy listings with AI-powered text and images',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  )
}

