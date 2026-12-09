import Link from 'next/link'
import { Bell } from 'lucide-react'

export default function NotificationContent() {
  return (
    <div className="app-wrap">
      <header className="app-page-head">
        <div>
          <p className="app-eyebrow">Notifications</p>
          <h1 className="app-title">
            Nothing to <em>catch up on.</em>
          </h1>
          <p className="app-lede">
            There are no in-app notifications yet. Alerts already go to your verified close ones
            by text message, so nothing is waiting for you here.
          </p>
        </div>
      </header>

      <div className="notification-layout">
        <section className="app-panel notification-panel" aria-labelledby="notification-title">
          <span className="notification-mark" aria-hidden="true">
            <Bell size={22} />
          </span>
          <h2 id="notification-title">This page is quiet for now.</h2>
          <p>
            When in-app updates arrive, they will appear here. We will not ask for notification
            permission before this page can actually show them.
          </p>
          <div className="notification-actions">
            <Link className="app-button" href="/contacts">
              Check your circle
            </Link>
            <Link className="app-text-link" href="/dashboard">
              Back to overview
            </Link>
          </div>
        </section>

        <aside className="notification-note" aria-labelledby="alerts-title">
          <p className="app-eyebrow" id="alerts-title">
            How alerts work now
          </p>
          <p>
            Press the alert button on your overview. Emergen texts your verified close ones with
            your name, a short message, and your location at that moment.
          </p>
          <Link className="app-text-link" href="/dashboard">
            Go to overview
          </Link>
        </aside>
      </div>
    </div>
  )
}
