import Link from 'next/link'
import type { Metadata } from 'next'
import PublicShell from '@/components/emergen/public-shell'

export const metadata: Metadata = {
  title: 'Page not found — Emergen',
  description: 'The page you were looking for is not here. Your circle and alerts are unaffected.',
}

export default function NotFound() {
  return (
    <PublicShell>
      <div className="app-wrap">
        <section className="notfound" aria-labelledby="notfound-title">
          <p className="notfound-code" aria-hidden="true">
            404
          </p>

          <div className="notfound-body">
            <p className="app-eyebrow">Page not found</p>
            <h1 className="app-title" id="notfound-title">
              This page <em>isn&apos;t here.</em>
            </h1>
            <p className="app-lede">
              The link may be old or mistyped. Your circle, alerts, and account are untouched.
            </p>

            <div className="notfound-actions">
              <Link className="app-button" href="/">
                Go to home
              </Link>
              <Link className="app-button app-button--quiet" href="/sign-in">
                Sign in
              </Link>
            </div>

            <div className="notfound-help">
              <p>If a link on this site sent you here, let us know.</p>
              <a href="mailto:keshwor12@gmail.com">keshwor12@gmail.com</a>
            </div>
          </div>
        </section>
      </div>
    </PublicShell>
  )
}
