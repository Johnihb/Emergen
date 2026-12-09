import Link from "next/link";
import { GITHUB_URL, PROJECT_DISCLAIMER } from "@/lib/site";
import HoldToSend from "./hold-to-send";
import LandingHeader from "./landing-header";
import SignalMark from "./signal-mark";

export default function LandingPage() {
  const year = new Date().getFullYear();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <LandingHeader />

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Personal safety, without the noise</p>
              <h1 id="hero-title">
                One tap. Your people <em>know where you are.</em>
              </h1>
              <p className="hero-lede">
                Emergen sends your location to up to five verified close ones by SMS — no app needed on
                their end. Find the nearest hospital, or talk it through with a calm voice assistant.
              </p>
              <div className="hero-actions">
                <Link className="button" href="/sign-in">
                  Set up your safety circle
                </Link>
                <a className="button button--quiet" href="#how-it-works">
                  See how it works
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <article className="alert-panel" aria-label="Illustrative alert preview">
                <div className="panel-top">
                  <p className="panel-title">Your safety circle</p>
                  <span className="panel-status">
                    <span className="status-check" aria-hidden="true">
                      <svg viewBox="0 0 12 12" fill="none">
                        <path
                          d="m2 6 2.5 2.5L10 3"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    Verified
                  </span>
                </div>

                <div
                  className="alert-map"
                  role="img"
                  aria-label="Map preview showing your location, a route, a nearby hospital, and a pharmacy"
                >
                  <svg
                    className="map-art"
                    viewBox="0 0 640 300"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                  >
                    <rect width="640" height="300" fill="#e8e8d9" />
                    <path
                      d="M-25 52 132 22l88 26 116-21 72 38 135-13 123 31M-26 122l125-22 111 27 94-23 96 24 110-23 146 25M-28 214l136-25 120 31 94-34 119 28 93-17 127 26M38 323l31-89-6-88 38-79M178 320l30-74-8-83 39-92M333 324l22-88-9-88 32-89M488 320l-9-80 32-86-3-105M595 322l-26-83 28-86-15-99"
                      fill="none"
                      stroke="#fbf8f1"
                      strokeWidth="14"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M-10 85 133 57l92 25 101-26 86 31 128-17 111 34M-8 168l125-20 110 27 103-24 99 24 112-17 103 20M93 305l34-74-3-80 35-87M257 310l25-74-8-82 38-84M414 311l20-83-8-87 35-82M551 307l-12-79 29-78-11-89"
                      fill="none"
                      stroke="#d4d7c9"
                      strokeWidth="2"
                    />
                    <path
                      d="M104 237c47-2 68-36 110-34 35 2 41-42 77-46 39-4 55 31 89 27 35-4 42-64 91-66"
                      fill="none"
                      stroke="#d9552b"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="map-label map-label--hospital">Hospital</span>
                  <span className="map-label map-label--pharmacy">Pharmacy</span>
                  <span className="map-pin" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none">
                      <path
                        d="M10 18s6-5.3 6-10.2a6 6 0 1 0-12 0C4 12.7 10 18 10 18Z"
                        stroke="#fffaf0"
                        strokeWidth="1.5"
                      />
                      <circle cx="10" cy="7.5" r="2" fill="#fffaf0" />
                    </svg>
                  </span>
                </div>

                <div className="panel-details">
                  <ul className="contact-list" aria-label="Verified close ones">
                    <li className="contact-row">
                      <div>
                        <span className="contact-name">Maya</span>
                        <span className="contact-type">SMS recipient</span>
                      </div>
                      <span className="contact-verified">Verified by SMS</span>
                    </li>
                    <li className="contact-row">
                      <div>
                        <span className="contact-name">Dad</span>
                        <span className="contact-type">SMS recipient</span>
                      </div>
                      <span className="contact-verified">Verified by SMS</span>
                    </li>
                  </ul>

                  <HoldToSend />
                </div>
              </article>

              <p className="panel-caption">A preview of your safety circle.</p>
            </div>
          </div>
        </section>

        <div className="trust-band">
          <ul className="wrap trust-list">
            <li>No download required</li>
            <li>No app for your close ones</li>
            <li>You choose who sees you</li>
          </ul>
        </div>

        <section className="section" id="how-it-works" aria-labelledby="steps-title">
          <div className="wrap">
            <div className="section-heading">
              <h2 id="steps-title">The 30 seconds that matter.</h2>
              <p>
                Emergen is built for the moment after something goes wrong — when you need help, not another
                app to open.
              </p>
            </div>

            <div className="steps">
              <article className="step">
                <span className="step-number" aria-hidden="true">
                  01
                </span>
                <h3>Put your people in place.</h3>
                <p>
                  Verify your phone and add up to five close ones. Each number is confirmed by SMS, so you
                  know it’s real.
                </p>
              </article>
              <article className="step">
                <span className="step-number" aria-hidden="true">
                  02
                </span>
                <h3>Hold the button.</h3>
                <p>
                  Your name and current location go out in one message. No group chat, no explaining, no pin
                  dropping.
                </p>
              </article>
              <article className="step">
                <span className="step-number" aria-hidden="true">
                  03
                </span>
                <h3>They come to you.</h3>
                <p>Your circle gets a text with your location. They don’t need Emergen installed.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section safety-section" id="safety" aria-labelledby="safety-title">
          <div className="wrap safety-layout">
            <div className="section-heading">
              <h2 id="safety-title">What’s in your corner.</h2>
              <p>Four practical things, ready before you need them.</p>

              <figure className="map-figure">
                <svg viewBox="0 0 560 300" role="img" aria-labelledby="map-title map-desc">
                  <title id="map-title">Nearby help on a live map</title>
                  <desc id="map-desc">
                    An illustrative street map with a route, your location, a hospital, and a pharmacy.
                  </desc>
                  <rect width="560" height="300" fill="#e5e6d9" />
                  <path
                    d="M-14 55 100 34l80 20 99-26 65 34 85-10 143 23M-12 135l102-17 88 23 84-26 87 27 92-17 124 23M-18 226l118-21 91 25 83-29 92 28 94-17 110 24M72 317l29-75-7-81 34-88M213 318l23-72-9-81 35-85M356 318l22-85-7-83 34-81M496 319l-11-80 26-81-11-88"
                    fill="none"
                    stroke="#fbf8f1"
                    strokeWidth="13"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M-8 95 106 75l81 22 95-23 67 27 86-10 129 25M-4 180l101-16 87 23 84-25 88 25 93-16 111 20M131 311l27-74-6-81 35-83M286 315l21-76-8-81 34-84M431 312l-8-84 29-80-9-83"
                    fill="none"
                    stroke="#cdd2c5"
                    strokeWidth="2"
                  />
                  <path
                    d="M86 236c46-9 58-43 97-41 37 2 48-39 81-43 40-4 52 27 88 23 35-4 52-56 103-61"
                    fill="none"
                    stroke="#d9552b"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <circle cx="352" cy="155" r="17" fill="#d9552b" />
                  <circle cx="352" cy="155" r="6" fill="#fbf8f1" />
                  <rect x="53" y="46" width="72" height="25" fill="#fbf8f1" />
                  <text x="64" y="63" fill="#142a2f" fontFamily="Public Sans, sans-serif" fontSize="12" fontWeight="600">
                    Hospital
                  </text>
                  <rect x="424" y="222" width="78" height="25" fill="#fbf8f1" />
                  <text x="435" y="239" fill="#142a2f" fontFamily="Public Sans, sans-serif" fontSize="12" fontWeight="600">
                    Pharmacy
                  </text>
                </svg>
                <figcaption>Nearby places and routes, when you need a next step.</figcaption>
              </figure>
            </div>

            <div className="feature-list">
              <article className="feature">
                <h3>Your circle, verified.</h3>
                <p>Up to five close ones, each confirmed by SMS. No followers, no public profile.</p>
              </article>
              <article className="feature">
                <h3>The nearest help.</h3>
                <p>
                  Hospitals, clinics, and pharmacies on a live map, with walking, cycling, and driving
                  routes.
                </p>
              </article>
              <article className="feature">
                <h3>A calm voice.</h3>
                <p>An AI assistant you can talk to when you need a steady next step.</p>
              </article>
              <article className="feature">
                <h3>Works over SMS.</h3>
                <p>Your close ones get a text with your location. No app, no account, no friction.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section situations" aria-labelledby="situations-title">
          <div className="wrap">
            <div className="section-heading">
              <h2 id="situations-title">For the moments you don’t plan for.</h2>
            </div>

            <div className="situation-grid">
              <article className="situation">
                <h3>The walk home that feels longer than usual.</h3>
                <p>Send your location without breaking stride.</p>
              </article>
              <article className="situation">
                <h3>The trip where you don’t speak the language.</h3>
                <p>Find a hospital, a pharmacy, or a route in seconds.</p>
              </article>
              <article className="situation">
                <h3>The parent who lives alone.</h3>
                <p>Know they can reach you, even if they never open an app.</p>
              </article>
              <article className="situation">
                <h3>The shift that ends after dark.</h3>
                <p>Let someone know you got out safely.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section privacy-section" id="privacy" aria-labelledby="privacy-title">
          <div className="wrap privacy-layout">
            <div className="privacy-copy">
              <h2 id="privacy-title">Your location is yours.</h2>
              <p>
                Emergen only shares your location when you send an alert. Your circle is made of people you
                chose, verified by SMS. You can remove anyone at any time.
              </p>
            </div>

            <div className="promises">
              <article className="promise">
                <h3>Only on your signal.</h3>
                <p>No background tracking. No map of your life.</p>
              </article>
              <article className="promise">
                <h3>People, not followers.</h3>
                <p>Up to five verified close ones. No public profile.</p>
              </article>
              <article className="promise">
                <h3>Yours to undo.</h3>
                <p>Remove a contact whenever you want.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="cta-section" id="get-started" aria-labelledby="cta-title">
          <div className="wrap final-cta">
            <div className="final-cta-copy">
              <h2 id="cta-title">Make your circle before you need it.</h2>
              <p>Set up your phone, add your people, and keep them close.</p>
            </div>
            <div>
              <Link className="button" href="/sign-in">
                Set up Emergen
              </Link>
              <p className="micro">No app for your close ones.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-top">
            <div className="footer-brand">
              <a className="brand" href="#top" aria-label="Emergen home">
                <SignalMark className="brand-mark" />
                <span>Emergen</span>
              </a>
              <p>A calmer way to stay connected.</p>
              <p>{PROJECT_DISCLAIMER}</p>
            </div>

            <nav aria-label="Footer navigation">
              <ul className="footer-links">
                <li>
                  <a href="#how-it-works">How it works</a>
                </li>
                <li>
                  <a href="#safety">Safety</a>
                </li>
                <li>
                  <a href="#privacy">Privacy</a>
                </li>
                <li>
                  <Link href="/terms&condition">Terms</Link>
                </li>
                <li>
                  <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href="mailto:keshwor12@gmail.com">Contact</a>
                </li>
              </ul>
            </nav>
          </div>

          <div className="footer-bottom">
            <p className="footer-disclaimer">
              Emergen complements emergency services. It does not replace them. If you are in immediate
              danger, call your local emergency number.
            </p>
            <p className="copyright">© {year} Emergen</p>
          </div>
        </div>
      </footer>
    </>
  );
}
