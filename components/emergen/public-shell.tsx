import Link from 'next/link'
import type { ReactNode } from 'react'
import { GITHUB_URL, PROJECT_DISCLAIMER } from '@/lib/site'
import { newsreader, publicSans } from './fonts'
import SignalMark from './signal-mark'
import './app.css'

export default function PublicShell({ children }: { children: ReactNode }) {
  return (
    <div className={`${newsreader.variable} ${publicSans.variable} emergen-app app-public`}>
      <a className="app-skip" href="#main">
        Skip to content
      </a>

      <header className="app-header">
        <div className="app-header-inner">
          <Link className="app-brand" href="/" aria-label="Emergen home">
            <SignalMark className="app-brand-mark" />
            <span>Emergen</span>
          </Link>

          <nav className="app-public-nav" aria-label="Site">
            <Link className="app-text-link" href="/sign-in">
              Sign in
            </Link>
          </nav>
        </div>
      </header>

      <main className="app-main" id="main">
        {children}
      </main>

      <footer className="app-public-foot">
        <div className="app-wrap app-public-foot-inner">
          <p>
            © 2026 Emergen. {PROJECT_DISCLAIMER}
          </p>
          <nav aria-label="Footer">
            <Link href="/">Home</Link>
            <Link href="/terms&condition">Terms</Link>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <Link href="/sign-in">Sign in</Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}
