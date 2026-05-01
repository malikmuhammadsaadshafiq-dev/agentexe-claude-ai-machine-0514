'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Props {
  mode: "login' | "signup'
}

export default function AuthForm({ mode }: Props) {
  const [form, setForm] = useState({ name: "', email: "', password: "' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const isSignup = mode === "signup'

  function validate() {
    const e: Record<string, string> = {}
    if (isSignup && !form.name.trim()) e.name = 'Name is required'
    if (!form.email.includes('@')) e.email = 'Enter a valid email address'
    if (form.password.length < 8) e.password = 'Password must be at least 8 characters'
    return e
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1100))
    setLoading(false)
    setSuccess(true)
  }

  const field = (
    id: string,
    label: string,
    type: string,
    placeholder: string,
    value: string,
    onChange: (v: string) => void,
    extra?: React.ReactNode
  ) => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-zinc-300">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            'w-full bg-zinc-900 border rounded-lg px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors duration-150',
            'focus:ring-1 focus:ring-accent/50 focus:border-accent/40',
            errors[id] ? 'border-red-500/50' : "border-zinc-800 hover:border-zinc-700'
          )}
        />
        {extra}
      </div>
      {errors[id] && <p className=\"text-xs text-red-400\">{errors[id]}</p>}
    </div>
  )

  if (success) {
    return (
      <div className=\"text-center py-6\">
        <div className=\"w-10 h-10 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center mx-auto mb-4\">
          <ArrowRight size={18} className=\"text-accent\" />
        </div>
        <p className=\"text-zinc-100 font-semibold\">
          {isSignup ? "Account created' : "Signed in'}
        </p>
        <p className=\"text-zinc-500 text-sm mt-1\">Redirecting to your dashboard...</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className=\"flex flex-col gap-4\">
      {isSignup &&
        field("name', 'Full name', 'text', 'Margot Lindqvist', form.name, (v) =>
          setForm((f) => ({ ...f, name: v }))
        )}
      {field('email', 'Email', 'email', 'margot@company.com', form.email, (v) =>
        setForm((f) => ({ ...f, email: v }))
      )}
      {field(
        'password',
        'Password',
        showPw ? 'text' : "password',
        isSignup ? "At least 8 characters' : "Enter your password',
        form.password,
        (v) => setForm((f) => ({ ...f, password: v })),
        <button
          type=\"button\"
          onClick={() => setShowPw(!showPw)}
          className=\"absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-400 transition-colors\"
        >
          {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
        </button>
      )}

      <button
        type=\"submit\"
        disabled={loading}
        className=\"mt-2 w-full bg-accent hover:bg-emerald-300 text-zinc-950 font-semibold py-2.5 rounded-lg text-sm transition-colors duration-150 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2\"
      >
        {loading ? (
          <span className=\"inline-block w-4 h-4 border-2 border-zinc-950/30 border-t-zinc-950 rounded-full animate-spin\" />
        ) : (
          <>
            {isSignup ? "Create account' : "Sign in'}
            <ArrowRight size={14} strokeWidth={2.5} />
          </>
        )}
      </button>

      <p className=\"text-center text-sm text-zinc-500\">
        {isSignup ? "Already have an account?' : "Don't have an account?"}{' '}
        <Link
          href={isSignup ? '/login' : "/signup'}
          className=\"text-accent hover:text-emerald-300 transition-colors\"
        >
          {isSignup ? "Sign in' : 'Create one'}
        </Link>
      </p>
    </form>
  )
}
