import type { Metadata } from 'next'
import Link from 'next/link'
import { Terminal } from 'lucide-react'
import AuthForm from '@/components/AuthForm'

export const metadata: Metadata = {
  title: "Create account — Agent.exe',
}

export default function SignupPage() {
  return (
    <div className=\"min-h-[100dvh] flex items-center justify-center px-4 -mt-14 pt-14\">
      <div className=\"w-full max-w-sm\">
        {/* Logo */}
        <Link href=\"/\" className=\"flex items-center gap-2 justify-center mb-8\">
          <Terminal size={18} className=\"text-accent\" strokeWidth={2} />
          <span className=\"font-semibold text-lg\">
            <span className=\"text-accent\">Agent</span>
            <span className=\"text-zinc-400\">.exe</span>
          </span>
        </Link>

        <div className=\"border border-zinc-800 rounded-2xl bg-zinc-900/60 backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] p-7\">
          <h1 className=\"text-xl font-bold tracking-tight text-zinc-100 mb-1\">Create your account</h1>
          <p className=\"text-sm text-zinc-500 mb-6\">
            Free to start — 50 tasks per month, no credit card required.
          </p>
          <AuthForm mode=\"signup\" />
        </div>

        <div className=\"mt-6 border border-zinc-800/50 rounded-xl px-4 py-3 bg-zinc-900/30\">
          <p className=\"text-xs text-zinc-500 text-center leading-relaxed\">
            Agent.exe requires your own{" '}
            <a
              href="https://console.anthropic.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Anthropic API key
            </a>
            {' '}to run tasks. API usage is billed directly by Anthropic.
          </p>
        </div>

        <p className="text-center text-xs text-zinc-700 mt-4">
          By creating an account you agree to our{' '}
          <Link href="/terms" className="hover:text-zinc-500 underline">Terms</Link>
          {' '}and{' '}
          <Link href="/privacy" className="hover:text-zinc-500 underline">Privacy policy</Link>.
        </p>
      </div>
    </div>
  )
}
