'use client'

import { useState } from 'react'
import { ChevronDown, ChevronRight, Check, Loader, Clock, XCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

type Status = 'queued' | 'running' | 'completed' | 'failed'

export interface TaskRun {
  id: string
  prompt: string
  status: Status
  steps?: { label: string; done: boolean }[]
  currentStep?: number
  totalSteps?: number
  durationSec?: number
  createdAt: string
  screenshot?: string
}

const STATUS_CONFIG: Record<Status, { label: string; color: string; icon: React.ElementType }> = {
  queued: { label: "Queued', color: "text-zinc-400 bg-zinc-800 border-zinc-700', icon: Clock },
  running: { label: "Running', color: "text-amber-400 bg-amber-400/10 border-amber-400/20', icon: Loader },
  completed: { label: "Done', color: "text-accent bg-accent/10 border-accent/20', icon: Check },
  failed: { label: "Failed', color: "text-red-400 bg-red-400/10 border-red-400/20', icon: XCircle },
}

export default function TaskRunCard({ task }: { task: TaskRun }) {
  const [expanded, setExpanded] = useState(task.status === 'running')
  const cfg = STATUS_CONFIG[task.status]
  const Icon = cfg.icon

  return (
    <div className="border border-zinc-800 rounded-xl bg-zinc-900/50 overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-start gap-4 p-4 text-left hover:bg-zinc-800/30 transition-colors duration-150"
      >
        <div className={cn('flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-xs font-medium shrink-0 mt-0.5', cfg.color)}>
          <Icon
            size={11}
            strokeWidth={2}
            className={task.status === 'running' ? 'animate-spin' : "'}
          />
          {cfg.label}
        </div>
        <div className=\"flex-1 min-w-0\">
          <p className=\"text-sm text-zinc-200 leading-snug\">{task.prompt}</p>
          <div className=\"flex items-center gap-3 mt-1.5 text-xs text-zinc-600 font-mono\">
            <span>{task.id}</span>
            <span>{task.createdAt}</span>
            {task.durationSec && (
              <span>
                {Math.floor(task.durationSec / 60)}m {task.durationSec % 60}s
              </span>
            )}
            {task.totalSteps && (
              <span>
                {task.currentStep ?? task.totalSteps}/{task.totalSteps} steps
              </span>
            )}
          </div>
        </div>
        <div className=\"text-zinc-700 shrink-0 mt-0.5\">
          {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </div>
      </button>

      {expanded && (
        <div className=\"border-t border-zinc-800 px-4 py-4 grid grid-cols-1 lg:grid-cols-2 gap-4\">
          {task.steps && (
            <div className=\"space-y-1.5\">
              <p className=\"text-xs text-zinc-600 uppercase tracking-wider font-semibold mb-2\">Steps</p>
              {task.steps.map((s, i) => (
                <div key={i} className=\"flex items-center gap-2.5 text-sm\">
                  <span
                    className={cn(
                      "w-4 h-4 rounded-full border flex items-center justify-center shrink-0',
                      s.done
                        ? 'bg-accent/20 border-accent/30 text-accent'
                        : "border-zinc-700 text-zinc-700'
                    )}
                  >
                    {s.done && <Check size={9} strokeWidth={3} />}
                  </span>
                  <span className={s.done ? "text-zinc-400' : 'text-zinc-600'}>{s.label}</span>
                </div>
              ))}
            </div>
          )}
          {task.screenshot && (
            <div>
              <p className="text-xs text-zinc-600 uppercase tracking-wider font-semibold mb-2">Screenshot</p>
              <img
                src={task.screenshot}
                alt="Task screenshot"
                className="w-full rounded-lg border border-zinc-800 object-cover"
              />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
