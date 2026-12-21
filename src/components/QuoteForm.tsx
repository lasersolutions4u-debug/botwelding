import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { trackEvent } from '../lib/analytics'

type FieldErrors = Partial<Record<'name' | 'email' | 'product' | 'message', string>>

export function QuoteForm({
  defaultProduct = '',
  compact = false,
}: {
  defaultProduct?: string
  compact?: boolean
}) {
  const navigate = useNavigate()
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const payload = {
      name: String(data.get('name') || '').trim(),
      company: String(data.get('company') || '').trim(),
      email: String(data.get('email') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      country: String(data.get('country') || '').trim(),
      product: String(data.get('product') || '').trim(),
      material: String(data.get('material') || '').trim(),
      message: String(data.get('message') || '').trim(),
      website: String(data.get('website') || '').trim(),
    }

    const nextErrors: FieldErrors = {}
    if (payload.name.length < 2) nextErrors.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) nextErrors.email = 'Please enter a valid email.'
    if (!payload.product) nextErrors.product = 'Please select a product interest.'
    if (payload.message.length < 10) nextErrors.message = 'Please add a short message (at least 10 characters).'
    setErrors(nextErrors)
    setFormError('')
    if (Object.keys(nextErrors).length) return

    if (payload.website) {
      navigate('/thank-you')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (!res.ok || !body.ok) {
        setStatus('error')
        setFormError(body.error || 'Could not send right now. Please email or WhatsApp us directly.')
        return
      }
      trackEvent('generate_lead', { method: 'contact_form', product: payload.product })
      navigate('/thank-you')
    } catch {
      setStatus('error')
      setFormError('Could not send right now. Please email or WhatsApp us directly.')
    }
  }

  return (
    <form className={`form${compact ? ' form-compact' : ''}`} onSubmit={onSubmit} noValidate>
      <label>
        Name
        <input name="name" autoComplete="name" required placeholder="Your name" />
        {errors.name ? <span className="form-error">{errors.name}</span> : null}
      </label>
      <label>
        Company
        <input name="company" autoComplete="organization" />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required placeholder="Work email" />
        {errors.email ? <span className="form-error">{errors.email}</span> : null}
      </label>
      <label>
        Phone / WhatsApp
        <input name="phone" autoComplete="tel" />
      </label>
      <label>
        Country
        <input name="country" autoComplete="country-name" />
      </label>
      <label>
        Product interest
        <select name="product" defaultValue={defaultProduct} required>
          <option value="">Select a product</option>
          <option value="Collaborative welding robot">Collaborative welding robot</option>
          <option value="Teaching-free industrial welding robot">Teaching-free industrial welding robot</option>
          <option value="Air-cooled handheld laser welder">Air-cooled handheld laser welder</option>
          <option value="Water-cooled handheld laser welder">Water-cooled handheld laser welder</option>
          <option value="Not sure — need a recommendation">Not sure — need a recommendation</option>
        </select>
        {errors.product ? <span className="form-error">{errors.product}</span> : null}
      </label>
      <label>
        Material / thickness / joint
        <input name="material" placeholder="e.g. carbon steel, 8 mm, fillet weld" />
      </label>
      <label>
        Message
        <textarea name="message" required placeholder="Part size, joint, and what you want the station to do" />
        {errors.message ? <span className="form-error">{errors.message}</span> : null}
      </label>
      <label className="hp">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      {formError ? <p className="form-error">{formError}</p> : null}
      <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Request a quote'}
      </button>
    </form>
  )
}
