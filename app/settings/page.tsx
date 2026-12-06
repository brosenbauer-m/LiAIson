'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import ProfileSection from '@/components/settings/ProfileSection'
import PrivacySection from '@/components/settings/PrivacySection'
import TierSection from '@/components/settings/TierSection'
import SpendingLimitCard from '@/components/settings/SpendingLimitCard'
import PaymentMethodCard from '@/components/settings/PaymentMethodCard'
import CreditBalanceCard from '@/components/settings/CreditBalanceCard'
import RedeemCodeCard from '@/components/settings/RedeemCodeCard'
import MonthlyBillCard from '@/components/settings/MonthlyBillCard'
import PasswordForm from '@/components/settings/PasswordForm'

// Settings (profile merged in, owner decision 2026-10-10): Profile, Profile
// Privacy, Subscription (tier with usage, credits and limit; payment method;
// invoices), then signing out and deleting the account.

function SectionTitle({ id, children }: { id?: string; children: React.ReactNode }) {
  return <h2 id={id} className="font-display text-2xl text-text-primary scroll-mt-24">{children}</h2>
}

// Every part under a heading folds up (owner decision 2026-12-06): closed when
// the page opens, unless a link points at it (/settings#payment).
function Fold({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!id) return
    const check = () => {
      if (window.location.hash.replace('#', '') !== id) return
      setOpen(true)
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
    }
    check()
    window.addEventListener('hashchange', check)
    return () => window.removeEventListener('hashchange', check)
  }, [id])
  return (
    <div id={id} className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-soft">
      <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
        <span className="font-semibold text-text-primary">{title}</span>
        <span className={`h-6 w-6 flex-shrink-0 rounded-full border border-border flex items-center justify-center text-text-secondary transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true">
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 4.5 6 8.5l4-4" /></svg>
        </span>
      </button>
      {open && <div className="border-t border-border px-5 py-5 sm:px-6 sm:py-6 [&_h2]:sr-only [&>*>h3:first-child]:sr-only">{children}</div>}
    </div>
  )
}

export default function SettingsPage() {
  const router = useRouter()
  const supabase = createClient()
  const [showDelete, setShowDelete] = useState(false)
  const [deletePassword, setDeletePassword] = useState('')
  const [deleteError, setDeleteError] = useState('')
  const [deleting, setDeleting] = useState(false)

  const [exporting, setExporting] = useState(false)
  // Saves the JSON from /api/account/export as a file.
  const downloadData = async () => {
    setExporting(true)
    try {
      const res = await fetch('/api/account/export', { cache: 'no-store' })
      if (!res.ok) throw new Error('failed')
      const url = URL.createObjectURL(await res.blob())
      const a = document.createElement('a')
      a.href = url
      a.download = `liaison-data-${new Date().toISOString().slice(0, 10)}.json`
      a.click()
      URL.revokeObjectURL(url)
    } catch {
      alert('Could not prepare your data right now. Please try again later.')
    } finally {
      setExporting(false)
    }
  }

  const signOut = async (scope: 'local' | 'global' = 'local') => {
    await supabase.auth.signOut({ scope })
    router.push('/')
    router.refresh()
  }

  const deleteAccount = async () => {
    setDeleting(true)
    setDeleteError('')
    try {
      const response = await fetch('/api/account/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: deletePassword }),
      })
      if (!response.ok) {
        const result = await response.json().catch(() => null) as { error?: unknown } | null
        setDeleteError(typeof result?.error === 'string' ? result.error : 'Something went wrong. Please try again.')
        setDeleting(false)
        return
      }
      await supabase.auth.signOut({ scope: 'local' })
      router.push('/')
      router.refresh()
    } catch {
      setDeleteError('Something went wrong. Please try again.')
      setDeleting(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-12 space-y-10">
        <h1 className="text-4xl font-display font-medium tracking-tight text-text-primary">Settings</h1>

        <section className="space-y-3">
          <SectionTitle id="profile">Profile</SectionTitle>
          <Fold title="Name, Photo, Bio & Links"><ProfileSection /></Fold>
        </section>

        <section className="space-y-3">
          <SectionTitle id="privacy">Profile Privacy</SectionTitle>
          <Fold title="Who Can See What"><PrivacySection /></Fold>
        </section>

        <section className="space-y-3">
          <SectionTitle id="subscription">Subscription</SectionTitle>
          <Fold id="tier" title="Tier"><TierSection /></Fold>
          <Fold id="usage" title="Usage & Spending Limit"><SpendingLimitCard bare /></Fold>
          <Fold id="bill" title="Monthly Bill"><MonthlyBillCard bare /></Fold>
          <Fold id="credit" title="Credit Balance"><CreditBalanceCard bare /></Fold>
          <Fold id="code" title="Redeem a Code"><RedeemCodeCard /></Fold>
          <Fold id="payment" title="Payment Method"><PaymentMethodCard bare /></Fold>
        </section>

        <section className="space-y-3">
          <SectionTitle id="account">Account</SectionTitle>
          <Fold id="password" title="Password"><PasswordForm /></Fold>
          <Fold id="data" title="Your Data">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-text-secondary">Download everything stored about you as a file.</p>
              <button type="button" onClick={downloadData} disabled={exporting} className="px-4 py-2.5 border border-border hover:border-accent text-text-primary text-sm font-medium rounded-lg whitespace-nowrap disabled:opacity-50">
                {exporting ? 'Preparing…' : 'Download My Data'}
              </button>
            </div>
          </Fold>
          <Fold id="signout" title="Sign Out">
            <div className="flex flex-col sm:flex-row gap-3">
              <button type="button" onClick={() => signOut('local')} className="flex-1 py-3 border border-border hover:border-accent text-text-primary rounded-lg text-sm font-medium">Sign Out</button>
              <button type="button" onClick={() => signOut('global')} className="flex-1 py-3 border border-border hover:border-accent text-text-primary rounded-lg text-sm font-medium">Sign Out on All Devices</button>
            </div>
          </Fold>
          <Fold id="delete" title="Delete Account">
            <div className="space-y-4">
              <p className="text-sm text-text-secondary leading-relaxed">
                Permanently deletes your account, your Vault, your connections and everything else. This can&apos;t be undone.
              </p>
              {!showDelete ? (
                <button
                  type="button"
                  onClick={() => { setShowDelete(true); setDeleteError('') }}
                  className="py-2.5 px-5 border border-error/40 text-error hover:bg-error hover:text-white rounded-lg text-sm font-medium"
                >
                  Delete Account
                </button>
              ) : (
                <div className="space-y-3 rounded-xl border border-error/30 bg-error/5 p-4">
                  <input
                    type="password"
                    autoComplete="current-password"
                    value={deletePassword}
                    onChange={e => setDeletePassword(e.target.value)}
                    placeholder="Enter your password to confirm"
                    className="w-full bg-surface border border-border rounded-lg px-3 py-2.5 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-error/60"
                  />
                  {deleteError && <p className="text-sm text-error" role="alert">{deleteError}</p>}
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={deleteAccount}
                      disabled={!deletePassword || deleting}
                      className="py-2.5 px-5 bg-error text-white rounded-lg text-sm font-medium disabled:opacity-50"
                    >
                      {deleting ? 'Deleting…' : 'Permanently Delete My Account'}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setShowDelete(false); setDeletePassword(''); setDeleteError('') }}
                      disabled={deleting}
                      className="py-2.5 px-5 border border-border text-text-secondary rounded-lg text-sm font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </Fold>
        </section>
      </div>
    </div>
  )
}
