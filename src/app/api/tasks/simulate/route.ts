import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

function planSteps(prompt: string): string[] {
  const lower = prompt.toLowerCase()
  if (lower.includes('email') || lower.includes('mail')) {
    return [
      'Open Gmail or Mail app',
      'Locate relevant email thread or calendar event',
      'Extract recipient addresses and context',
      'Draft message body with appropriate tone',
      'Schedule or send email',
    ]
  }
  if (lower.includes('flight') || lower.includes('book') || lower.includes('travel')) {
    return [
      'Open Chrome, navigate to google.com/flights',
      'Enter route and date parameters',
      'Evaluate results by price and duration',
      'Select best-value itinerary',
      'Complete checkout form',
    ]
  }
  if (lower.includes('research') || lower.includes('summarize') || lower.includes('compare')) {
    return [
      'Identify relevant sources from web search',
      'Open and read top 5 results',
      'Extract key data points and quotes',
      'Structure findings into comparison table',
      'Save summary to clipboard or document',
    ]
  }
  return [
    'Analyze task requirements and open target app',
    'Navigate to relevant section or page',
    'Perform primary action sequence',
    'Verify outcome and capture result',
    'Return summary to user',
  ]
}

export async function POST(req: NextRequest) {
  const { prompt } = await req.json().catch(() => ({ prompt: "' }))

  if (!prompt?.trim()) {
    return NextResponse.json({ error: "prompt is required' }, { status: 400 })
  }

  // Try real backend first
  try {
    const backendUrl = process.env.BACKEND_URL ?? 'http://localhost:8080'
    const res = await fetch(`${backendUrl}/api/tasks/simulate`, {
      method: "POST',
      headers: { "Content-Type': "application/json' },
      body: JSON.stringify({ prompt }),
      signal: AbortSignal.timeout(10000),
    })
    if (res.ok) {
      const data = await res.json()
      return NextResponse.json(data)
    }
  } catch {
    // Fall through to mock
  }

  // Mock simulation
  await new Promise((r) => setTimeout(r, 900))
  const rawSteps = planSteps(prompt)
  const durationSec = 40 + Math.floor(Math.random() * 120)
  const mins = Math.floor(durationSec / 60)
  const secs = durationSec % 60

  return NextResponse.json({
    id: `sim-${Math.random().toString(36).slice(2, 8)}`,
    prompt,
    summary: `Task completed in ${mins}m ${secs.toString().padStart(2, "0')}s across ${rawSteps.length} steps. Output saved to clipboard.`,
    duration: `${mins}m ${secs.toString().padStart(2, '0')}s`,
    steps: rawSteps.map((label, i) => ({
      label,
      status: i < rawSteps.length - 1 ? 'done' : 'done',
    })),
  })
}

export async function GET() {
  return NextResponse.json({ tasks: [] })
}
