import { contact, interestOptions, locations } from '../data/site.ts'
import { getPropertyBySlug } from '../data/properties.ts'
import { NO_PREFERENCE } from './validateEnquiry.ts'
import type { EnquiryValues } from './validateEnquiry.ts'

export type EnquiryResult =
  | { ok: true }
  | { ok: false; code: 'not_configured' | 'needs_activation' | 'failed' }

function labelFor(id: string, options: readonly { id: string; label: string }[]) {
  return options.find((item) => item.id === id)?.label ?? id
}

/**
 * Each submission is emailed to the office address in site contact details.
 * The inbox must open FormSubmit's one-time activation message before mail is delivered.
 */
export async function submitEnquiry(payload: EnquiryValues): Promise<EnquiryResult> {
  const inbox = contact.email?.trim() ?? ''
  if (!inbox) return { ok: false, code: 'not_configured' }

  const property = payload.propertySlug ? getPropertyBySlug(payload.propertySlug) : undefined
  const location = !payload.preferredLocation || payload.preferredLocation === NO_PREFERENCE
    ? 'No preference'
    : labelFor(payload.preferredLocation, locations)

  const body: Record<string, string> = {
    Name: payload.fullName,
    Phone: payload.phone,
    Email: payload.email,
    'Interested in': labelFor(payload.interest, interestOptions),
    'Preferred location': location,
    Message: payload.message || '—',
    _subject: `Website enquiry from ${payload.fullName}`,
    _template: 'table',
    _captcha: 'false',
    _replyto: payload.email,
  }
  if (property) body.Property = `${property.name}, ${property.place}`

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(inbox)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    })
    const data = (await response.json().catch(() => null)) as { success?: boolean | string; message?: string } | null
    if (typeof data?.message === 'string' && /activat/i.test(data.message)) return { ok: false, code: 'needs_activation' }
    const sent = data?.success === true || data?.success === 'true'
    if (!response.ok || !sent) return { ok: false, code: 'failed' }
    return { ok: true }
  } catch {
    return { ok: false, code: 'failed' }
  }
}
