"use client";

import Link from "next/link";
import { useState } from "react";
import { signUp } from "@/lib/action/auth-client";

type Provider = "google" | "github";

export default function SignInPanel() {
  const [pending, setPending] = useState<Provider | null>(null);

  const handleLogin = (provider: Provider) => {
    setPending(provider);
    void signUp(provider).catch(() => setPending(null));
  };

  return (
    <div className="signin-card">
      <p className="eyebrow">Your safety circle</p>
      <h1>
        Sign in to <em>Emergen.</em>
      </h1>
      <p className="signin-lede">
        Use Google or GitHub to continue. You’ll add your phone and close ones next.
      </p>

      <div className="signin-actions">
        <button
          className="button"
          type="button"
          disabled={pending !== null}
          aria-busy={pending === "google"}
          onClick={() => handleLogin("google")}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
            />
          </svg>
          {pending === "google" ? "Redirecting…" : "Continue with Google"}
        </button>

        <button
          className="button button--quiet"
          type="button"
          disabled={pending !== null}
          aria-busy={pending === "github"}
          onClick={() => handleLogin("github")}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
            />
          </svg>
          {pending === "github" ? "Redirecting…" : "Continue with GitHub"}
        </button>
      </div>

      <p className="signin-terms">
        By continuing you agree to our <Link href="/terms&condition">Terms &amp; conditions</Link>.
      </p>

      <div className="signin-note">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3 5 6v5.5c0 4.2 2.8 7.9 7 9.5 4.2-1.6 7-5.3 7-9.5V6l-7-3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
        <p>Emergen complements emergency services. It does not replace them.</p>
      </div>
    </div>
  );
}
