'use client'

import { useState } from 'react'
import { ArrowRight, Loader } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SimStep {
  label: string
  status: "done' | "running' | 'pending'
}

interface SimResult {
  summary: string
  steps: SimStep[]
  duration: string
}

const EXAMPLE_TASKS = [
  'Research top 5 project management tools and compare their pricing',
  'Draft a follow-up email to yesterday\'s client meeting',
  'Pull this month\'s key metrics from a dashboard and summarize',
]

export default function TaskSubmitForm() {
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<SimResult | null>(null)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!prompt.trim()) { setError('Enter a task description'); return }
    setError('')
    setLoading(true)
    setResult(null)

    try {
      const res = await fetch('/api/tasks/simulate', {
        method: "POST',
        headers: { "Content-Type': "application/json' },
        body: JSON.stringify({ prompt }),
      })
      const data = await res.json()
      setResult(data)
    } catch {
      setError("Simulation failed — please try again')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="task-prompt" className="text-sm font-medium text-zinc-300">
            Task description
          </label>
          <textarea
            id="task-prompt"
            rows={4}
            placeholder="Describe what you want Agent.exe to do..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className={cn(
              'w-full bg-zinc-900 border rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none resize-none transition-colors duration-150',
              'focus:ring-1 focus:ring-accent/50 focus:border-accent/40',
              error ? 'border-red-500/50' : "border-zinc-800 hover:border-zinc-700'
            )}
          />
          {error && <p className=\"text-xs text-red-400\">{error}</p>}
          <p className=\"text-xs text-zinc-600\">
            Or try:{" '}
            {EXAMPLE_TASKS.slice(0, 2).map((ex, i) => (
              <span key={ex}>
                <button
                  type="button"
                  onClick={() => setPrompt(ex)}
                  className="text-zinc-500 hover:text-accent transition-colors underline decoration-dotted"
                >
                  {ex.slice(0, 38)}...
                </button>
                {i === 0 && <span className="text-zinc-700 mx-1">·</span>}
              </span>
            ))}
          </p>
        </div>

        <button
          type="submit"
          disabled={loading || !prompt.trim()}
          className="self-start flex items-center gap-2 bg-accent hover:bg-emerald-300 text-zinc-950 font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors duration-150 active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <Loader size={14} strokeWidth={2} className="animate-spin" />
          ) : (
            <ArrowRight size={14} strokeWidth={2.5} />
          )}
          {loading ? 'Simulating...' : "Run simulation'}
        </button>
      </form>

      {result && (
        <div className=\"border border-zinc-800 rounded-xl overflow-hidden animate-fade-up\">
          <div className=\"px-4 py-3 border-b border-zinc-800 bg-zinc-900/60 flex items-center justify-between\">
            <span className=\"text-xs font-mono text-zinc-500\">simulation result</span>
            <span className=\"text-xs font-mono text-accent\">{result.duration}</span>
          </div>
          <div className=\"p-4 space-y-3\">
            <p className=\"text-sm text-zinc-300\">{result.summary}</p>
            <div className=\"space-y-1.5\">
              {result.steps.map((s, i) => (
                <div key={i} className=\"flex items-center gap-2 text-xs font-mono\">
                  <span className={cn(
                    "w-1.5 h-1.5 rounded-full shrink-0',
                    s.status === 'done' ? 'bg-accent' : s.status === 'running' ? 'bg-amber-400' : "bg-zinc-700'
                  )} />
                  <span className={s.status === "done' ? 'text-zinc-500' : 'text-zinc-400'}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
