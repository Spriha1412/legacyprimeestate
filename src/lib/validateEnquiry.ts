import { interestOptions, locations } from '../data/site.ts'

export type EnquiryValues = {
  fullName: string
  phone: string
  email: string
  interest: string
  preferredLocation: string
  message: string
  propertySlug: string
}

export type EnquiryField = 'fullName' | 'phone' | 'email' | 'interest' | 'preferredLocation' | 'message'

export type EnquiryErrors = Partial<Record<EnquiryField, string>>

export const NO_PREFERENCE = 'no-preference'

export const emptyEnquiry: EnquiryValues = {
  fullName: '',
  phone: '',
  email: '',
  interest: '',
  preferredLocation: '',
  message: '',
  propertySlug: '',
}

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {}
  const name = values.fullName.trim()
  const email = values.email.trim()
  const phone = values.phone.trim()
  const message = values.message.trim()

  if (!/^[\p{L}][\p{L}\s.'-]{1,}$/u.test(name)) {
    errors.fullName = 'Please enter your full name.'
  }

  const digits = phone.replace(/\D/g, '')
  if (!/^[+\d][\d\s()-]*$/.test(phone) || digits.length < 10 || digits.length > 13) {
    errors.phone = 'Please enter a valid phone number of 10 to 13 digits.'
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!interestOptions.some((item) => item.id === values.interest)) {
    errors.interest = 'Please choose what you are interested in.'
  }

  const knownLocation = values.preferredLocation === NO_PREFERENCE || locations.some((item) => item.id === values.preferredLocation)
  if (values.preferredLocation && !knownLocation) {
    errors.preferredLocation = 'Please choose a location from the list.'
  }

  if (message.length > 1000) {
    errors.message = 'Please keep the message under 1000 characters.'
  } else if (message.length > 0 && message.length < 10) {
    errors.message = 'Please add a little more detail, or leave the message blank.'
  }

  return errors
}
