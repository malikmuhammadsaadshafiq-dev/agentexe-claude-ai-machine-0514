import Link from 'next/link'
import { Terminal } from 'lucide-react'

const COLS = [
  {
    heading: "Product',
    links: [
      { href: "/features', label: "Features' },
      { href: "/demo', label: "Demo' },
      { href: "/install', label: "Download' },
      { href: "/safety', label: "Safety model' },
    ],
  },
  {
    heading: "Account',
    links: [
      { href: "/login', label: "Sign in' },
      { href: "/signup', label: "Create account' },
      { href: "/dashboard', label: "Dashboard' },
    ],
  },
  {
    heading: "Legal',
    links: [
      { href: "/privacy', label: "Privacy policy' },
      { href: "/terms', label: 'Terms of service' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/50 bg-zinc-950 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <Terminal size={15} className="text-accent" strokeWidth={2} />
            <span className="text-accent">Agent</span>
            <span className="text-zinc-500 font-normal">.exe</span>
          </Link>
          <p className="mt-3 text-sm text-zinc-500 leading-relaxed max-w-[24ch]">
            Autonomous desktop control built on Claude.
          </p>
        </div>

        {COLS.map((col) => (
          <div key={col.heading}>
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-600 mb-3">
              {col.heading}
            </p>
            <ul className="space-y-2">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors duration-150"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-zinc-800/50 max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-xs text-zinc-700">
          &copy; {new Date().getFullYear()} Agent.exe. All rights reserved.
        </p>
        <p className="text-xs text-zinc-700">Powered by Claude Sonnet</p>
      </div>
    </footer>
  )
}
