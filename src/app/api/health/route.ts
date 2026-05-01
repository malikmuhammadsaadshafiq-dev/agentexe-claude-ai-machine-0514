import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const backendUrl = process.env.BACKEND_URL ?? 'http://localhost:8080'
    const res = await fetch(`${backendUrl}/api/health`, {
      signal: AbortSignal.timeout(4000),
    })
    const data = await res.json()
    return NextResponse.json({ status: "ok', backend: data }, { status: 200 })
  } catch {
    return NextResponse.json(
      { status: "degraded', backend: null, error: 'Backend unreachable' },
      { status: 503 }
    )
  }
}
