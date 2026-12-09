import Link from 'next/link'

const sections = [
  { id: 'service', title: 'What Emergen is' },
  { id: 'responsibilities', title: 'Your responsibilities' },
  { id: 'emergency', title: 'Emergencies and medical care' },
  { id: 'connectivity', title: 'Data and connectivity' },
  { id: 'assistant', title: 'Voice assistant' },
  { id: 'privacy', title: 'Privacy' },
  { id: 'prohibited', title: 'Prohibited uses' },
  { id: 'liability', title: 'Liability' },
  { id: 'changes', title: 'Changes to these terms' },
  { id: 'contact', title: 'Contact' },
]

export default function TermsContent() {
  return (
    <div className="app-wrap">
      <header className="app-page-head">
        <div>
          <p className="app-eyebrow">Terms &amp; conditions</p>
          <h1 className="app-title">
            Terms, <em>in plain language.</em>
          </h1>
          <p className="app-lede">
            What Emergen does, where it stops, and how your details are handled.
          </p>
        </div>
        <p className="terms-date">Last updated February 21, 2026</p>
      </header>

      <div className="terms-layout">
        <nav className="terms-toc" aria-label="On this page">
          <p className="app-eyebrow">On this page</p>
          <ol>
            {sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="terms-body">
          <section className="terms-section" id="service" aria-labelledby="service-title">
            <h2 id="service-title">
              <span>01</span>What Emergen is
            </h2>
            <p>
              Emergen helps you keep a small circle of trusted people close and reach them when
              something feels wrong. The service includes:
            </p>
            <ul>
              <li>Alert texts with your name and location at the moment you send them.</li>
              <li>A circle of up to five verified close ones.</li>
              <li>A map of nearby hospitals, clinics, and pharmacies with directions.</li>
              <li>A voice assistant for general guidance.</li>
              <li>SMS verification for your account and your circle.</li>
            </ul>
            <p>
              Emergen is a companion tool. It does not replace emergency services, a doctor, or a
              trusted person nearby.
            </p>
          </section>

          <section
            className="terms-section"
            id="responsibilities"
            aria-labelledby="responsibilities-title"
          >
            <h2 id="responsibilities-title">
              <span>02</span>Your responsibilities
            </h2>
            <ul>
              <li>Keep your sign-in details private and your phone number current.</li>
              <li>Only add close ones who have agreed to receive your alerts.</li>
              <li>Send alerts when you need help, not as a test or a joke.</li>
              <li>Keep your phone charged and your location available where you can.</li>
            </ul>
          </section>

          <section className="terms-section" id="emergency" aria-labelledby="emergency-title">
            <h2 id="emergency-title">
              <span>03</span>Emergencies and medical care
            </h2>
            <div className="terms-callout">
              <strong>Emergen is not an emergency service.</strong> If you are in immediate danger,
              call your local emergency number first.
            </div>
            <p>
              Alert texts can be delayed or fail when there is no signal. Do not wait for an alert
              to be delivered before calling for help. The voice assistant gives general
              information only; it is not a doctor, lawyer, or dispatcher.
            </p>
          </section>

          <section
            className="terms-section"
            id="connectivity"
            aria-labelledby="connectivity-title"
          >
            <h2 id="connectivity-title">
              <span>04</span>Data and connectivity
            </h2>
            <p>
              Alerts depend on your device&apos;s location, mobile network, and SMS delivery.
              Accuracy and timing can vary. We are not liable for signal loss, latency, or a
              message that does not arrive.
            </p>
            <p>
              Location is collected when you send an alert or open the map. Emergen does not track
              your location in the background.
            </p>
          </section>

          <section className="terms-section" id="assistant" aria-labelledby="assistant-title">
            <h2 id="assistant-title">
              <span>05</span>Voice assistant
            </h2>
            <p>
              The voice assistant offers general guidance and a calm conversation. It is not
              professional medical, legal, or safety advice. Use your own judgement and contact a
              qualified person or emergency service when needed. Your microphone is active only
              while a call is in progress.
            </p>
          </section>

          <section className="terms-section" id="privacy" aria-labelledby="privacy-title">
            <h2 id="privacy-title">
              <span>06</span>Privacy
            </h2>
            <p>
              We store the details needed to run Emergen: your name, email, phone number, verified
              close ones, and the alerts you send. Location is collected when you send an alert or
              open the map, and shared with your close ones only as part of an alert.
            </p>
            <p>Questions about your data can go to the contact below.</p>
          </section>

          <section className="terms-section" id="prohibited" aria-labelledby="prohibited-title">
            <h2 id="prohibited-title">
              <span>07</span>Prohibited uses
            </h2>
            <p>
              Do not use Emergen to stalk, harass, threaten, or monitor someone without their
              consent. Do not use it for illegal activity or to send false alerts.
            </p>
          </section>

          <section className="terms-section" id="liability" aria-labelledby="liability-title">
            <h2 id="liability-title">
              <span>08</span>Liability
            </h2>
            <p>
              Emergen and its affiliates are not liable for indirect or consequential damages
              arising from your use of the service, to the extent the law allows.
            </p>
          </section>

          <section className="terms-section" id="changes" aria-labelledby="changes-title">
            <h2 id="changes-title">
              <span>09</span>Changes to these terms
            </h2>
            <p>
              We may update these terms. The date at the top of this page will change when we do.
              Continued use after an update means you accept the revised terms.
            </p>
          </section>

          <section className="terms-section" id="contact" aria-labelledby="contact-title">
            <h2 id="contact-title">
              <span>10</span>Contact
            </h2>
            <div className="terms-contact">
              <div>
                <p>Questions or concerns about these terms?</p>
                <a href="mailto:keshwor12@gmail.com">keshwor12@gmail.com</a>
              </div>
              <Link className="app-button" href="mailto:keshwor12@gmail.com">
                Email support
              </Link>
            </div>
          </section>
        </article>
      </div>
    </div>
  )
}
