'use client'

import Link from 'next/link'
import { useEffect, useState, useCallback } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import VaultSectionCard from '@/components/vault/VaultSectionCard'
import AddSectionDialog from '@/components/vault/AddSectionDialog'
import InspireDialog, { type InspireAnswer } from '@/components/vault/InspireDialog'
import type { InspireSource } from '@/lib/vault/inspire'
import CirclesNote from '@/components/ui/CirclesNote'
import type { VaultSection } from '@/types'
import { circleChain, circleWhere, orderCircles, placementFields, placementLabel, placementOf, type CustomCircle, type Placement } from '@/lib/circles'
import { confirmLeave } from '@/lib/unsaved'

const countChars = (text: string | null | undefined) => Array.from(text ?? '').length

function limitMessage(limit: number): string {
  return `This doesn't fit in your Vault. Your plan allows up to ${limit.toLocaleString('en-GB')} characters in total. Shorten some text, or get more space with a higher plan.`
}


// 'all' = every section at once (owner 2026-10-27).
type Tab = Placement | 'all'

// Keeps the Discover search index up to date (only Outer Circle content of
// Public profiles is ever indexed). Fire and forget.
const refreshSearchIndex = () => {
  void fetch('/api/discover/index', { method: 'POST' }).catch(() => {})
}

