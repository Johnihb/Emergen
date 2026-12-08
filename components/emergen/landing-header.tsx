"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SignalMark from "./signal-mark";

const navLinks = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#safety", label: "Safety" },
  { href: "#privacy", label: "Privacy" },
];

export default function LandingHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="site-header" id="top">
      <div className="wrap header-inner">
        <a className="brand" href="#top" aria-label="Emergen home">
          <SignalMark className="brand-mark" />
          <span>Emergen</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-controls="site-nav"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          )}
        </button>

        <nav className={`site-nav${open ? " is-open" : ""}`} id="site-nav" aria-label="Main navigation">
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a className="nav-link" href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="nav-actions">
            <Link className="text-link" href="/sign-in" onClick={() => setOpen(false)}>
              Sign in
            </Link>
            <Link className="button" href="/sign-in" onClick={() => setOpen(false)}>
              Get started
            </Link>
          </div>
        </nav>
      </div>

      <noscript>
        <style>{`.emergen-landing .menu-toggle{display:none!important}`}</style>
        <div className="nojs-nav">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
            <li>
              <a href="/sign-in">Sign in</a>
            </li>
            <li>
              <a href="/sign-in">Get started</a>
            </li>
          </ul>
        </div>
      </noscript>
    </header>
  );
}
