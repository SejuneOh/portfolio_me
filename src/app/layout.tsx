import './globals.css'
import type { Metadata } from 'next'
import { Fraunces, Manrope, JetBrains_Mono } from 'next/font/google'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { profile } from '@/lib/site'

const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap' })
const sans = Manrope({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

export const metadata: Metadata = {
  title: `${profile.name} · ${profile.nameEn} — 백엔드 개발자`,
  description: profile.tagline,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ko"
      className={`${fraunces.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="bg-atmosphere min-h-screen bg-paper font-sans text-ink">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  )
}
