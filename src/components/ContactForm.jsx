import React, { useState } from 'react'

const API_URL = 'https://vernanbackend.ezlab.in/api/contact-us/'

function validateEmail(email) {
  // simple regex for front-end validation
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [apiError, setApiError] = useState('')

  const onChange = (e) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }))
    setErrors((s) => ({ ...s, [e.target.name]: undefined }))
  }

  const validate = () => {
    const err = {}
    if (!form.name.trim()) err.name = 'Name is required'
    if (!form.email.trim()) err.email = 'Email is required'
    else if (!validateEmail(form.email)) err.email = 'Enter a valid email'
    if (!form.phone.trim()) err.phone = 'Phone is required'
    if (!form.message.trim()) err.message = 'Message is required'
    return err
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setApiError('')
    const err = validate()
    setErrors(err)
    if (Object.keys(err).length) return

    setStatus('loading')
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, phone: form.phone, message: form.message })
      })
      if (!res.ok) {
        const text = await res.text()
        throw new Error(`API error ${res.status}: ${text}`)
      }
      const data = await res.json()
      console.log('API response', data)
      setStatus('success')
      // show "Form Submitted" per requirement
      // keep form values but optionally reset after success
      setForm({ name: '', email: '', phone: '', message: '' })
    } catch (err) {
      console.error(err)
      setApiError(err.message || 'An error occurred')
      setStatus('error')
    }
  }

  return (
    <div className="card">
      <h3>Contact Us</h3>
      <form onSubmit={onSubmit} noValidate>
        <label>
          Name
          <input name="name" value={form.name} onChange={onChange} />
          {errors.name && <div className="field-error">{errors.name}</div>}
        </label>

        <label>
          Email
          <input name="email" value={form.email} onChange={onChange} />
          {errors.email && <div className="field-error">{errors.email}</div>}
        </label>

        <label>
          Phone
          <input name="phone" value={form.phone} onChange={onChange} />
          {errors.phone && <div className="field-error">{errors.phone}</div>}
        </label>

        <label>
          Message
          <textarea name="message" value={form.message} onChange={onChange} rows={4} />
          {errors.message && <div className="field-error">{errors.message}</div>}
        </label>

        <div className="form-actions">
          <button type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Sending...' : 'Send Message'}
          </button>
          <button type="button" className="btn-alt" onClick={() => setForm({ name: '', email: '', phone: '', message: '' })}>
            Reset
          </button>
        </div>

        {status === 'success' && <div className="form-success">Form Submitted</div>}
        {status === 'error' && <div className="form-error">{apiError || 'Failed to submit form'}</div>}
      </form>
    </div>
  )
}
