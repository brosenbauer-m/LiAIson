'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { formatMoney, type Currency } from '@/lib/currency'

// Header: this month's usage, always visible when signed in (not on the home
// page). The ring fills towards the spending limit (plus any credit); the
// amount is in the person's display currency. Pressing it opens a small box
// with the details and every limit of the tier (owner request 2026-12-06),
// like in Settings. Refreshes
// after a message ('liaison:usage-changed') and every few minutes.

type Usage = {
  messages: number
  costCents: number
  limitCents: number
  creditCents: number
  paused: boolean
  pauseReason: 'limit' | 'credit' | null
  inTrial: boolean
  sponsoredUntil: string | null
  exempt: boolean
  periodEnd: string
  currency: Currency
  rate: number
}

type Plan = {
  plan: string
  vaultChars: number
  vaultLimit: number
  extraCircles: number
  customCircles: number
  searches: { used: number; quota: number } | null
  similarities: { used: number; quota: number } | null
  trialMessages: { used: number; quota: number } | null
}

const PLAN_NAMES: Record<string, string> = { introvert: 'Introvert', ambivert: 'Ambivert', extrovert: 'Extrovert', butterfly: 'Social Butterfly' }
const day = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

function Bar({ label, used, limit, unit }: { label: string; used: number; limit: number; unit?: string }) {
  const pct = Math.min(100, Math.round((used / Math.max(1, limit)) * 100))
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-xs">
        <span className="text-text-secondary">{label}</span>
        <span className="tabular-nums text-text-primary">{used.toLocaleString('en-GB')} / {limit.toLocaleString('en-GB')}{unit ? ` ${unit}` : ''}</span>
      </div>
      <div className="mt-1 h-1.5 w-full rounded-full bg-border overflow-hidden" aria-hidden="true">
        <div className={`h-full rounded-full ${pct >= 100 ? 'bg-error' : 'bg-accent'}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

export default function UsageIndicator() {
  const [usage, setUsage] = useState<Usage | null>(null)
  const [plan, setPlan] = useState<Plan | null>(null)
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const load = useCallback(() => {
    fetch('/api/usage', { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : null))
      .then((u: Usage | null) => { if (u) setUsage(u) })
      .catch(() => {})
  }, [])

  useEffect(() => {
    const t = setTimeout(load, 0)
    const every = setInterval(load, 5 * 60 * 1000)
    window.addEventListener('liaison:usage-changed', load)
    return () => { clearTimeout(t); clearInterval(every); window.removeEventListener('liaison:usage-changed', load) }
  }, [load])

  // The tier's limits, fetched when the box opens.
  useEffect(() => {
    if (!open) return
    fetch('/api/plan', { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : null))
      .then((p: Plan | null) => { if (p) setPlan(p) })
      .catch(() => {})
  }, [open])

  // Closes on a tap elsewhere or Escape.
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey) }
  }, [open])

  if (!usage) return null
  const money = (cents: number) => formatMoney(cents / 100, usage.currency, usage.rate)
  const cap = usage.limitCents + usage.creditCents
  const pct = cap > 0 ? Math.min(1, usage.costCents / cap) : 0
  const amount = money(usage.costCents)
  const r = 7
  const c = 2 * Math.PI * r
  const title = cap > 0 ? `${amount} used this month of ${money(usage.limitCents)} limit${usage.creditCents > 0 ? ` + ${money(usage.creditCents)} credit` : ''}` : `${amount} used this month`

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        title={title}
        aria-label={title}
        aria-expanded={open}
        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium tabular-nums whitespace-nowrap ${
          usage.paused ? 'border-error/40 text-error' : 'border-border text-text-secondary hover:text-text-primary hover:border-accent/50'
        }`}
      >
        {cap > 0 && (
          <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true" className="-rotate-90">
            <circle cx="9" cy="9" r={r} fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2.2" />
            <circle cx="9" cy="9" r={r} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} className={usage.paused ? '' : 'text-accent'} />
          </svg>
        )}
        {amount}
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 z-50 w-80 max-w-[calc(100vw-2rem)] max-h-[80vh] overflow-y-auto rounded-2xl border border-border bg-surface p-4 shadow-card animate-message-in text-sm" role="dialog" aria-label="Usage this month">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-text-secondary">Used this month</span>
            <span className="font-semibold text-text-primary tabular-nums">{amount}</span>
          </div>
          <div className="mt-1 flex items-baseline justify-between gap-3">
            <span className="text-text-secondary">Messages sent</span>
            <span className="text-text-primary tabular-nums">{usage.messages}</span>
          </div>
          <div className="mt-1 flex items-baseline justify-between gap-3">
            <span className="text-text-secondary">Spending limit</span>
            <span className="text-text-primary tabular-nums">{money(usage.limitCents)}</span>
          </div>
          {usage.creditCents > 0 && (
            <div className="mt-1 flex items-baseline justify-between gap-3">
              <span className="text-text-secondary">Credit</span>
              <span className="text-text-primary tabular-nums">{money(usage.creditCents)}</span>
            </div>
          )}
          {cap > 0 && (
            <div className="mt-3 h-1.5 w-full rounded-full bg-border overflow-hidden" aria-hidden="true">
              <div className={`h-full rounded-full ${usage.paused ? 'bg-error' : 'bg-accent'}`} style={{ width: `${Math.round(pct * 100)}%` }} />
            </div>
          )}
          {plan && (
            <div className="mt-4 space-y-2.5 border-t border-border pt-3">
              <p className="text-xs font-semibold text-text-primary">{PLAN_NAMES[plan.plan] ?? plan.plan} limits</p>
              <Bar label="Vault" used={plan.vaultChars} limit={plan.vaultLimit} unit="characters" />
              {plan.searches && plan.searches.quota > 0 && <Bar label="Searches by description this month" used={plan.searches.used} limit={plan.searches.quota} />}
              {plan.similarities && plan.similarities.quota > 0 && <Bar label="Similarity checks this month" used={plan.similarities.used} limit={plan.similarities.quota} />}
              {plan.extraCircles > 0 && <Bar label="Own circles" used={plan.customCircles} limit={plan.extraCircles} />}
              {plan.trialMessages && <Bar label="Free messages today" used={plan.trialMessages.used} limit={plan.trialMessages.quota} />}
            </div>
          )}
          <p className="mt-3 text-xs text-text-muted leading-relaxed">
            {usage.paused
              ? usage.pauseReason === 'credit' ? 'Your event credit is used up. Add a payment method in Settings to keep going.' : "You've reached your limit for this month. Raise it in Settings or add credit."
              : usage.exempt ? 'Your account is never billed.'
              : usage.sponsoredUntil ? `Paid from your event credit until ${day(usage.sponsoredUntil)}.`
              : usage.inTrial ? 'Free month: nothing is charged for now.'
              : `Counts again from ${day(usage.periodEnd)}.`}
          </p>
          <Link href="/settings#subscription" onClick={() => setOpen(false)} className="mt-3 inline-block text-xs font-medium text-accent hover:underline">Open Settings</Link>
        </div>
      )}
    </div>
  )
}
