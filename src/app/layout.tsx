import type { Metadata } from 'next'
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: "--font-space-grotesk',
  display: "swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: "--font-jetbrains-mono',
  weight: ["400', '500'],
  display: "swap',
})

export const metadata: Metadata = {
  title: "Agent.exe — Claude AI Desktop Control',
  description: "Give Claude direct control of your desktop. Mouse, keyboard, screen — any multi-step task, completed autonomously with configurable safety guardrails.',
  openGraph: {
    title: "Agent.exe — Claude AI Desktop Control',
    description: "Autonomous desktop agent powered by Claude.',
    type: "website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="bg-zinc-950 text-zinc-50 font-sans antialiased">
        <Navbar />
        <main className="pt-14">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
