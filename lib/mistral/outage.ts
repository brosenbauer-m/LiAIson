import { getRedis } from '@/lib/redis'
import { sendEmail, isEmailConfigured } from '@/lib/email/scaleway'

// Mistral moves to prepaid credits on 4 January 2027: when the balance is
// empty every AI call fails with an "out of credits" error. Then (owner
// decision 2026-12-06) people get one calm message, nobody is charged (usage
// is only logged after a call succeeds), and the owner is emailed — at most
// once an hour while it lasts — so credits can be added right away.

export const AI_UNAVAILABLE_MESSAGE = 'The AI is briefly unavailable. Please try again in a little while.'
const ALERT_TO = process.env.ALERT_EMAIL || 'contact@my-liaison.app'

// A Mistral error that means the prepaid balance is empty (or the account is
// otherwise blocked from paying): 402, or a body that says so.
export function isOutOfCredits(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false
  const e = err as { statusCode?: unknown; body?: unknown; message?: unknown }
  const text = `${typeof e.body === 'string' ? e.body : ''} ${typeof e.message === 'string' ? e.message : ''}`.toLowerCase()
  if (e.statusCode === 402) return true
  return /out of credits|insufficient[ _]credits|insufficient[ _]balance|no credits|prepaid/.test(text)
}

// True when the error was the empty balance; the owner is alerted (throttled).
export async function reportIfOutOfCredits(err: unknown, where: string): Promise<boolean> {
  if (!isOutOfCredits(err)) return false
  console.error('MISTRAL_OUT_OF_CREDITS', where)
  try {
    // One email an hour, whichever route hit it first.
    const r = getRedis()
    const n = await r.incr('mistral:credits-alert')
    if (n === 1) await r.expire('mistral:credits-alert', 3600)
    if (n !== 1 || !isEmailConfigured()) return true
    const when = new Date().toLocaleString('en-GB', { timeZone: 'Europe/Vienna' })
    await sendEmail({
      from: { email: 'noreply@my-liaison.app', name: 'LiAIson' },
      to: ALERT_TO,
      subject: 'LiAIson: Mistral credits are used up — AI features are paused',
      text: `Mistral refused an AI request at ${when} (Vienna time) because the prepaid balance is empty (first seen in: ${where}).\n\nEvery AI feature on the site (chat, voice, Similarity, search, the questionnaire) is paused until credits are added in the Mistral console. Turn on auto top-up there so this doesn't happen again.\n\nThis email is sent at most once an hour while it lasts.`,
      html: `<p>Mistral refused an AI request at ${when} (Vienna time) because the prepaid balance is empty (first seen in: ${where}).</p><p><b>Every AI feature on the site</b> (chat, voice, Similarity, search, the questionnaire) is paused until credits are added in the Mistral console. Turn on auto top-up there so this doesn't happen again.</p><p>This email is sent at most once an hour while it lasts.</p>`,
    })
  } catch (mailErr) {
    console.error('MISTRAL_OUT_OF_CREDITS_ALERT_ERROR', mailErr)
  }
  return true
}
