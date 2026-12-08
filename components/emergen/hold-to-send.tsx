"use client";

import { useEffect, useRef, useState } from "react";

export default function HoldToSend() {
  const [message, setMessage] = useState("Your circle is ready");
  const [holding, setHolding] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  const reset = () => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
    setHolding(false);
  };

  const begin = () => {
    if (timer.current !== null) return;

    setHolding(true);
    timer.current = window.setTimeout(() => {
      setMessage("Preview complete. Nothing was sent.");
      timer.current = null;
      setHolding(false);
    }, 1000);
  };

  return (
    <>
      <div className="receipt" aria-live="polite">
        <span className="status-check" aria-hidden="true">
          <svg viewBox="0 0 12 12" fill="none">
            <path d="m2 6 2.5 2.5L10 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span>{message}</span>
      </div>

      <button
        className={`sos-button${holding ? " is-holding" : ""}`}
        type="button"
        aria-describedby="demo-note"
        onPointerDown={begin}
        onPointerUp={reset}
        onPointerLeave={reset}
        onPointerCancel={reset}
        onBlur={reset}
        onClick={() => {
          if (timer.current === null) {
            setMessage("Preview complete. Nothing was sent.");
          }
        }}
        onKeyDown={(event) => {
          if (event.key === " " || event.key === "Enter") {
            event.preventDefault();
            begin();
          }
        }}
        onKeyUp={(event) => {
          if (event.key === " " || event.key === "Enter") reset();
        }}
      >
        Hold to send location
      </button>

      <p className="panel-note" id="demo-note">
        Illustrative preview. Nothing is sent from this page.
      </p>
    </>
  );
}
