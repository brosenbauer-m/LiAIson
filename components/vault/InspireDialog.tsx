'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useMounted } from '@/lib/useMounted'
import type { InspireQuestion, InspireSource } from '@/lib/vault/inspire'

// The Vault questionnaire (owner decision 2026-12-06): ten questions, one
// screen each, like dating-profile prompts. Answers are free text and can be
// skipped. At the end every answer goes into the Vault: into the section it
// belongs to, or as a new draft section (so it can be looked over first).

export type InspireAnswer = { section: string; existing: boolean; text: string }

export default function InspireDialog({
  source,
  onSave,
  onClose,
}: {
  source: InspireSource
  // Writes the answers into the Vault; resolves with how many were saved.
  onSave: (answers: InspireAnswer[]) => Promise<number>
  onClose: () => void
}) {
  // Rendered on the body only once mounted (the server renders nothing here).
  const mounted = useMounted()
  const [questions, setQuestions] = useState<InspireQuestion[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState<number | null>(null)
  const boxRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    let cancelled = false
    fetch('/api/vault/inspire', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ source }) })
      .then(async res => {
        const d = await res.json().catch(() => ({}))
        if (cancelled) return
        if (!res.ok) { setError(d.error ?? 'The questions could not be made right now.'); return }
        setQuestions(d.questions)
        window.dispatchEvent(new Event('liaison:usage-changed'))
      })
      .catch(() => { if (!cancelled) setError('The questions could not be made right now.') })
    return () => { cancelled = true }
  }, [source])

  useEffect(() => { boxRef.current?.focus() }, [index, questions])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const total = questions?.length ?? 0
  const current = questions?.[index]
  const answered = questions ? questions.map((q, i) => ({ q, text: (answers[i] ?? '').trim() })).filter(a => a.text) : []

  const finish = async () => {
    setSaving(true)
    setError(null)
    try {
      const n = await onSave(answered.map(a => ({ section: a.q.section, existing: a.q.existing, text: a.text })))
      setSaved(n)
    } catch {
      setError('Your answers could not be saved. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const next = () => { if (index + 1 < total) setIndex(index + 1); else void finish() }

  // On the body, so no page animation can trap it inside the page.
  if (!mounted) return null
  return createPortal(
    <div className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center bg-text-primary/30 p-0 sm:p-4" role="dialog" aria-modal="true" aria-labelledby="inspire-title" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-card border border-border shadow-card p-6 sm:p-8 space-y-5 animate-message-in max-h-[92dvh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="inspire-title" className="font-display text-2xl text-text-primary">{source === 'echoes' ? 'Answer What People Ask' : 'Get Inspired'}</h2>
            <p className="text-sm text-text-secondary mt-1">
              {saved !== null ? 'Done.' : questions ? `Question ${index + 1} of ${total} · skip any you like` : 'Thinking of questions for you…'}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="h-8 w-8 flex-shrink-0 rounded-full border border-border text-text-secondary hover:text-text-primary hover:border-accent">×</button>
        </div>

        {questions && saved === null && (
          <div className="h-1.5 w-full rounded-full bg-border overflow-hidden" aria-hidden="true">
            <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${Math.round(((index + 1) / total) * 100)}%` }} />
          </div>
        )}

        {error && <p className="text-sm text-error" role="alert">{error}</p>}
        {!questions && !error && <p className="py-8 text-center text-sm text-text-muted animate-pulse">Looking at what your Vault already says…</p>}

        {current && saved === null && (
          <div className="space-y-3">
            <p className="text-lg font-medium text-text-primary leading-snug">{current.question}</p>
            <textarea
              ref={boxRef}
              value={answers[index] ?? ''}
              onChange={e => setAnswers(a => ({ ...a, [index]: e.target.value }))}
              rows={4}
              maxLength={1500}
              placeholder="Write it the way you'd tell a friend…"
              className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 resize-none"
            />
            <p className="text-xs text-text-muted">Goes into {current.existing ? <>your <b className="text-text-secondary">{current.section}</b> section</> : <>a new draft section <b className="text-text-secondary">{current.section}</b></>}.</p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {index > 0 && <button type="button" onClick={() => setIndex(index - 1)} className="rounded-full border border-border px-4 py-2 text-sm text-text-secondary hover:text-text-primary">Back</button>}
              <span className="ml-auto flex gap-2">
                <button type="button" onClick={next} disabled={saving} className="rounded-full border border-border px-4 py-2 text-sm text-text-secondary hover:text-text-primary disabled:opacity-50">Skip</button>
                <button type="button" onClick={next} disabled={saving || !(answers[index] ?? '').trim()} className="rounded-full bg-accent hover:bg-accent-light px-5 py-2 text-sm font-medium text-white shadow-soft disabled:opacity-50">
                  {saving ? 'Saving…' : index + 1 < total ? 'Next' : 'Add to Vault'}
                </button>
              </span>
            </div>
            {answered.length > 0 && index + 1 < total && (
              <button type="button" onClick={() => void finish()} disabled={saving} className="text-xs text-text-muted hover:text-accent">Stop here and add my {answered.length} {answered.length === 1 ? 'answer' : 'answers'} to the Vault</button>
            )}
          </div>
        )}

        {saved !== null && (
          <div className="space-y-4">
            <p className="text-sm text-text-secondary leading-relaxed">
              {saved === 0 ? 'Nothing was added.' : `${saved} ${saved === 1 ? 'answer is' : 'answers are'} in your Vault now. New sections are drafts: look them over, then place them in a circle so your LiAIson can use them.`}
            </p>
            <button type="button" onClick={onClose} className="rounded-full bg-accent hover:bg-accent-light px-5 py-2 text-sm font-medium text-white shadow-soft">Done</button>
          </div>
        )}
      </div>
    </div>,
    document.body
  )
}
