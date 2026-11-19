import { useId, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { contact, interestOptions, locations } from '../../data/site.ts'
import { submitEnquiry } from '../../lib/enquiry.ts'
import { NO_PREFERENCE, emptyEnquiry, validateEnquiry } from '../../lib/validateEnquiry.ts'
import type { EnquiryErrors, EnquiryField, EnquiryValues } from '../../lib/validateEnquiry.ts'
import { Button } from '../ui/Button.tsx'

type ContactFormProps = {
  initialInterest?: string
  initialLocation?: string
  propertySlug?: string
  propertyLabel?: string
}

type Status = 'idle' | 'submitting' | 'not_configured' | 'needs_activation' | 'success' | 'error'

const fieldOrder: EnquiryField[] = ['fullName', 'phone', 'email', 'interest', 'preferredLocation', 'message']

const locationOptions = [...locations.map((item) => ({ id: item.id, label: item.label })), { id: NO_PREFERENCE, label: 'No preference' }]

export function ContactForm({ initialInterest = '', initialLocation = '', propertySlug = '', propertyLabel = '' }: ContactFormProps) {
  const formId = useId()
  const [values, setValues] = useState<EnquiryValues>({
    ...emptyEnquiry,
    interest: initialInterest,
    preferredLocation: initialLocation,
    propertySlug,
  })
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [honey, setHoney] = useState('')
  const id = (field: EnquiryField) => `${formId}-${field}`

  function update(field: EnquiryField, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    setStatus('idle')
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateEnquiry(values)
    setErrors(nextErrors)
    const firstInvalid = fieldOrder.find((field) => nextErrors[field])
    if (firstInvalid) {
      document.getElementById(id(firstInvalid))?.focus()
      return
    }

    if (honey) {
      setStatus('success')
      setValues({ ...emptyEnquiry, propertySlug })
      return
    }

    setStatus('submitting')
    const result = await submitEnquiry({
      ...values,
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      message: values.message.trim(),
    })

    if (result.ok) {
      setStatus('success')
      setValues({ ...emptyEnquiry, propertySlug })
      return
    }
    setStatus(result.code === 'failed' ? 'error' : result.code)
  }

  const fieldProps = (field: EnquiryField) => ({
    id: id(field),
    className: 'field',
    value: values[field],
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `${id(field)}-error` : undefined,
  })

  return (
    <form onSubmit={onSubmit} noValidate>
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={honey}
        onChange={(event) => setHoney(event.target.value)}
        className="pointer-events-none absolute -left-[9999px] h-px w-px opacity-0"
      />
      {propertyLabel ? (
        <p className="mb-7 border-l-2 border-gold pl-4 text-sm text-charcoal/80">
          Enquiring about: <span className="text-navy">{propertyLabel}</span>
        </p>
      ) : null}

      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        <Field label="Full Name" htmlFor={id('fullName')} required error={errors.fullName}>
          <input {...fieldProps('fullName')} type="text" autoComplete="name" onChange={(event) => update('fullName', event.target.value)} />
        </Field>
        <Field label="Phone" htmlFor={id('phone')} required error={errors.phone}>
          <input {...fieldProps('phone')} type="tel" autoComplete="tel" inputMode="tel" onChange={(event) => update('phone', event.target.value)} />
        </Field>
        <Field label="Email" htmlFor={id('email')} required error={errors.email} className="sm:col-span-2">
          <input {...fieldProps('email')} type="email" autoComplete="email" onChange={(event) => update('email', event.target.value)} />
        </Field>
        <Field label="Interested In" htmlFor={id('interest')} required error={errors.interest}>
          <select {...fieldProps('interest')} onChange={(event) => update('interest', event.target.value)}>
            <option value="">Select</option>
            {interestOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Preferred Location" htmlFor={id('preferredLocation')} error={errors.preferredLocation}>
          <select {...fieldProps('preferredLocation')} onChange={(event) => update('preferredLocation', event.target.value)}>
            <option value="">Select</option>
            {locationOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Message" htmlFor={id('message')} error={errors.message} className="sm:col-span-2">
          <textarea {...fieldProps('message')} rows={4} onChange={(event) => update('message', event.target.value)} />
        </Field>
      </div>

      <div className="mt-9 flex flex-wrap items-center gap-5">
        <Button type="submit" arrow disabled={status === 'submitting'} aria-busy={status === 'submitting'}>
          {status === 'submitting' ? 'Sending…' : 'Submit Enquiry'}
        </Button>
        <p className="text-xs text-grey">
          Fields marked <span className="text-gold-ink">*</span> are required.
        </p>
      </div>

      <div className="mt-6" aria-live="polite">
        {status === 'not_configured' ? (
          <p className="border border-gold/50 bg-beige/40 px-5 py-4 text-sm leading-relaxed text-charcoal">
            Your details have not been sent. Online enquiries are not connected yet, so please visit the office at the address shown on this page.
          </p>
        ) : null}
        {status === 'needs_activation' ? (
          <p role="alert" className="border border-gold/50 bg-beige/40 px-5 py-4 text-sm leading-relaxed text-charcoal">
            Your enquiry is waiting on a one-time confirmation. Open {contact.email} and click Activate Form in the message from FormSubmit, including the spam folder, then submit again.
          </p>
        ) : null}
        {status === 'success' ? (
          <p className="border border-gold/50 bg-beige/40 px-5 py-4 text-sm leading-relaxed text-charcoal">
            Thank you. Your enquiry has been received and our team will be in touch.
          </p>
        ) : null}
        {status === 'error' ? (
          <p role="alert" className="border border-danger/40 px-5 py-4 text-sm leading-relaxed text-danger">
            Your enquiry could not be sent. Please try again in a moment.
          </p>
        ) : null}
      </div>
    </form>
  )
}

function Field({
  label,
  htmlFor,
  required,
  error,
  className = '',
  children,
}: {
  label: string
  htmlFor: string
  required?: boolean
  error?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="text-[10.5px] font-semibold tracking-[0.2em] text-navy/60 uppercase">
        {label}
        {required ? (
          <>
            <span aria-hidden="true" className="text-gold-ink"> *</span>
            <span className="sr-only"> (required)</span>
          </>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="mt-2 text-[13px] text-danger">
          {error}
        </p>
      ) : null}
    </div>
  )
}
