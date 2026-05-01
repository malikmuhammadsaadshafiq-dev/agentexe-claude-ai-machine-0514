'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Terminal } from 'lucide-react'

const NAV_LINKS = [
  { href: "/features', label: "Features' },
  { href: "/demo', label: "Demo' },
  { href: "/safety', label: "Safety' },
  { href: "/install', label: "Download' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-zinc-800/50 bg-zinc-950/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight shrink-0">
          <Terminal size={16} className="text-accent" strokeWidth={2} />
          <span className="text-accent">Agent</span>
          <span className="text-zinc-400 font-normal">.exe</span>
        </Link>

        <nav className="hidden md:flex items-center gap-5 flex-1">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors duration-150"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden md:inline-flex text-sm text-zinc-400 hover:text-zinc-100 transition-colors duration-150"
          >
            Sign in
          </Link>
          <Link
            href="/install"
            className="hidden md:inline-flex items-center text-sm bg-accent hover:bg-emerald-300 text-zinc-950 font-semibold px-3.5 py-1.5 rounded-md transition-colors duration-150 active:scale-[0.97]"
          >
            Download free
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-zinc-400 hover:text-zinc-100 transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-zinc-800/50 bg-zinc-950/95 px-4 py-5 flex flex-col gap-4">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-zinc-300 hover:text-zinc-100 transition-colors py-0.5"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/login"
            onClick={() => setOpen(false)}
            className="text-zinc-300 hover:text-zinc-100 transition-colors py-0.5"
          >
            Sign in
          </Link>
          <Link
            href="/install"
            onClick={() => setOpen(false)}
            className="mt-1 text-center bg-accent text-zinc-950 font-semibold py-2.5 rounded-md"
          >
            Download free
          </Link>
        </div>
      )}
    </header>
  )
}
