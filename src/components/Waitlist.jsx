import { useState } from 'react'
import content from '../content.js'

const STORAGE_KEY = 'paypick-waitlist-emails'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const copy = content.waitlist

function readWaitlist() {
  try {
    const savedEmails = window.localStorage.getItem(STORAGE_KEY)

    if (savedEmails === null) {
      return { emails: [], message: '', type: '' }
    }

    const parsedEmails = JSON.parse(savedEmails)

    if (!Array.isArray(parsedEmails) || !parsedEmails.every((email) => typeof email === 'string')) {
      return { emails: [], message: copy.loadError, type: 'error' }
    }

    return {
      emails: [...new Set(parsedEmails.map((email) => email.trim().toLowerCase()))],
      message: '',
      type: '',
    }
  } catch {
    return { emails: [], message: copy.loadError, type: 'error' }
  }
}

function Waitlist() {
  const [registration, setRegistration] = useState(readWaitlist)
  const [email, setEmail] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setRegistration((current) => ({
        ...current,
        message: copy.error,
        type: 'error',
      }))
      return
    }

    if (registration.emails.includes(normalizedEmail)) {
      setRegistration((current) => ({
        ...current,
        message: copy.duplicate,
        type: 'error',
      }))
      return
    }

    const emails = [...registration.emails, normalizedEmail]

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(emails))
      setRegistration({ emails, message: copy.done, type: 'success' })
      setEmail('')
    } catch {
      setRegistration((current) => ({
        ...current,
        message: copy.storageError,
        type: 'error',
      }))
    }
  }

  return (
    <section className="waitlist-section section-pad" id="waitlist">
      <div className="waitlist-panel">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2>{copy.title}</h2>
        <p className="waitlist-description">{copy.description}</p>
        <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="waitlist-email">{copy.emailLabel}</label>
          <div className="waitlist-input-row">
            <input
              id="waitlist-email"
              type="email"
              autoComplete="email"
              placeholder={copy.emailPlaceholder}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={registration.message === copy.error}
            />
            <button type="submit">{copy.submitButton}</button>
          </div>
        </form>
        {registration.message && (
          <p className={`waitlist-message ${registration.type}`} role="status" aria-live="polite">
            {registration.message}
          </p>
        )}
        <p className="waitlist-count">
          {copy.countLabel} <strong>{registration.emails.length}{copy.countUnit}</strong>
        </p>
      </div>
    </section>
  )
}

export default Waitlist
