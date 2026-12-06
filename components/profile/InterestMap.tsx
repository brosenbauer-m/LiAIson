'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useReducedMotion } from 'framer-motion'
import { openContextMenu } from '@/components/ui/ContextMenu'

// "What Matters to {name}" under the profile and chat on a LiAIson page (owner
// decisions 2026-10-27; /api/interests/[username]). A wheel of topics in one
// row (owner request 2026-12-05): the middle one is biggest and they get
// smaller towards the sides; spin it with the mouse wheel, a swipe or by
// tapping a topic. Darker = matters more to them. Opens by itself when the page opens: a
// kept map is free, otherwise it is made at once and paid by the viewer like a
// message. Can be folded away (remembered on this device); while folded,
// nothing is loaded or made. Ambivert and up only. Tapping a bubble puts a
// question into the chat box (not sent). Signed-out visitors get a greyed box
// and no topics at all.

type Topic = { label: string; score: number }
type State =
  | { kind: 'loading' }
  | { kind: 'working' }
  | { kind: 'locked' }
  | { kind: 'empty' }
  | { kind: 'map'; topics: Topic[] }
  | { kind: 'error'; text: string }

const OPEN_KEY = 'liaison:interest-map-open'

export default function InterestMap({ username, firstName, signedIn }: { username: string; firstName: string; signedIn: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  const reduceMotion = useReducedMotion()
  const [open, setOpen] = useState(true)
  // Wheel position: which topic is in the middle (can be in between while spinning).
  const [pos, setPos] = useState(0)
  const posRef = useRef(0)
  const velocity = useRef(0)
  const anim = useRef(0)
  const drag = useRef<{ x: number; pos: number; moved: boolean; last: number; lastT: number } | null>(null)
  const [state, setState] = useState<State>({ kind: 'loading' })

  // The folded/open choice is remembered on this device.
  useEffect(() => {
    let saved: string | null = null
    try { saved = localStorage.getItem(OPEN_KEY) } catch { /* private mode */ }
    if (saved === '0') {
      const t = setTimeout(() => setOpen(false), 0)
      return () => clearTimeout(t)
    }
  }, [])

  const toggle = () => {
    setOpen(o => {
      try { localStorage.setItem(OPEN_KEY, o ? '0' : '1') } catch { /* private mode */ }
      return !o
    })
  }

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const ro = new ResizeObserver(entries => setWidth(Math.round(entries[0]?.contentRect.width ?? 0)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [open])

  // Loads by itself while open: a kept map, or a new one made right away.
  const loaded = state.kind === 'map' || state.kind === 'locked' || state.kind === 'empty'
  useEffect(() => {
    if (!signedIn || !open || loaded) return
    let cancelled = false
    const url = `/api/interests/${encodeURIComponent(username)}`
    const run = async () => {
      const res = await fetch(url, { cache: 'no-store' }).catch(() => null)
      if (cancelled) return
      if (res?.status === 403) {
        const d = await res.json().catch(() => ({}))
        setState(d.locked ? { kind: 'locked' } : { kind: 'empty' })
        return
      }
      const d = res?.ok ? ((await res.json().catch(() => null)) as { topics: Topic[] | null; empty: boolean } | null) : null
      if (cancelled) return
      if (!d) { setState({ kind: 'error', text: 'This is not available right now.' }); return }
      if (d.empty || (d.topics && d.topics.length === 0)) { setState({ kind: 'empty' }); return }
      if (d.topics) { setState({ kind: 'map', topics: d.topics }); return }
      setState({ kind: 'working' })
      const made = await fetch(url, { method: 'POST' }).catch(() => null)
      const body = made ? await made.json().catch(() => ({})) : {}
      if (cancelled) return
      if (!made?.ok) { setState({ kind: 'error', text: body.error ?? 'This is not available right now.' }); return }
      setState(body.topics?.length ? { kind: 'map', topics: body.topics } : { kind: 'empty' })
      window.dispatchEvent(new Event('liaison:usage-changed'))
    }
    void run()
    return () => { cancelled = true }
  }, [signedIn, open, loaded, username])

  // How many topics the wheel shows (owner request 2026-12-06, like the
  // Similarities Chart slider): by default the ones that matter (score 2+),
  // the biggest first; the slider shows fewer or all of them.
  const all = state.kind === 'map' ? state.topics : []
  const ranked = [...all].sort((a, b) => b.score - a.score)
  const defaultCount = Math.max(Math.min(3, ranked.length), ranked.filter(t => t.score >= 2).length)
  const [countChoice, setCountChoice] = useState<{ for: Topic[]; count: number } | null>(null)
  const shownCount = countChoice && countChoice.for === all ? countChoice.count : defaultCount
  const topics = ranked.slice(0, shownCount)
  const count = topics.length
  const maxScore = Math.max(1, ...topics.map(t => t.score))
  // With four or more topics the wheel goes round and round; with fewer it
  // just stops at the ends.
  const loops = count >= 4
  const clamp = useCallback((p: number) => (loops ? p : Math.max(-0.4, Math.min(Math.max(1, count) - 0.6, p))), [loops, count])
  // Where a topic sits relative to the middle, the short way round.
  const offset = (i: number, p: number) => {
    let d = i - p
    if (loops) { d = ((d % count) + count) % count; if (d > count / 2) d -= count }
    return d
  }

  // Spacing between topics and the biggest size, from the width.
  const step = Math.max(76, Math.min(128, width / 5.2))
  const big = Math.max(56, Math.min(104, width / 6.2))
  const H = Math.round(big * 1.35)

  const setPosition = useCallback((p: number) => {
    posRef.current = p
    setPos(p)
  }, [])

  // Glides to the nearest topic (or keeps the momentum of a flick first).
  const glide = useCallback(() => {
    cancelAnimationFrame(anim.current)
    const tick = () => {
      let p = posRef.current
      let v = velocity.current
      if (Math.abs(v) > 0.002) {
        p += v
        v *= 0.92
      } else {
        v = 0
        const target = Math.round(p)
        const d = target - p
        if (Math.abs(d) < 0.002) { setPosition(target); return }
        p += d * 0.18
      }
      velocity.current = v
      setPosition(clamp(p))
      anim.current = requestAnimationFrame(tick)
    }
    anim.current = requestAnimationFrame(tick)
  }, [setPosition, clamp])

  useEffect(() => () => cancelAnimationFrame(anim.current), [])

  const spinTo = (i: number) => {
    velocity.current = 0
    cancelAnimationFrame(anim.current)
    const from = posRef.current
    const to = from + offset(i, from)
    let start = -1
    const dur = reduceMotion ? 0 : 420
    const tick = (now: number) => {
      if (start < 0) start = now
      const t = dur ? Math.min(1, (now - start) / dur) : 1
      const e = 1 - Math.pow(1 - t, 3)
      setPosition(from + (to - from) * e)
      if (t < 1) anim.current = requestAnimationFrame(tick)
    }
    anim.current = requestAnimationFrame(tick)
  }

  const onWheel = (e: React.WheelEvent) => {
    if (count < 2) return
    e.preventDefault()
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
    cancelAnimationFrame(anim.current)
    velocity.current = 0
    setPosition(clamp(posRef.current + delta / (step * 1.4)))
    clearTimeout((onWheel as unknown as { t?: number }).t)
    ;(onWheel as unknown as { t?: number }).t = window.setTimeout(glide, 90)
  }

  const onPointerDown = (e: React.PointerEvent) => {
    if (count < 2) return
    cancelAnimationFrame(anim.current)
    velocity.current = 0
    drag.current = { x: e.clientX, pos: posRef.current, moved: false, last: e.clientX, lastT: performance.now() }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 4) d.moved = true
    const now = performance.now()
    const dt = Math.max(1, now - d.lastT)
    velocity.current = -((e.clientX - d.last) / dt) * (16 / step)
    d.last = e.clientX
    d.lastT = now
    setPosition(clamp(d.pos - dx / step))
  }
  const onPointerUp = () => {
    if (!drag.current) return
    const moved = drag.current.moved
    drag.current = null
    if (!moved) velocity.current = 0
    glide()
  }

  const ask = (topic: string) => {
    window.dispatchEvent(new CustomEvent('liaison:prefill-chat', { detail: `Tell me more about ${firstName}'s interest in ${topic}.` }))
  }
  const tap = (i: number, label: string) => {
    if (drag.current?.moved) return
    if (Math.abs(offset(i, posRef.current)) < 0.5) ask(label)
    else spinTo(i)
  }

  if (!signedIn) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-surface/60 px-4 py-6 text-center text-sm text-text-muted">
        <Link href="/signup" className="hover:text-text-secondary">Sign up to see what matters to {firstName}.</Link>
      </div>
    )
  }

  return (
    <section aria-label={`What Matters to ${firstName}`}>
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className="mx-auto flex items-center gap-3 rounded-full px-4 py-1.5 text-sm font-semibold text-text-secondary hover:text-text-primary"
      >
        What Matters to {firstName}
        <span className="w-6 h-6 rounded-full border border-border flex items-center justify-center text-base leading-none" aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div ref={wrapRef} className="relative mt-2 w-full">
          {state.kind === 'map' && width > 0 && (
            <div
              className="relative w-full overflow-hidden select-none cursor-grab active:cursor-grabbing"
              style={{ height: H, touchAction: 'pan-y' }}
              onWheel={onWheel}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              role="listbox"
              aria-label="Topics"
            >
              {topics.map((t, i) => {
                const d = offset(i, pos) // distance from the middle, in topics
                if (Math.abs(d) > width / step / 2 + 1) return null
                // Biggest in the middle, smaller and lower-contrast towards the sides.
                const size = big * Math.max(0.42, 1 - Math.abs(d) * 0.22)
                const x = width / 2 + d * step
                const share = t.score / maxScore
                const tone = share > 0.8 ? 'bg-accent text-white border-accent' : share > 0.5 ? 'bg-[#8C6A52] text-white border-[#8C6A52]' : 'bg-accent-tint text-text-primary border-accent/20'
                const longest = Math.max(...t.label.split(' ').map(w => w.length))
                const inMiddle = Math.abs(d) < 0.5
                return (
                  <button
                    key={t.label}
                    type="button"
                    role="option"
                    aria-selected={inMiddle}
                    onClick={() => tap(i, t.label)}
                    onContextMenu={e => openContextMenu(e, [{ heading: t.label }, { label: 'Ask About This', onSelect: () => ask(t.label) }])}
                    title={inMiddle ? `Ask about ${t.label}` : t.label}
                    className={`absolute top-1/2 rounded-full border font-medium leading-tight px-1 flex items-center justify-center text-center shadow-[0_2px_8px_rgba(43,30,22,0.1)] ${tone}`}
                    style={{
                      left: x - size / 2,
                      marginTop: -size / 2,
                      width: size,
                      height: size,
                      opacity: Math.max(0.35, 1 - Math.abs(d) * 0.2),
                      zIndex: 20 - Math.round(Math.abs(d)),
                      fontSize: Math.max(8, Math.min(14, (size - 16) / (longest * 0.64))),
                    }}
                  >
                    {t.label}
                  </button>
                )
              })}
            </div>
          )}
          {(state.kind === 'loading' || state.kind === 'working') && (
            <p className="py-6 text-center text-sm text-text-muted animate-pulse">{state.kind === 'working' ? `Finding what matters to ${firstName}…` : ''}</p>
          )}
          {state.kind === 'locked' && (
            <div className="mx-auto max-w-md rounded-2xl border border-dashed border-border bg-surface/60 px-4 py-5 text-center text-sm text-text-muted">
              <Link href="/settings#subscription" className="hover:text-text-secondary">See what matters to {firstName} from Ambivert up.</Link>
            </div>
          )}
          {state.kind === 'empty' && <p className="py-4 text-sm text-text-muted text-center">Nothing shared with you yet.</p>}
          {state.kind === 'error' && <p className="py-4 text-sm text-error text-center" role="alert">{state.text}</p>}
        </div>
      )}
      {open && state.kind === 'map' && ranked.length > 3 && (
        <div className="mt-3 mx-auto flex max-w-sm items-center gap-3 text-xs text-text-secondary">
          <span>Fewer</span>
          <input
            type="range"
            min={Math.min(3, ranked.length)}
            max={ranked.length}
            step={1}
            value={shownCount}
            onChange={e => { velocity.current = 0; cancelAnimationFrame(anim.current); setPosition(0); setCountChoice({ for: all, count: Number(e.target.value) }) }}
            aria-label="Topics shown"
            aria-valuetext={`${shownCount} of ${ranked.length} topics`}
            className="flex-1 accent-accent"
          />
          <span>More</span>
          <span className="tabular-nums text-text-muted w-12 text-right">{shownCount}/{ranked.length}</span>
        </div>
      )}
      {open && state.kind === 'map' && <p className="mt-1 text-[11px] text-text-muted text-center">Spin the wheel; tap the middle topic to ask about it.</p>}
    </section>
  )
}
