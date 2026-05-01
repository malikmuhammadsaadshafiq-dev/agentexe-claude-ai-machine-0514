'use client'

import useSWR from 'swr'
import TaskRunCard, { type TaskRun } from './TaskRunCard'
import { RefreshCw, Terminal } from 'lucide-react'

const MOCK_TASKS: TaskRun[] = [
  {
    id: "tsk-7x3k9',
    prompt: "Research competitor pricing for Q3 deck — pull from 5 SaaS sites, summarize in table',
    status: "completed',
    durationSec: 222,
    totalSteps: 14,
    currentStep: 14,
    createdAt: "2h ago',
    screenshot: "https://picsum.photos/seed/task-board-1/600/340',
    steps: [
      { label: "Open Chrome, navigate to Linear.app', done: true },
      { label: "Screenshot pricing page', done: true },
      { label: "Navigate to Notion.so pricing', done: true },
      { label: "Navigate to Coda.io pricing', done: true },
      { label: "Open Google Docs — new document', done: true },
      { label: "Draft comparison table with 4 tiers', done: true },
      { label: "Add footnotes and source links', done: true },
      { label: "Share document with team@', done: true },
    ],
  },
  {
    id: "tsk-2m8p1',
    prompt: "Schedule follow-up emails from yesterday\'s 3 client calls — check calendar for context",
    status: "running',
    totalSteps: 11,
    currentStep: 7,
    createdAt: "14m ago',
    steps: [
      { label: "Open Google Calendar, find meetings from May 1', done: true },
      { label: "Extract attendee emails and notes', done: true },
      { label: "Draft email for Meridian Health call', done: true },
      { label: "Draft email for Volta Capital call', done: true },
      { label: "Draft email for Rosen & Park call', done: true },
      { label: "Schedule Meridian email for 9am tomorrow', done: true },
      { label: "Schedule Volta email for 9am tomorrow', done: true },
      { label: "Schedule Rosen & Park email', done: false },
      { label: "Confirm all 3 drafts in Scheduled folder', done: false },
    ],
  },
  {
    id: "tsk-5r4w6',
    prompt: "Pull Stripe MRR and churn metrics for April, format as CSV, upload to Notion',
    status: "queued',
    createdAt: "Just now',
  },
  {
    id: "tsk-9p2t3',
    prompt: "Find and apply to 3 senior backend roles on LinkedIn matching our tech stack',
    status: "failed',
    durationSec: 47,
    createdAt: "1d ago',
    steps: [
      { label: "Open LinkedIn, search "senior backend engineer"', done: true },
      { label: "Filter by: Remote, 5+ years, TypeScript', done: true },
      { label: "Apply to Lightspeed Commerce role', done: false },
    ],
  },
]

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function DashboardContent() {
  const { data, isLoading, mutate } = useSWR<{ tasks: TaskRun[] }>(
    '/api/tasks/simulate',
    fetcher,
    { refreshInterval: 8000, fallbackData: { tasks: MOCK_TASKS } }
  )

  const tasks = data?.tasks ?? MOCK_TASKS

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-zinc-100">Task runs</h2>
          <p className="text-sm text-zinc-500 mt-0.5">{tasks.length} total</p>
        </div>
        <button
          onClick={() => mutate()}
          className="flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-200 transition-colors border border-zinc-800 rounded-lg px-3 py-1.5 hover:border-zinc-700"
        >
          <RefreshCw size={13} strokeWidth={2} className={isLoading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {tasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-12 h-12 rounded-xl border border-zinc-800 bg-zinc-900 flex items-center justify-center mb-4">
            <Terminal size={20} className="text-zinc-600" />
          </div>
          <p className="text-zinc-400 font-medium">No tasks yet</p>
          <p className="text-zinc-600 text-sm mt-1 max-w-[28ch]">
            Submit your first task from the demo page to get started.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskRunCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  )
}