export default function VaultPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const welcome = searchParams.get('welcome') === '1'

  const [sections, setSections] = useState<VaultSection[]>([])
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<Tab>('outer')
  const [showWelcome, setShowWelcome] = useState(welcome)
  const [userId, setUserId] = useState<string | null>(null)
  const [adding, setAdding] = useState(false)
  // The questionnaire (Get Inspired / from Echoes: /vault?inspire=echoes).
  const [inspire, setInspire] = useState<InspireSource | null>(searchParams.get('inspire') === 'echoes' ? 'echoes' : null)
  const [vaultLimit, setVaultLimit] = useState<number | null>(null)
  // Inner Circle only on plans with two circles (Ambivert / Extrovert).
  const [innerAllowed, setInnerAllowed] = useState(false)
  // Own circles (Social Butterfly), managed on the Connections page.
  const [customCircles, setCustomCircles] = useState<CustomCircle[]>([])
  const [limitHit, setLimitHit] = useState(false)

  const supabase = createClient()

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/login'); return }
      setUserId(user.id)

      // Loaded first: on a one-circle plan this also turns Inner Circle sections into drafts.
      const planRes = await fetch('/api/plan', { cache: 'no-store' }).catch(() => null)
      if (planRes?.ok) {
        const plan = await planRes.json() as { vaultLimit?: number; circles?: number }
        if (typeof plan.vaultLimit === 'number') setVaultLimit(plan.vaultLimit)
        setInnerAllowed(plan.circles === 2)
      }
      const circlesRes = await fetch('/api/circles', { cache: 'no-store' }).catch(() => null)
      if (circlesRes?.ok) {
        const data = await circlesRes.json() as { extraCircles: number; circles: CustomCircle[] }
        setCustomCircles(data.extraCircles > 0 ? orderCircles(data.circles.map(c => ({ id: c.id, name: c.name, parent_id: c.parent_id, in_inner: c.in_inner, isolated: c.isolated }))) : [])
      }

      const { data, error } = await supabase
        .from('vault_sections')
        .select('*')
        .eq('user_id', user.id)
        .order('domain', { ascending: true })

      if (error) {
        setErrorMessage("Couldn't load your Vault — please refresh")
        setLoading(false)
        return
      }
      setSections(data as VaultSection[] ?? [])


      setLoading(false)
    }
    load()
  }, [])

  const updateSection = useCallback(async (id: string, updates: Partial<VaultSection>) => {
    setErrorMessage(null)
    setLimitHit(false)
    const { data, error } = await supabase
      .from('vault_sections')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()

    if (error) {
      const limit = /VAULT_LIMIT:(\d+)/.exec(error.message ?? '')
      if (limit) {
        setLimitHit(true)
        setErrorMessage(limitMessage(Number(limit[1])))
      } else {
        setErrorMessage("Couldn't save this section — please try again")
      }
      throw error
    }

    if (data) {
      setSections(prev => prev.map(s => s.id === id ? { ...s, ...data } : s))
    }
    refreshSearchIndex()
  }, [supabase])

  const deleteSection = useCallback(async (id: string) => {
    setErrorMessage(null)
    const { error } = await supabase
      .from('vault_sections')
      .delete()
      .eq('id', id)

    if (error) {
      setErrorMessage("Couldn't delete this section — please try again")
      throw error
    }

    setSections(prev => prev.filter(section => section.id !== id))
  }, [supabase])

  const addSection = async (label: string, content = '', placement?: Placement): Promise<boolean> => {
    if (!userId) return false

    const { data, error } = await supabase
      .from('vault_sections')
      .insert({
        user_id: userId,
        domain: 'custom',
        is_professional: false,
        is_personal: false,
        // From the All tab a new section starts as a draft (visible to no one until placed).
        ...placementFields(placement ?? (activeTab === 'all' ? 'draft' : activeTab)),
        section_type: 'custom',
        label,
        content,
        source: 'manual',
      })
      .select()
      .single()

    if (error) {
      setErrorMessage("Couldn't add this section — please try again")
      return false
    }

    if (data) setSections(prev => [...prev, data as VaultSection])
    return true
  }

  // Questionnaire answers: added to the section they belong to, or as a new
  // draft section (several answers for the same new section are joined).
  const saveInspired = async (answers: InspireAnswer[]): Promise<number> => {
    let saved = 0
    const fresh = new Map<string, string[]>()
    for (const a of answers) {
      const target = sections.find(s => s.label.trim().toLowerCase() === a.section.trim().toLowerCase())
      if (target) {
        const content = target.content?.trim() ? `${target.content.trimEnd()}\n\n${a.text}` : a.text
        await updateSection(target.id, { content })
        target.content = content
        saved++
      } else {
        fresh.set(a.section, [...(fresh.get(a.section) ?? []), a.text])
      }
    }
    for (const [label, texts] of fresh) {
      if (await addSection(label, texts.join('\n\n'), 'draft')) saved += texts.length
    }
    if (saved) refreshSearchIndex()
    return saved
  }




  const totalChars = sections.reduce((n, s) => n + countChars(s.content), 0)
  const usedPct = vaultLimit ? Math.min(100, Math.round((totalChars / vaultLimit) * 100)) : 0

  // Introvert (one circle): no circle tabs or words at all; one list (drafts
  // are marked on their card).
  const noCircles = !innerAllowed && customCircles.length === 0 && !sections.some(s => s.circle === 'inner')
  // The Profile Bio is edited in Settings → Profile, not here.
  const filtered = sections.filter(section =>
    section.section_type !== 'profile_bio' && (noCircles || activeTab === 'all' || placementOf(section) === activeTab))

  // Circles whose sections the people of the selected circle also see (the
  // circles around it): their tabs are highlighted in a lighter brown.
  const nodes = new Map(customCircles.map(c => [c.id, { id: c.id, parent_id: c.parent_id ?? null, in_inner: !!c.in_inner, isolated: !!c.isolated }]))
  const included = new Set<Tab>()
  if (activeTab === 'inner') included.add('outer')
  if (activeTab !== 'all' && activeTab.startsWith('c:')) {
    const chain = circleChain(activeTab.slice(2), nodes)
    chain.slice(1).forEach(c => included.add(`c:${c.id}`))
    const root = chain[chain.length - 1]
    if (root?.in_inner) included.add('inner')
    if (root && !root.isolated) included.add('outer')
  }
  const tabs: Tab[] = [
    'all',
    'outer',
    ...(innerAllowed || sections.some(s => s.circle === 'inner') ? ['inner' as const] : []),
    ...customCircles.map(c => `c:${c.id}` as const),
    'draft',
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-text-secondary">Loading your Vault...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Welcome Modal */}
      {showWelcome && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
          <div className="bg-card border border-border rounded-2xl p-8 max-w-md w-full shadow-card">
            <div className="text-5xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold text-text-primary mb-3">Welcome to Your Vault!</h2>
            <p className="text-text-secondary text-base mb-6 leading-relaxed">
              This is where you feed your LiAIson. The more you add, the better it can represent you. Start with a few sections and build from there.
            </p>
            <button
              onClick={() => setShowWelcome(false)}
              className="w-full py-3 bg-accent hover:bg-accent-light text-white font-semibold rounded-lg transition-all shadow-soft"
            >
              Let&apos;s go! →
            </button>
          </div>
        </div>
      )}



      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-display font-medium tracking-tight text-text-primary">My Vault</h1>
          <p className="text-text-secondary text-lg mt-2">Your LiAIson only knows what you put here.</p>
        </div>

        {vaultLimit !== null && (
          <div className="mb-6 space-y-1.5">
            <div className="flex justify-between gap-4 text-xs text-text-secondary">
              <span>Vault space</span>
              <span className="tabular-nums">
                {totalChars.toLocaleString('en-GB')} of {vaultLimit.toLocaleString('en-GB')} characters used
              </span>
            </div>
            <div className="h-2 bg-surface rounded-full overflow-hidden" aria-hidden="true">
              <div className={`h-full ${usedPct >= 100 ? 'bg-error' : 'bg-accent'}`} style={{ width: `${usedPct}%` }} />
            </div>
            {usedPct >= 90 && (
              <p className="text-xs text-text-secondary">
                {totalChars > vaultLimit
                  ? 'Your Vault is over the limit of your plan. You can shorten text, but not add more.'
                  : 'Your Vault is almost full.'}{' '}
                <Link href="/settings#subscription" className="text-accent hover:underline">Get More Space With a Higher Tier</Link>
              </p>
            )}
          </div>
        )}

        {errorMessage && (
          <p role="alert" className="mb-5 rounded-lg border border-error/30 bg-error/10 px-4 py-3 text-sm text-error">
            {errorMessage}
            {limitHit && <> <Link href="/settings#subscription" className="underline font-medium">See Tiers</Link></>}
          </p>
        )}


        {/* Tabs: one per circle (not on Introvert) */}
        {!noCircles && <div className="flex flex-wrap gap-1 mb-3 bg-surface border border-border rounded-lg p-1 w-fit max-w-full shadow-soft">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={async () => { if (tab !== activeTab && await confirmLeave()) setActiveTab(tab) }}
              title={tab.startsWith('c:') ? circleWhere(customCircles.find(c => c.id === tab.slice(2)) ?? { id: '', name: '' }, customCircles) : undefined}
              aria-pressed={activeTab === tab}
              className={`px-6 py-2.5 rounded-md text-sm font-medium transition-all ${
                activeTab === tab
                  ? 'bg-accent text-white shadow-soft'
                  : included.has(tab)
                    ? 'bg-accent/15 text-accent'
                    : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {tab === 'all' ? 'All' : placementLabel(tab, customCircles)}
            </button>
          ))}
        </div>}
        {noCircles ? <CirclesNote className="mb-8" /> : <div className="mb-8" />}

        {/* The questionnaire (owner request 2026-12-06) */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl border border-accent/20 bg-accent-tint px-5 py-4">
          <div className="flex-1">
            <p className="font-medium text-text-primary">Not sure what to add?</p>
            <p className="text-sm text-text-secondary">Answer a few quick questions and your Vault fills itself.</p>
          </div>
          <button type="button" onClick={() => setInspire('vault')} className="rounded-full bg-accent hover:bg-accent-light px-5 py-2.5 text-sm font-medium text-white shadow-soft whitespace-nowrap">
            Get Inspired<span aria-hidden="true">*</span>
          </button>
        </div>

        {/* Sections */}
        <div className="space-y-5">
          {filtered.map(section => (
            <VaultSectionCard
              key={section.id}
              section={section}
              onUpdate={updateSection}
              onDelete={deleteSection}
              innerAllowed={innerAllowed}
              customCircles={customCircles}
              noCircles={noCircles}
              roomLeft={vaultLimit === null ? undefined : vaultLimit - (totalChars - countChars(section.content))}
            />
          ))}
        </div>

        {/* Add a section (dialog with suggested names) */}
        <button
          onClick={() => setAdding(true)}
          className="mt-6 w-full py-4 border-2 border-dashed border-border hover:border-accent hover:bg-accent-tint text-text-secondary hover:text-accent rounded-xl text-sm font-medium transition-all"
        >
          + Add Section
        </button>
        {inspire && (
          <InspireDialog
            source={inspire}
            onSave={saveInspired}
            onClose={() => { setInspire(null); if (searchParams.get('inspire')) router.replace('/vault') }}
          />
        )}
        {adding && (
          <AddSectionDialog
            existing={sections.map(s => s.label)}
            onAdd={addSection}
            onClose={() => setAdding(false)}
          />
        )}
      </div>
    </div>
  )
}
