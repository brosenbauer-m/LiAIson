// The viewer's language (owner decision 2026-12-06: a Vault can be in any
// language; whoever asks gets answers, topics and summaries in theirs). Taken
// from the browser's Accept-Language header; English when unknown.

export function viewerLanguage(headers: Headers): string {
  const raw = headers.get('accept-language') ?? ''
  const first = raw.split(',')[0]?.trim().toLowerCase() ?? ''
  const tag = first.split(';')[0]?.split('-')[0] ?? ''
  return /^[a-z]{2,3}$/.test(tag) ? tag : 'en'
}

// "de" → "German" (for the prompts).
export function languageName(code: string): string {
  try {
    const name = new Intl.DisplayNames(['en'], { type: 'language' }).of(code)
    return name && name.toLowerCase() !== code.toLowerCase() ? name : 'English'
  } catch {
    return 'English'
  }
}
