'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import { ArrowLeft, Loader2 } from 'lucide-react'
import SignalMark from '@/components/emergen/signal-mark'

export default function VerifyCode({ phoneNumber }: { phoneNumber: string }) {
  const [code, setCode] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleVerifyCode(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (code.length !== 6) return

    setIsLoading(true)
    setError('')
    setMessage('')

    try {
      const result = await fetch('/api/verify-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      })

      const data = await result.json().catch(() => null)

      if (result.ok) {
        setMessage('Number confirmed. Taking you to your overview…')
        window.setTimeout(() => {
          window.location.href = '/dashboard'
        }, 1200)
      } else {
        setError(data?.error || data?.message || 'That code did not work. Check it and try again.')
      }
    } catch {
      setError('Verification failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="app-wrap">
      <div className="onboard">
        <section className="onboard-card app-panel" aria-labelledby="verify-code-title">
          <SignalMark className="onboard-mark" />
          <p className="app-eyebrow">Confirm your number</p>
          <h1 className="app-title" id="verify-code-title">
            Enter the <em>six-digit code.</em>
          </h1>
          <p className="app-lede">
            {phoneNumber
              ? `We sent it to +${phoneNumber}. It expires in 15 minutes.`
              : 'Enter the six-digit code we texted you. It expires in 15 minutes.'}
          </p>

          <form className="onboard-form" onSubmit={handleVerifyCode}>
            <div className="app-field">
              <label className="app-label" htmlFor="verify-code">
                Six-digit code
              </label>
              <input
                className="app-input code-input"
                id="verify-code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                placeholder="000000"
                value={code}
                onChange={(event) => {
                  setCode(event.target.value.replace(/[^0-9]/g, '').slice(0, 6))
                  setError('')
                }}
                autoFocus
                aria-invalid={Boolean(error)}
              />
            </div>

            {error && (
              <p className="app-error" role="alert">
                {error}
              </p>
            )}

            {message && (
              <p className="app-success" role="status">
                {message}
              </p>
            )}

            <button className="app-button" type="submit" disabled={code.length !== 6 || isLoading}>
              {isLoading ? <Loader2 className="spin" size={16} /> : null}
              {isLoading ? 'Confirming…' : 'Confirm my number'}
            </button>
          </form>

          <div className="onboard-foot">
            <Link className="app-text-link" href="/contacts">
              <ArrowLeft size={15} aria-hidden="true" />
              Use a different number
            </Link>
            <p className="app-hint">Wrong number? Go back and send a new code.</p>
          </div>
        </section>
      </div>
    </div>
  )
}
