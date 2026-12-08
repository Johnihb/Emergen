"use client";

import Link from "next/link";
import { useState } from "react";
import useUserStore from "@/store/userStore";

type SendState = "idle" | "locating" | "sending" | "sent" | "error";

function getPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not available in this browser."));
      return;
    }

    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 12000,
      maximumAge: 30000,
    });
  });
}

export default function SMSButton({ contactCount = 0 }: { contactCount?: number }) {
  const storedLocation = useUserStore((state) => state.userLocation);
  const setUserLocation = useUserStore((state) => state.setUserLocation);
  const destination = useUserStore((state) => state.userDestination);

  const [state, setState] = useState<SendState>("idle");
  const [feedback, setFeedback] = useState("");

  const busy = state === "locating" || state === "sending";

  async function handleClick() {
    if (busy || contactCount === 0) return;

    setState("locating");
    setFeedback("Finding your location…");

    let userLocation: [number, number] = storedLocation;

    try {
      const position = await getPosition();
      userLocation = [position.coords.latitude, position.coords.longitude];
      setUserLocation(userLocation);
    } catch {
      setState("error");
      setFeedback(
        "We couldn't read your location. Turn on location access for this site and try again.",
      );
      return;
    }

    setState("sending");
    setFeedback("Sending the alert…");

    const payload =
      destination[0] !== null && destination[1] !== null
        ? { userLocation, userDestinationLocation: destination }
        : { userLocation };

    try {
      const response = await fetch("/api/send-alert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        let message = "The alert could not be sent. Please try again.";
        if (response.headers.get("content-type")?.includes("application/json")) {
          const data = await response.json().catch(() => null);
          if (data?.message) message = data.message;
        }
        setState("error");
        setFeedback(message);
        return;
      }

      const data = await response.json().catch(() => null);
      const sentTo = Array.isArray(data?.phoneNumbers) ? data.phoneNumbers.length : contactCount;

      setState("sent");
      setFeedback(
        `Alert sent to ${sentTo} ${sentTo === 1 ? "close one" : "close ones"}. Keep your phone with you.`,
      );
    } catch {
      setState("error");
      setFeedback("The alert could not be sent. Check your connection and try again.");
    }
  }

  if (contactCount === 0) {
    return (
      <div className="app-alert-action">
        <Link className="app-button app-button--signal" href="/contacts">
          Add your first close one
        </Link>
        <p className="app-alert-note">
          Alerts need at least one verified phone number. Set up your circle first.
        </p>
      </div>
    );
  }

  return (
    <div className="app-alert-action">
      <button
        className="app-button app-button--sos"
        type="button"
        onClick={handleClick}
        disabled={busy}
        aria-describedby="alert-note"
      >
        {state === "locating"
          ? "Finding your location…"
          : state === "sending"
            ? "Sending alert…"
            : "Send my location"}
      </button>

      <p
        className="app-alert-feedback"
        data-tone={state === "sent" ? "success" : state === "error" ? "error" : state === "idle" ? undefined : "busy"}
        aria-live="polite"
      >
        {feedback}
      </p>

      <p className="app-alert-note" id="alert-note">
        Sends a real SMS with your current coordinates to {contactCount}{" "}
        {contactCount === 1 ? "close one" : "close ones"}. Nothing is sent until you press this button.
      </p>
    </div>
  );
}
