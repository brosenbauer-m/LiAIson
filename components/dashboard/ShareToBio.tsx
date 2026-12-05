'use client'

import { useState } from 'react'

// Under "Your Link" on the dashboard (owner request 2026-12-05): put the
// LiAIson link in a social media bio. Apps can't be told to edit a bio, so a
// button copies the link and opens that network's profile settings, where it
// can be pasted.
const NETWORKS = [
  { name: 'Instagram', href: 'https://www.instagram.com/accounts/edit/' },
  { name: 'TikTok', href: 'https://www.tiktok.com/setting' },
  { name: 'X', href: 'https://x.com/settings/profile' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/me/' },
  { name: 'Threads', href: 'https://www.threads.net/settings/account' },
]

export default function ShareToBio({ url }: { url: string }) {
  const [copied, setCopied] = useState<string | null>(null)
  const go = async (n: (typeof NETWORKS)[number]) => {
    try { await navigator.clipboard.writeText(url) } catch { /* the link is visible to copy by hand */ }
    setCopied(n.name)
    window.setTimeout(() => setCopied(null), 4000)
    window.open(n.href, '_blank', 'noopener')
  }
  return (
    <div className="mt-4 border-t border-border pt-4">
      <p className="text-sm text-text-secondary">
        Put your LiAIson in your bios, so people can get to know you before they even message. Press a network: the link is copied and its profile settings open — paste it into the bio.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {NETWORKS.map(n => (
          <button key={n.name} type="button" onClick={() => go(n)} className="rounded-full border border-border px-3.5 py-1.5 text-sm font-medium text-text-secondary hover:text-text-primary hover:border-accent">
            {n.name}
          </button>
        ))}
      </div>
      {copied && <p className="mt-2 text-xs text-success" role="status">Link copied — paste it into your {copied} bio.</p>}
    </div>
  )
}
