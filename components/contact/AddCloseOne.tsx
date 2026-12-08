'use client'

import React, { useState } from 'react'
import {
  Check,
  Loader2,
  Plus,
  ShieldCheck,
  Trash2,
  UserPlus,
} from 'lucide-react'
import { deleteNumber } from '@/lib/user'

interface CloseOnePhoneNumber {
  id: string
  phoneNumber: string
  name: string
  isVerified: boolean
  userId: string
  createdAt: Date
  updatedAt: Date
}

interface UserCloseOneData {
  id: string
  closeOnePhoneNumbers: CloseOnePhoneNumber[]
}

interface PageProps {
  initialData?: {
    success: boolean
    count?: number
    userCloseOne?: UserCloseOneData
  }
}

const MAX_CLOSE_ONES = 5

function digitsOnly(value: string) {
  return value.replace(/[^0-9]/g, '')
}

function isValidNumber(value: string) {
  return value.length >= 10 && value.length <= 15
}

function initial(name: string) {
  return name.trim().charAt(0).toUpperCase() || '?'
}

function withPlus(value: string) {
  return value.startsWith('+') ? value : `+${value}`
}

function friendlyError(message?: string) {
  if (!message) return 'Something went wrong. Please try again.'
  if (message === 'Unauthorized') return 'That code is wrong or has expired. Send a new one.'
  if (message === 'Already Verified') return 'That number is already confirmed.'
  return message
}

