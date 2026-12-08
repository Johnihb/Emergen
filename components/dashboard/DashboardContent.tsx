import Link from "next/link";
import {
  ArrowRight,
  Check,
  Map,
  Settings,
  Sparkles,
} from "lucide-react";
import SMSButton from "../smsButton";

type CloseOne = {
  id: string;
  phoneNumber: string;
  isVerified: boolean;
  name: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
};

type User = typeof import("@/lib/user").userStatus extends () => Promise<infer T> ? T : never;
type CloseOneData = typeof import("@/lib/user").userCloseOne extends () => Promise<infer T> ? T : never;

interface DashboardContentProps {
  user: User;
  closeOneData: CloseOneData;
  username: string;
}

function maskPhone(phone: string) {
  if (phone.length < 6) return phone;
  return `•••• ${phone.slice(-4)}`;
}

function initial(name: string) {
  return name.trim().charAt(0).toUpperCase() || "?";
}

export default function DashboardContent({ user, closeOneData, username }: DashboardContentProps) {
  const closeOnes: CloseOne[] = closeOneData.userCloseOne?.closeOnePhoneNumbers ?? [];
  const count = closeOnes.length;
  const verifiedCount = closeOnes.filter((person) => person.isVerified).length;
  const allVerified = count > 0 && verifiedCount === count;
  const circleReady = Boolean(user.isVerified) && allVerified;

  const tools = [
    {
      title: "Find a hospital or pharmacy",
      note: "Open the map to nearby emergency services.",
      href: "/map",
      icon: Map,
    },
    {
      title: "Talk it through",
      note: "Ask the voice assistant for calm, practical help.",
      href: "/assistant",
      icon: Sparkles,
    },
    {
      title: "Account and privacy",
      note: "Update your phone number and profile.",
      href: "/settings",
      icon: Settings,
    },
  ];

  return (
    <div className="app-wrap">
      <header className="app-page-head">
        <div>
          <p className="app-eyebrow">Overview</p>
          <h1 className="app-title">
            Welcome back, <em>{username || "there"}.</em>
          </h1>
          <p className="app-lede">
            This is your safety page. Check that your circle is ready, then get on with your day.
          </p>
        </div>
        <div className="app-head-actions">
          <span className="app-status" data-state={circleReady ? "ok" : "pending"}>
            {circleReady ? "Circle ready" : "Circle needs attention"}
          </span>
        </div>
      </header>

      {!user.isVerified && (
        <div className="app-banner" role="status">
          <span>
            <strong>Verify your phone number.</strong> Close ones need a number to call you back.
          </span>
          <Link href="/contacts">Verify now</Link>
        </div>
      )}

      <section className="app-alert-card" id="alert" aria-labelledby="alert-title">
        <div>
          <p className="app-eyebrow">If something happens</p>
          <h2 id="alert-title">
            Send your location to <em>your circle.</em>
          </h2>
          <p>
            One tap texts your current coordinates to your verified close ones. They don&apos;t need
            the app, an account, or a smartphone.
          </p>
        </div>
        <SMSButton contactCount={verifiedCount} />
      </section>

      <div className="app-columns">
        <section className="app-panel" aria-labelledby="circle-title">
          <div className="app-panel-head">
            <h2 className="app-panel-title" id="circle-title">
              Your circle
            </h2>
            <Link className="app-text-link" href="/contacts">
              Manage
            </Link>
          </div>

          {count > 0 ? (
            <div>
              {closeOnes.map((person) => (
                <div className="app-person" key={person.id}>
                  <span className="app-person-avatar" aria-hidden="true">
                    {initial(person.name)}
                  </span>
                  <div className="app-person-copy">
                    <p className="app-person-name">{person.name}</p>
                    <p className="app-person-meta">{maskPhone(person.phoneNumber)}</p>
                  </div>
                  <span className="app-status" data-state={person.isVerified ? "ok" : "pending"}>
                    {person.isVerified ? "Verified" : "Pending"}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="app-empty">
              <h3 className="app-empty-title">No one in your circle yet.</h3>
              <p>
                Add up to five people you trust. They&apos;ll get an SMS with your location if you
                send an alert.
              </p>
              <Link className="app-button" href="/contacts">
                Add a close one
              </Link>
            </div>
          )}

          {count > 0 && verifiedCount < count && (
            <div className="app-panel-body" style={{ paddingTop: 14 }}>
              <p className="app-hint">
                {count - verifiedCount} {count - verifiedCount === 1 ? "person hasn't" : "people haven't"}{" "}
                confirmed their number yet. They won&apos;t receive alerts until they do.
              </p>
            </div>
          )}
        </section>

        <section className="app-panel" aria-labelledby="ready-title">
          <div className="app-panel-head">
            <h2 className="app-panel-title" id="ready-title">
              Before you need it
            </h2>
          </div>
          <ul className="app-checklist">
            <li className="app-check" data-done={Boolean(user.isVerified)}>
              <span className="app-check-mark" aria-hidden="true">
                <Check size={13} strokeWidth={3} />
              </span>
              <div className="app-check-copy">
                <p className="app-check-title">Your phone is verified</p>
                <p className="app-check-note">
                  {user.isVerified
                    ? "Close ones can reach you back on this number."
                    : "Verify your number so people can return your call."}
                </p>
              </div>
            </li>
            <li className="app-check" data-done={count > 0}>
              <span className="app-check-mark" aria-hidden="true">
                <Check size={13} strokeWidth={3} />
              </span>
              <div className="app-check-copy">
                <p className="app-check-title">At least one close one</p>
                <p className="app-check-note">
                  {count > 0
                    ? `${count} of 5 places used.`
                    : "Add someone who can check on you."}
                </p>
              </div>
            </li>
            <li className="app-check" data-done={allVerified}>
              <span className="app-check-mark" aria-hidden="true">
                <Check size={13} strokeWidth={3} />
              </span>
              <div className="app-check-copy">
                <p className="app-check-title">Every number confirmed</p>
                <p className="app-check-note">
                  {allVerified
                    ? "Everyone in your circle can receive an alert."
                    : "Alerts only reach confirmed numbers."}
                </p>
              </div>
            </li>
          </ul>
        </section>
      </div>

      <section className="app-section" aria-labelledby="tools-title">
        <div className="app-section-head">
          <h2 className="app-section-title" id="tools-title">
            Tools
          </h2>
          <p className="app-section-note">Everything else, kept out of the way.</p>
        </div>
        <div className="app-tools">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link className="app-tool" href={tool.href} key={tool.href}>
                <span className="app-tool-icon" aria-hidden="true">
                  <Icon />
                </span>
                <span className="app-tool-copy">
                  <span className="app-tool-title">{tool.title}</span>
                  <span className="app-tool-note">{tool.note}</span>
                </span>
                <ArrowRight className="app-tool-arrow" size={17} aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </section>

      <footer className="app-foot">
        <span>
          Emergen sends SMS using the coordinates from your device at the moment you send an alert.
        </span>
        <Link href="/terms&condition">Terms &amp; privacy</Link>
      </footer>
    </div>
  );
}
