'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

const SEQUENCES = [
  [
    { type: "cmd', text: "agent.exe run "draft Q3 board summary from Notion"' },
    { type: "sys', text: "Screen capture active  2560x1600' },
    { type: "sys', text: "Opening Notion workspace...' },
    { type: "sys', text: "Located 11 Q3 OKR documents' },
    { type: "sys', text: "Extracting metrics and key decisions...' },
    { type: "sys', text: "Drafting 2-page summary in Google Docs' },
    { type: "ok',  text: "Done — summary shared with board@  6 sections' },
  ],
  [
    { type: "cmd', text: "agent.exe run "book cheapest Tokyo flight May 15-22"' },
    { type: "sys', text: "Launching Chrome  navigating to google.com/flights' },
    { type: "sys', text: "Searching: TYO  May 15-22  economy  1 adult' },
    { type: "sys', text: "Evaluating 47 itineraries by price + layovers' },
    { type: "ok',  text: "Selected  JAL 006  $782  12h 40m nonstop' },
    { type: "sys', text: "Completing checkout with saved preferences...' },
    { type: "ok',  text: "Confirmed  #JAL-TKY-8472  receipt emailed' },
  ],
  [
    { type: "cmd', text: "agent.exe run "pull Stripe MRR report, format as CSV"' },
    { type: "sys', text: "Authenticating with Stripe dashboard' },
    { type: "sys', text: "Navigating to Revenue  Monthly  May 2024' },
    { type: "sys', text: "Extracting 847 subscription rows...' },
    { type: "sys', text: "Formatting into structured CSV' },
    { type: "ok',  text: "Saved  ~/reports/stripe-mrr-may-2024.csv  847 rows' },
  ],
]

const CMD_SPEED = 42
const LINE_DELAY = 400
const IDLE_BEFORE_RESTART = 3200

export default function HeroTerminal() {
  const [seqIdx, setSeqIdx] = useState(0)
  const [cmdLen, setCmdLen] = useState(0)
  const [outputCount, setOutputCount] = useState(0)
  const [phase, setPhase] = useState<'typing' | 'output' | 'idle'>('typing')
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const seq = SEQUENCES[seqIdx]
  const cmd = seq[0]
  const outputs = seq.slice(1)

  const clear = () => {
    if (timer.current) clearTimeout(timer.current)
  }

  const nextSeq = useCallback(() => {
    clear()
    setCmdLen(0)
    setOutputCount(0)
    setPhase('typing')
    setSeqIdx((i) => (i + 1) % SEQUENCES.length)
  }, [])

  useEffect(() => {
    clear()
    if (phase === 'typing') {
      if (cmdLen < cmd.text.length) {
        timer.current = setTimeout(() => setCmdLen((n) => n + 1), CMD_SPEED)
      } else {
        timer.current = setTimeout(() => setPhase('output'), 480)
      }
    }
    if (phase === 'output') {
      if (outputCount < outputs.length) {
        timer.current = setTimeout(() => setOutputCount((n) => n + 1), LINE_DELAY)
      } else {
        timer.current = setTimeout(nextSeq, IDLE_BEFORE_RESTART)
      }
    }
    return clear
  }, [phase, cmdLen, outputCount, cmd.text.length, outputs.length, nextSeq])

  return (
    <div className="w-full rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden font-mono text-[13px] leading-relaxed shadow-[0_0_0_1px_rgba(255,255,255,0.03),inset_0_1px_0_rgba(255,255,255,0.05)]">
      {/* Window chrome */}
      <div className="flex items-center gap-1.5 px-4 py-2.5 bg-zinc-800/70 border-b border-zinc-800">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
        <span className="w-2.5 h-2.5 rounded-full bg-accent/50" />
        <span className="flex-1 text-center text-[11px] text-zinc-600 font-sans pr-8">
          agent.exe — terminal
        </span>
      </div>

      {/* Body */}
      <div className="p-5 min-h-[260px]">
        {/* Command prompt */}
        <div className="flex gap-2 text-zinc-100 mb-1.5">
          <span className="text-accent select-none shrink-0">$</span>
          <span className="break-all">
            {cmd.text.slice(0, cmdLen)}
            {phase === 'typing' && (
              <span className="inline-block w-[2px] h-[1.1em] bg-accent ml-px animate-cursor-blink align-text-bottom" />
            )}
          </span>
        </div>

        {/* Output lines */}
        <div className="space-y-0.5">
          <AnimatePresence initial={false} mode="sync">
            {outputs.slice(0, outputCount).map((line, i) => (
              <motion.div
                key={`${seqIdx}-${i}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16, ease: "easeOut' }}
                className={cn(
                  "flex gap-2',
                  line.type === 'ok' ? 'text-accent' : "text-zinc-500'
                )}
              >
                <span className=\"select-none text-zinc-700 shrink-0\">{">'}</span>
                <span>{line.text}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