export default function AddCloseOne({ initialData }: PageProps) {
  const [phoneNumbers, setPhoneNumbers] = useState<CloseOnePhoneNumber[]>(
    initialData?.userCloseOne?.closeOnePhoneNumbers ?? [],
  )
  const [name, setName] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [verify, setVerify] = useState('')
  const [verifyingId, setVerifyingId] = useState<string | null>(null)
  const [removingId, setRemovingId] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [resendingId, setResendingId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const count = phoneNumbers.length
  const verifiedCount = phoneNumbers.filter((person) => person.isVerified).length
  const canAddMore = count < MAX_CLOSE_ONES
  const numberValid = isValidNumber(phoneNumber)
  const canSubmit = Boolean(name.trim()) && numberValid && !loading

  async function handleAdd(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!name.trim()) {
      setError('Add a name so you know who you are texting.')
      return
    }

    if (!numberValid) {
      setError('Enter a phone number with 10 to 15 digits, including the country code.')
      return
    }

    setLoading(true)
    setError('')
    setNotice('')

    try {
      const response = await fetch('/api/send-sms-closeOne', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to: phoneNumber, name: name.trim() }),
      })

      const data = await response.json().catch(() => null)

      if (!response.ok) {
        setError(friendlyError(data?.message))
        return
      }

      const existing = phoneNumbers.find((person) => person.phoneNumber === phoneNumber)
      const targetId = existing?.id ?? `pending-${Date.now()}`

      if (!existing) {
        setPhoneNumbers((current) => [
          ...current,
          {
            id: targetId,
            phoneNumber,
            name: name.trim(),
            isVerified: false,
            userId: initialData?.userCloseOne?.id ?? '',
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        ])
      }

      setVerifyingId(targetId)
      setVerify('')
      setPhoneNumber('')
      setName('')
      setNotice(`Code sent to +${phoneNumber}. Ask ${name.trim()} for it.`)
    } catch {
      setError('Could not send the code. Check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  async function handleVerify(phoneId: string) {
    const person = phoneNumbers.find((entry) => entry.id === phoneId)
    if (!person || verify.length !== 6) return

    setLoading(true)
    setError('')
    setNotice('')

    try {
      const response = await fetch('/api/verify-closeOne', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber: person.phoneNumber, code: verify }),
      })

      const data = await response.json().catch(() => null)

      if (!response.ok) {
        setError(friendlyError(data?.message))
        return
      }

      setPhoneNumbers((current) =>
        current.map((entry) => (entry.id === phoneId ? { ...entry, isVerified: true } : entry)),
      )
      setVerifyingId(null)
      setVerify('')
      setNotice(`${person.name}'s number is confirmed. They can receive alerts now.`)
    } catch {
      setError('Verification failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  async function handleResend(person: CloseOnePhoneNumber) {
    setResendingId(person.id)
    setError('')
    setNotice('')

    try {
      const response = await fetch('/api/send-sms-closeOne', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to: person.phoneNumber, name: person.name }),
      })

      const data = await response.json().catch(() => null)

      if (!response.ok) {
        setError(friendlyError(data?.message))
        return
      }

      setNotice(`A new code is on its way to ${withPlus(person.phoneNumber)}.`)
    } catch {
      setError('Could not resend the code. Check your connection and try again.')
    } finally {
      setResendingId(null)
    }
  }

  async function handleDelete(person: CloseOnePhoneNumber) {
    setLoading(true)
    setError('')
    setNotice('')

    try {
      await deleteNumber(person.phoneNumber)
      setPhoneNumbers((current) => current.filter((entry) => entry.phoneNumber !== person.phoneNumber))
      setRemovingId(null)

      if (verifyingId === person.id) {
        setVerifyingId(null)
        setVerify('')
      }

      setNotice(`${person.name} was removed from your circle.`)
    } catch {
      setError('Could not remove that number. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-wrap">
      <header className="app-page-head">
        <div>
          <p className="app-eyebrow">Your circle</p>
          <h1 className="app-title">
            The people who <em>get the message.</em>
          </h1>
          <p className="app-lede">
            Add up to five close ones. Every number is confirmed by SMS before it can receive an
            alert, so a typo never sends your location to a stranger.
          </p>
        </div>
        <p className="contact-count" aria-label={`${count} of ${MAX_CLOSE_ONES} places used`}>
          <strong>{count}</strong> of {MAX_CLOSE_ONES}
        </p>
      </header>

      {(error || notice) && (
        <div
          className="app-feedback"
          data-tone={error ? 'error' : 'success'}
          role={error ? 'alert' : 'status'}
        >
          {error || notice}
        </div>
      )}

      <div className="contact-layout">
        <section className="app-panel" aria-labelledby="close-ones-title">
          <div className="app-panel-head">
            <h2 className="app-panel-title" id="close-ones-title">
              Close ones
            </h2>
            <span className="contact-summary">
              {verifiedCount} confirmed
              {count - verifiedCount > 0 ? ` · ${count - verifiedCount} pending` : ''}
            </span>
          </div>

          {phoneNumbers.length > 0 ? (
            <ul className="contact-list">
              {phoneNumbers.map((person) => (
                <li className="contact-row" key={person.id}>
                  <div className="contact-main">
                    <span className="app-person-avatar" aria-hidden="true">
                      {initial(person.name)}
                    </span>
                    <div className="contact-identity">
                      <p className="contact-name">{person.name}</p>
                      <p className="contact-phone">{withPlus(person.phoneNumber)}</p>
                    </div>

                    <div className="contact-end">
                      {person.isVerified ? (
                        <span className="app-status" data-state="ok">
                          Confirmed
                        </span>
                      ) : (
                        <span className="app-status" data-state="pending">
                          Pending
                        </span>
                      )}

                      <div className="contact-actions">
                        {!person.isVerified && (
                          <button
                            className="app-button app-button--quiet app-button--small"
                            type="button"
                            onClick={() => {
                              setVerifyingId(person.id)
                              setVerify('')
                              setError('')
                              setNotice('')
                            }}
                          >
                            Enter code
                          </button>
                        )}
                        <button
                          className="icon-button"
                          type="button"
                          onClick={() => setRemovingId(person.id)}
                          aria-label={`Remove ${person.name}`}
                        >
                          <Trash2 size={16} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {removingId === person.id && (
                    <div className="contact-inline" role="group" aria-label={`Remove ${person.name}`}>
                      <p>Remove {person.name} from your circle?</p>
                      <div className="contact-inline-actions">
                        <button
                          className="app-button app-button--quiet app-button--small"
                          type="button"
                          onClick={() => setRemovingId(null)}
                        >
                          Keep
                        </button>
                        <button
                          className="app-button app-button--sos app-button--small"
                          type="button"
                          onClick={() => handleDelete(person)}
                          disabled={loading}
                        >
                          {loading ? 'Removing…' : 'Remove'}
                        </button>
                      </div>
                    </div>
                  )}

                  {verifyingId === person.id && !person.isVerified && (
                    <form
                      className="contact-inline contact-inline--verify"
                      onSubmit={(event) => {
                        event.preventDefault()
                        handleVerify(person.id)
                      }}
                    >
                      <div className="contact-verify-copy">
                        <label className="app-label" htmlFor={`code-${person.id}`}>
                          Six-digit code
                        </label>
                        <p className="app-hint">
                          Sent to {withPlus(person.phoneNumber)}. Ask {person.name} to read it out.
                        </p>
                      </div>
                      <div className="contact-verify-row">
                        <input
                          className="app-input contact-code-input"
                          id={`code-${person.id}`}
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          maxLength={6}
                          placeholder="000000"
                          value={verify}
                          onChange={(event) => {
                            setVerify(digitsOnly(event.target.value).slice(0, 6))
                            setError('')
                          }}
                        />
                        <button
                          className="app-button app-button--small"
                          type="submit"
                          disabled={verify.length !== 6 || loading}
                        >
                          {loading ? <Loader2 className="spin" size={15} /> : <Check size={15} />}
                          Confirm
                        </button>
                        <button
                          className="app-text-link contact-resend"
                          type="button"
                          onClick={() => handleResend(person)}
                          disabled={resendingId === person.id}
                        >
                          {resendingId === person.id ? 'Sending…' : 'Resend'}
                        </button>
                      </div>
                    </form>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <div className="app-empty">
              <h3 className="app-empty-title">Your circle is empty.</h3>
              <p>
                Start with one person who would pick up the phone at an odd hour. You can add the
                rest later.
              </p>
            </div>
          )}
        </section>

        <aside className="contact-aside">
          {canAddMore ? (
            <section className="app-panel" aria-labelledby="add-title">
              <div className="app-panel-head">
                <h2 className="app-panel-title" id="add-title">
                  Add a close one
                </h2>
                <UserPlus size={18} aria-hidden="true" />
              </div>
              <form className="contact-form" onSubmit={handleAdd}>
                <div className="app-field">
                  <label className="app-label" htmlFor="closeone-name">
                    Their name
                  </label>
                  <input
                    className="app-input"
                    id="closeone-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Maya"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value)
                      setError('')
                    }}
                  />
                </div>

                <div className="app-field">
                  <label className="app-label" htmlFor="closeone-phone">
                    Their phone number
                  </label>
                  <div className="phone-input">
                    <span aria-hidden="true">+</span>
                    <input
                      className="app-input"
                      id="closeone-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="977 98 0000 0000"
                      value={phoneNumber}
                      onChange={(event) => {
                        setPhoneNumber(digitsOnly(event.target.value).slice(0, 15))
                        setError('')
                      }}
                    />
                  </div>
                  <p className="app-hint">
                    Include the country code. 10 to 15 digits, no spaces or dashes.
                  </p>
                </div>

                <button className="app-button" type="submit" disabled={!canSubmit}>
                  {loading ? <Loader2 className="spin" size={16} /> : <Plus size={16} />}
                  {loading ? 'Sending code…' : 'Send confirmation code'}
                </button>

                <p className="app-hint">
                  We text them a six-digit code. They only receive alerts after they confirm.
                </p>
              </form>
            </section>
          ) : (
            <section className="app-panel">
              <div className="app-panel-body contact-full">
                <ShieldCheck size={20} aria-hidden="true" />
                <h2 className="app-panel-title">Your circle is full.</h2>
                <p className="app-hint">
                  Five is the limit so an alert stays personal. Remove someone before adding another.
                </p>
              </div>
            </section>
          )}

          <p className="contact-aside-note">
            Alerts are sent by SMS. Your close ones do not need an account, an app, or a smartphone.
          </p>
        </aside>
      </div>
    </div>
  )
}
