import Link from "next/link";
import type { ReactNode } from "react";
import { signOutAndRedirect } from "@/lib/action/auth-client";
import { GITHUB_URL, PROJECT_DISCLAIMER } from "@/lib/site";
import { newsreader, publicSans } from "./fonts";
import AppNav from "./app-nav";
import SignalMark from "./signal-mark";
import "./app.css";

type AppSession = {
  user?: {
    name?: string | null;
    email?: string | null;
  } | null;
} | null;

function firstName(name?: string | null, email?: string | null) {
  const clean = name?.trim();
  if (clean) return clean.split(/\s+/)[0];
  return email?.split("@")[0] ?? "there";
}

export default function AppShell({
  session,
  children,
}: {
  session: AppSession;
  children: ReactNode;
}) {
  const name = firstName(session?.user?.name, session?.user?.email);

  return (
    <div className={`${newsreader.variable} ${publicSans.variable} emergen-app`}>
      <a className="app-skip" href="#main">
        Skip to content
      </a>

      <header className="app-header">
        <div className="app-header-inner">
          <Link className="app-brand" href="/dashboard" aria-label="Emergen overview">
            <SignalMark className="app-brand-mark" />
            <span>Emergen</span>
          </Link>

          <AppNav variant="desktop" />

          <div className="app-header-actions">
            <span className="app-user">
              <strong>{name}</strong>
            </span>
            <form action={signOutAndRedirect}>
              <button className="app-signout" type="submit">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="app-main" id="main">
        {children}

        <footer className="app-foot app-wrap">
          <span>
            {PROJECT_DISCLAIMER} SMS alerts use your device&apos;s coordinates at the moment you send
            them.
          </span>
          <span className="app-foot-links">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              View source on GitHub
            </a>
            <Link href="/terms&condition">Terms &amp; privacy</Link>
          </span>
        </footer>
      </main>

      <AppNav variant="mobile" />
    </div>
  );
}
