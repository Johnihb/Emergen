'use client'

import { useEffect, useRef, useState } from 'react'
import { Bot, MessageCircle, Phone, PhoneOff } from 'lucide-react'
import vapi from '@/lib/vapi'

type TranscriptEvent = {
  type?: string
  transcriptType?: string
  role?: 'user' | 'assistant'
  transcript?: string
  status?: string
}

const Page = () => {
  const [inCall, setInCall] = useState(false)
  const [isStarting, setIsStarting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isSpeaking, setIsSpeaking] = useState<{ user: boolean; assistant: boolean }>({
    user: false,
    assistant: false,
  })
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const seenTranscripts = useRef<Set<string>>(new Set())

  useEffect(() => {
    vapi.on('speech-start', () => {
      setIsSpeaking({ user: true, assistant: false })
    })

    vapi.on('speech-end', () => {
      setIsSpeaking((current) => ({ ...current, user: false }))
    })

    vapi.on('call-start', () => {
      setInCall(true)
      setIsStarting(false)
      setError(null)
      setIsSpeaking({ user: false, assistant: false })
      seenTranscripts.current.clear()
    })

    vapi.on('call-end', () => {
      setInCall(false)
      setIsStarting(false)
      setIsSpeaking({ user: false, assistant: false })
      seenTranscripts.current.clear()
    })

    vapi.on('message', (message) => {
      const event = message as unknown as TranscriptEvent

      if (event.type === 'transcript' && event.transcriptType === 'final' && event.transcript) {
        const role = event.role === 'assistant' ? 'assistant' : 'user'
        const key = `${role}:${event.transcript}`
        if (seenTranscripts.current.has(key)) return
        seenTranscripts.current.add(key)

        setMessages((current) => [...current, { role, text: event.transcript as string }])
      }

      if (event.type === 'speech-update') {
        if (event.status === 'started') {
          setIsSpeaking({ assistant: true, user: false })
        }

        if (event.status === 'stopped') {
          setIsSpeaking((current) => ({ ...current, assistant: false }))
        }
      }
    })

    return () => {
      vapi.removeAllListeners()
      void vapi.stop().catch(() => {})
    }
  }, [])

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    messagesEndRef.current?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [messages])

  const handleClick = async () => {
    if (inCall) {
      vapi.stop()
      setIsSpeaking({ user: false, assistant: false })
      return
    }

    const assistantId = process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID
    if (!assistantId) {
      console.error('NEXT_PUBLIC_VAPI_ASSISTANT_ID is not configured')
      setError('Voice calls are not available right now. Try again later.')
      return
    }

    setIsStarting(true)
    setError(null)
    setMessages([])
    seenTranscripts.current.clear()
    setIsSpeaking({ user: false, assistant: false })

    try {
      await vapi.start(assistantId)
    } catch (startError) {
      console.error('Error connecting to the assistant:', startError)
      setError('Could not start the call. Allow microphone access and try again.')
    } finally {
      setIsStarting(false)
    }
  }

  const status = isStarting
    ? 'Connecting'
    : inCall
      ? isSpeaking.assistant
        ? 'Assistant speaking'
        : isSpeaking.user
          ? 'Listening to you'
          : 'On the call'
      : 'Not on a call'

  return (
    <div className="app-wrap">
      <header className="app-page-head">
        <div>
          <p className="app-eyebrow">Voice assistant</p>
          <h1 className="app-title">
            A calm voice, <em>on call.</em>
          </h1>
          <p className="app-lede">
            Talk through what is happening and hear a steady answer out loud. This is not an
            emergency line — if you are in immediate danger, call your local emergency number.
          </p>
        </div>
      </header>

      <div className="assistant-layout">
        <section className="assistant-stage" aria-label="Voice call">
          <div className="assistant-stage-top">
            <p className="assistant-state" data-live={inCall || isStarting} role="status">
              {status}
            </p>

            <div
              className="assistant-orb"
              data-live={inCall || isStarting}
              data-speaking={isSpeaking.assistant || isSpeaking.user}
            >
              <Bot size={44} aria-hidden="true" />
            </div>

            <p className="assistant-name">Emergen assistant</p>

            {inCall ? (
              <div
                className="assistant-wave"
                data-active={isSpeaking.assistant || isSpeaking.user}
                aria-hidden="true"
              >
                {[0, 1, 2, 3, 4].map((bar) => (
                  <span key={bar} style={{ animationDelay: `${bar * 0.1}s` }} />
                ))}
              </div>
            ) : (
              <p className="assistant-hint">
                Start a call when you want to talk it through. Your microphone turns on only
                during the call.
              </p>
            )}
          </div>

          <div className="assistant-stage-action">
            <button
              className={`app-button assistant-call${inCall ? ' assistant-call--end' : ''}`}
              type="button"
              onClick={handleClick}
              disabled={isStarting}
            >
              {inCall ? (
                <>
                  <PhoneOff size={17} aria-hidden="true" />
                  End call
                </>
              ) : (
                <>
                  <Phone size={17} aria-hidden="true" />
                  {isStarting ? 'Connecting…' : 'Start a call'}
                </>
              )}
            </button>
            <p className="app-hint">
              For immediate danger, call your local emergency number instead.
            </p>
          </div>

          {error && (
            <p className="assistant-error" role="alert">
              {error}
            </p>
          )}
        </section>

        <section className="app-panel assistant-transcript" aria-labelledby="transcript-title">
          <div className="app-panel-head">
            <h2 className="app-panel-title" id="transcript-title">
              Conversation
            </h2>
            {messages.length > 0 && <span className="assistant-count">{messages.length}</span>}
          </div>

          <div className="assistant-transcript-body" aria-live="polite">
            {messages.length > 0 ? (
              <ol className="assistant-messages">
                {messages.map((message, index) => (
                  <li
                    className="assistant-message"
                    data-role={message.role}
                    key={`${message.role}-${index}`}
                  >
                    <span className="assistant-message-role">
                      {message.role === 'user' ? 'You' : 'Assistant'}
                    </span>
                    <p>{message.text}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="assistant-empty">
                <MessageCircle size={24} aria-hidden="true" />
                <p>
                  {inCall
                    ? 'Listening. The words will appear here as you talk.'
                    : 'The transcript appears here once the call begins.'}
                </p>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </section>
      </div>
    </div>
  )
}

export default Page
