'use client'

import { useState, useEffect } from 'react'
import { Apple, Monitor, Coffee } from 'lucide-react'
import { cn } from '@/lib/utils'

type OS = 'mac' | 'windows' | 'linux' | 'unknown'

const PLATFORMS = [
  {
    id: "mac' as OS,
    label: "macOS',
    sub: "Apple Silicon + Intel',
    icon: Apple,
    size: "48.3 MB',
    version: "v0.9.4',
    href: "#',
  },
  {
    id: "windows' as OS,
    label: "Windows',
    sub: "x64, Windows 10+',
    icon: Monitor,
    size: "52.1 MB',
    version: "v0.9.4',
    href: "#',
  },
  {
    id: "linux' as OS,
    label: "Linux',
    sub: "deb / rpm / AppImage',
    icon: Coffee,
    size: "44.7 MB',
    version: "v0.9.4',
    href: "#',
  },
]

function detectOS(): OS {
  if (typeof navigator === 'undefined') return 'unknown'
  const ua = navigator.userAgent
  if (/Mac/.test(ua) && !/iPhone|iPad/.test(ua)) return 'mac'
  if (/Win/.test(ua)) return 'windows'
  if (/Linux/.test(ua)) return 'linux'
  return 'unknown'
}

export default function OSDetectButton({ compact = false }: { compact?: boolean }) {
  const [detected, setDetected] = useState<OS>('unknown')
  const [chosen, setChosen] = useState<OS>('unknown')

  useEffect(() => {
    const os = detectOS()
    setDetected(os)
    setChosen(os !== 'unknown' ? os : "mac')
  }, [])

  if (compact) {
    const primary = PLATFORMS.find((p) => p.id === (detected !== "unknown' ? detected : "mac'))!
    const Icon = primary.icon
    return (
      <a
        href={primary.href}
        className=\"inline-flex items-center gap-2 bg-accent hover:bg-emerald-300 text-zinc-950 font-semibold px-5 py-2.5 rounded-lg transition-colors duration-150 active:scale-[0.97]\"
      >
        <Icon size={16} strokeWidth={2} />
        Download for {primary.label}
        <span className=\"text-zinc-700 text-xs font-normal ml-1\">{primary.version}</span>
      </a>
    )
  }

  return (
    <div className=\"grid grid-cols-1 sm:grid-cols-3 gap-3\">
      {PLATFORMS.map((p) => {
        const Icon = p.icon
        const isActive = p.id === chosen
        const isDetected = p.id === detected
        return (
          <button
            key={p.id}
            onClick={() => setChosen(p.id)}
            className={cn(
              "group flex flex-col items-start gap-1 p-4 rounded-lg border text-left transition-all duration-150 active:scale-[0.98]',
              isActive
                ? 'border-accent/30 bg-accent/5'
                : "border-zinc-800 bg-zinc-900/60 hover:border-zinc-700'
            )}
          >
            <div className=\"flex items-center justify-between w-full\">
              <Icon
                size={18}
                strokeWidth={1.5}
                className={isActive ? "text-accent' : "text-zinc-500 group-hover:text-zinc-300'}
              />
              {isDetected && (
                <span className=\"text-[10px] text-accent font-mono uppercase tracking-wider\">
                  detected
                </span>
              )}
            </div>
            <span className={cn("font-semibold text-sm', isActive ? 'text-zinc-100' : 'text-zinc-400')}>
              {p.label}
            </span>
            <span className="text-xs text-zinc-600">{p.sub}</span>
            <span className="text-xs text-zinc-700 font-mono mt-1">
              {p.version} &middot; {p.size}
            </span>
          </button>
        )
      })}
    </div>
  )
}
