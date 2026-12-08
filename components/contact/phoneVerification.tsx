'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { ArrowRight, Loader2 } from 'lucide-react'
import SignalMark from '@/components/emergen/signal-mark'

function digitsOnly(value: string) {
  return value.replace(/[^0-9]/g, '')
}

export default function PhoneInput() {
  const [phoneNumber, setPhoneNumber] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const valid = phoneNumber.length >= 10 && phoneNumber.length <= 15

  async function handleSendSMS(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!valid) {
      setError('Enter a phone number with 10 to 15 digits, including the country code.')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/send-sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to: phoneNumber }),
      })

      const data = await response.json().catch(() => null)

      if (!response.ok) {
        setError(data?.error || data?.message || 'We could not send the code. Please try again.')
        return
      }

      router.push('/contacts/verify-user')
    } catch {
      setError('Could not send the code. Check your connection and try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="app-wrap">
      <div className="onboard">
        <section className="onboard-card app-panel" aria-labelledby="verify-phone-title">
          <SignalMark className="onboard-mark" />
          <p className="app-eyebrow">One step first</p>
          <h1 className="app-title" id="verify-phone-title">
            Confirm <em>your number.</em>
          </h1>
          <p className="app-lede">
            Close ones need a number to call you back. We send one six-digit code, then never text
            you again unless you send an alert.
          </p>

          <form className="onboard-form" onSubmit={handleSendSMS}>
            <div className="app-field">
              <label className="app-label" htmlFor="your-phone">
                Your phone number
              </label>
              <div className="phone-input">
                <span aria-hidden="true">+</span>
                <input
                  className="app-input"
                  id="your-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="977 98 0000 0000"
                  value={phoneNumber}
                  onChange={(event) => {
                    setPhoneNumber(digitsOnly(event.target.value).slice(0, 15))
                    setError('')
                  }}
                  aria-invalid={Boolean(error)}
                  aria-describedby="your-phone-hint"
                />
              </div>
              <p className="app-hint" id="your-phone-hint">
                Include the country code. 10 to 15 digits, no spaces or dashes.
              </p>
            </div>

            {error && (
              <p className="app-error" role="alert">
                {error}
              </p>
            )}

            <button className="app-button" type="submit" disabled={!valid || isLoading}>
              {isLoading ? <Loader2 className="spin" size={16} /> : null}
              {isLoading ? 'Sending code…' : 'Send my code'}
              {!isLoading ? <ArrowRight size={16} aria-hidden="true" /> : null}
            </button>
          </form>

          <div className="onboard-foot">
            <Link className="app-text-link" href="/contacts/verify-user">
              I already have a code
            </Link>
            <p className="app-hint">Standard message rates may apply.</p>
          </div>
        </section>
      </div>
    </div>
  )
}
