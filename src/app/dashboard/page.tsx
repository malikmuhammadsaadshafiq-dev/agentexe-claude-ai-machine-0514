import type { Metadata } from 'next'
import Link from 'next/link'
import { Terminal, Plus, Settings } from 'lucide-react'
import DashboardContent from '@/components/DashboardContent'

export const metadata: Metadata = {
  title: "Dashboard — Agent.exe',
  description: "View and manage your Agent.exe task runs, screenshots, and transcripts.',
}

const STATS = [
  { label: "Tasks this month', value: "47' },
  { label: "Avg duration', value: "2m 51s' },
  { label: "Success rate', value: "91.3%' },
  { label: "Hours saved', value: "~38h' },
]

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 py-10">
      {/* Top bar */}
      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Terminal size={16} className="text-accent" strokeWidth={2} />
            <h1 className="text-xl font-bold tracking-tight text-zinc-100">Dashboard</h1>
          </div>
          <p className="text-sm text-zinc-500">
            Signed in as{' '}
            <span className="text-zinc-400 font-mono">margot@lightfield.io</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/demo"
            className="flex items-center gap-1.5 text-sm bg-accent hover:bg-emerald-300 text-zinc-950 font-semibold px-3.5 py-2 rounded-lg transition-colors duration-150 active:scale-[0.97]"
          >
            <Plus size={14} strokeWidth={2.5} />
            New task
          </Link>
          <button className="p-2 text-zinc-600 hover:text-zinc-300 border border-zinc-800 hover:border-zinc-700 rounded-lg transition-colors">
            <Settings size={16} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-800/40 rounded-2xl overflow-hidden mb-8">
        {STATS.map((s) => (
          <div key={s.label} className="bg-zinc-950 px-5 py-4">
            <p className="text-2xl font-bold font-mono text-zinc-100 tracking-tight">{s.value}</p>
            <p className="text-xs text-zinc-600 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Task list — client component handles SWR polling */}
      <DashboardContent />
    </div>
  )
}
