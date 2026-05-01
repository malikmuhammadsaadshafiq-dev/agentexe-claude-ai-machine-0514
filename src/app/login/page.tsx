import type { Metadata } from 'next'
import Link from 'next/link'
import { Terminal } from 'lucide-react'
import AuthForm from '@/components/AuthForm'

export const metadata: Metadata = {
  title: "Sign in — Agent.exe',
}

export default function LoginPage() {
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
          <h1 className=\"text-xl font-bold tracking-tight text-zinc-100 mb-1\">Welcome back</h1>
          <p className=\"text-sm text-zinc-500 mb-6\">Sign in to your Agent.exe account</p>
          <AuthForm mode=\"login\" />
        </div>

        <p className=\"text-center text-xs text-zinc-700 mt-6\">
          By signing in you agree to our{" '}
          <Link href="/terms" className="hover:text-zinc-500 underline">Terms</Link>
          {' '}and{' '}
          <Link href="/privacy" className="hover:text-zinc-500 underline">Privacy policy</Link>.
        </p>
      </div>
    </div>
  )
}
