"use client"

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { CalendarDays, Mail, ShieldCheck } from 'lucide-react'
import { User } from '@/app/settings/page'
import { updateUser } from '@/lib/action/updateUser'

function initials(name: string) {
  const letters = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')

  return letters || 'E'
}

function readableError(error: unknown, fallback: string) {
  if (!(error instanceof Error) || !error.message) return fallback
  if (error.message.toLowerCase().includes('unauthorized')) {
    return 'Your session has expired. Sign in again, then retry.'
  }
  return error.message
}

const Settings = ({ userData }: { userData: User }) => {
  const router = useRouter()
  const [name, setName] = useState(userData.username || '')
  const [phone, setPhone] = useState(userData.phoneNumber || '')
  const [saved, setSaved] = useState({
    name: userData.username || '',
    phone: userData.phoneNumber || '',
  })
  const [verified, setVerified] = useState(Boolean(userData.isVerified))
  const [isSaving, setIsSaving] = useState(false)
  const [isVerifying, setIsVerifying] = useState(false)
  const [pendingPhone, setPendingPhone] = useState<string | null>(null)
  const [code, setCode] = useState('')
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null,
  )

  const dirty = name.trim() !== saved.name || phone.trim() !== saved.phone

  async function handleVerify() {
    if (!pendingPhone) return

    if (code.length !== 6) {
      setMessage({ type: 'error', text: 'Enter the six-digit code from the text message.' })
      return
    }

    setIsVerifying(true)
    setMessage(null)

    try {
      const response = await fetch('/api/verify-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      })
      const result = await response.json().catch(() => null)

      if (!response.ok || !result?.success) {
        throw new Error(result?.message || 'That code did not match. Try again.')
      }

      setVerified(true)
      setPendingPhone(null)
      setCode('')
      setSaved({ name: name.trim(), phone: pendingPhone })
      setMessage({
        type: 'success',
        text: 'Number confirmed. Your circle can reach you there.',
      })
      router.refresh()
    } catch (error) {
      setMessage({
        type: 'error',
        text: readableError(error, 'Could not confirm the number. Try again.'),
      })
    } finally {
      setIsVerifying(false)
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (pendingPhone) {
      await handleVerify()
      return
    }

    if (isSaving || !dirty) return

    const nextName = name.trim()
    const nextPhone = phone.trim()

    if (!nextName) {
      setMessage({ type: 'error', text: 'Add a display name so your circle knows who is reaching out.' })
      return
    }

    if (!nextPhone) {
      setMessage({ type: 'error', text: 'Add the number you want your circle to text.' })
      return
    }

    const phoneChanged = nextPhone !== saved.phone

    setIsSaving(true)
    setMessage(null)

    try {
      await updateUser({ data: { phone: nextPhone, username: nextName } })

      if (phoneChanged) {
        setSaved((current) => ({ ...current, name: nextName }))
        setPendingPhone(nextPhone)
        setCode('')
        setMessage({
          type: 'success',
          text: `We sent a six-digit code to ${nextPhone}. Enter it below to confirm the number.`,
        })
      } else {
        setSaved({ name: nextName, phone: nextPhone })
        setMessage({
          type: 'success',
          text: 'Name saved. Your circle will see the new name from now on.',
        })
        router.refresh()
      }
    } catch (error) {
      setMessage({
        type: 'error',
        text: readableError(error, 'Could not save your changes. Try again.'),
      })
    } finally {
      setIsSaving(false)
    }
  }

  const formattedDate = userData?.createdAt
    ? new Date(userData.createdAt).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Not available'

  const numberState = pendingPhone ? 'Code pending' : verified ? 'Verified' : 'Not verified'

  return (
    <div className="app-wrap">
      <header className="app-page-head">
        <div>
          <p className="app-eyebrow">Account</p>
          <h1 className="app-title">
            Your details, <em>up to date.</em>
          </h1>
          <p className="app-lede">
            Keep the name and number your circle sees current. Your location goes out only when
            you press the alert button.
          </p>
        </div>
      </header>

      <div className="settings-layout">
        <section className="app-panel" aria-labelledby="profile-title">
          <div className="app-panel-head">
            <h2 className="app-panel-title" id="profile-title">
              Profile
            </h2>
            <span className="settings-badge" data-state={verified && !pendingPhone ? 'ok' : 'pending'}>
              {verified && !pendingPhone && <ShieldCheck size={13} aria-hidden="true" />}
              {numberState}
            </span>
          </div>

          <div className="settings-identity">
            <span className="settings-avatar" aria-hidden="true">
              {initials(name || userData.username)}
            </span>
            <div className="settings-identity-copy">
              <p className="settings-name">{name.trim() || 'Your name'}</p>
              <p className="settings-email">{userData.email}</p>
            </div>
          </div>

          <form className="settings-form" onSubmit={handleSubmit} noValidate>
            <div className="settings-fields">
              <div className="app-field">
                <label className="app-label" htmlFor="settings-name">
                  Display name
                </label>
                <input
                  className="app-input"
                  id="settings-name"
                  name="username"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  disabled={Boolean(pendingPhone)}
                />
                <p className="app-hint">Your close ones see this name on the alert text.</p>
              </div>

              <div className="app-field">
                <label className="app-label" htmlFor="settings-phone">
                  Phone number
                </label>
                <input
                  className="app-input"
                  id="settings-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  disabled={Boolean(pendingPhone)}
                  aria-describedby="settings-phone-hint"
                  placeholder="+977 98 0000 0000"
                />
                <p className="app-hint" id="settings-phone-hint">
                  Include the country code. We text a six-digit code before a new number takes
                  effect.
                </p>
              </div>
            </div>

            {message && (
              <p
                className="settings-message"
                data-state={message.type}
                role={message.type === 'error' ? 'alert' : 'status'}
              >
                {message.text}
              </p>
            )}

            {pendingPhone ? (
              <div className="settings-verify">
                <div className="app-field">
                  <label className="app-label" htmlFor="settings-code">
                    Six-digit code
                  </label>
                  <input
                    className="app-input"
                    id="settings-code"
                    name="code"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    value={code}
                    onChange={(event) =>
                      setCode(event.target.value.replace(/\D/g, '').slice(0, 6))
                    }
                  />
                </div>
                <p className="app-hint">
                  Sent to {pendingPhone}. The code expires in 15 minutes.
                </p>
                <button
                  className="app-button"
                  type="submit"
                  disabled={isVerifying || code.length !== 6}
                >
                  {isVerifying ? 'Confirming…' : 'Confirm number'}
                </button>
              </div>
            ) : (
              <div className="settings-actions">
                <button className="app-button" type="submit" disabled={isSaving || !dirty}>
                  {isSaving ? 'Saving…' : 'Save changes'}
                </button>
                <Link className="app-text-link" href="/contacts">
                  Manage close ones
                </Link>
              </div>
            )}
          </form>
        </section>

        <aside className="settings-aside">
          <section className="app-panel" aria-labelledby="account-title">
            <div className="app-panel-head">
              <h2 className="app-panel-title" id="account-title">
                Account
              </h2>
            </div>
            <dl className="settings-facts">
              <div className="settings-fact">
                <dt>
                  <Mail size={14} aria-hidden="true" />
                  Email
                </dt>
                <dd>{userData.email}</dd>
              </div>
              <div className="settings-fact">
                <dt>
                  <CalendarDays size={14} aria-hidden="true" />
                  Joined
                </dt>
                <dd>{formattedDate}</dd>
              </div>
              <div className="settings-fact">
                <dt>
                  <ShieldCheck size={14} aria-hidden="true" />
                  Number
                </dt>
                <dd>{numberState}</dd>
              </div>
            </dl>
          </section>

          <section className="app-panel" aria-labelledby="privacy-title">
            <div className="app-panel-head">
              <h2 className="app-panel-title" id="privacy-title">
                What we keep
              </h2>
            </div>
            <ul className="settings-notes">
              <li>Your name and number, so your circle knows who is reaching out.</li>
              <li>Your email, used only to sign in.</li>
              <li>Your location, sent only when you press the alert button.</li>
            </ul>
            <Link className="app-text-link" href="/terms&condition">
              Read the terms
            </Link>
          </section>
        </aside>
      </div>
    </div>
  )
}

export default Settings
