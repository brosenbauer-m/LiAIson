import { reportIfOutOfCredits, AI_UNAVAILABLE_MESSAGE } from '@/lib/mistral/outage'
export const runtime = 'nodejs'

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { underLimit } from '@/lib/redis'
import { paidUsePause } from '@/lib/usage/gate'
import { makeQuestions, InspireError } from '@/lib/vault/inspire'

// Vault → Get Inspired / Echoes → Answer What People Ask: ten questions made
// from the owner's own Vault (and, for Echoes, what visitors asked). Paid by
// the owner per round like Optimize Text; the same pauses apply. Nothing is
// stored; the person writes the answers into their Vault themselves.
// POST { source: 'vault' | 'echoes' } → { questions }.

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Not signed in' }, { status: 401 })

  const body = (await request.json().catch(() => ({}))) as { source?: unknown }
  const source = body.source === 'echoes' ? 'echoes' : 'vault'

  if (!(await underLimit(`inspire:${user.id}`, 20, 3600))) {
    return NextResponse.json({ error: 'Please wait a little before asking for more questions.' }, { status: 429 })
  }
  const pause = await paidUsePause(user.id)
  if (pause) return NextResponse.json({ error: pause.error, paused: true }, { status: pause.status })

  try {
    const questions = await makeQuestions(user.id, source)
    return NextResponse.json({ questions }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (err) {
    if (err instanceof InspireError) return NextResponse.json({ error: err.message }, { status: err.status })
    if (await reportIfOutOfCredits(err, 'INSPIRE_ERROR')) return NextResponse.json({ error: AI_UNAVAILABLE_MESSAGE }, { status: 503 })
    console.error('INSPIRE_ERROR', err)
    return NextResponse.json({ error: 'The questions could not be made right now.' }, { status: 502 })
  }
}
