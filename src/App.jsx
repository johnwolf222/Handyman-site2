import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import './App.css'

import heroImage from './assets/handyman-site-images/hero-home.png'
import electricalImage from './assets/handyman-site-images/electrical.png'
import detailFinishImage from './assets/handyman-site-images/detail-finish.png'
import repairWorkImage from './assets/handyman-site-images/repair-work.png'
import wallRepairImage from './assets/handyman-site-images/wall-repair.png'
import kitchenRemodelingImage from './assets/handyman-site-images/kitchen-remodeling.png'
import drywallImage from './assets/handyman-site-images/drywall.png'
import plumbingImage from './assets/handyman-site-images/plumbing.png'
import finishedKitchenImage from './assets/handyman-site-images/finished-kitchen.png'
import renovationImage from './assets/handyman-site-images/renovation.png'

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const SITE_ACCESS_CODE = import.meta.env.VITE_SITE_ACCESS_CODE || 'HANDYMAN2026'

const serviceCards = [
  {
    title: 'Home Repairs',
    text: 'Fixes, adjustments, replacements, and small projects handled with care.',
    image: repairWorkImage,
  },
  {
    title: 'Drywall & Walls',
    text: 'Patch work, wall repair, finishing, and clean surface prep.',
    image: drywallImage,
  },
  {
    title: 'Plumbing Help',
    text: 'Small plumbing repairs, fixture support, and common home issues.',
    image: plumbingImage,
  },
  {
    title: 'Electrical Work',
    text: 'Fixture support, outlets, lighting help, and simple install needs.',
    image: electricalImage,
  },
  {
    title: 'Kitchen Updates',
    text: 'Small upgrades, finishing details, and improvement projects.',
    image: kitchenRemodelingImage,
  },
  {
    title: 'Punch Lists',
    text: 'The final details that make a home, rental, or property feel finished.',
    image: finishedKitchenImage,
  },
]

const proofItems = [
  'Licensed-style presentation',
  'Fast project review',
  'Clean work standards',
]

function App() {
  const bookingFormRef = useRef(null)
  const [submitStatus, setSubmitStatus] = useState('idle')
  const [accessCode, setAccessCode] = useState('')
  const [accessError, setAccessError] = useState('')
  const [isUnlocked, setIsUnlocked] = useState(() => {
    return window.localStorage.getItem('handyman_site_access') === 'granted'
  })

  const handleAccessSubmit = (event) => {
    event.preventDefault()

    if (accessCode.trim() === SITE_ACCESS_CODE) {
      window.localStorage.setItem('handyman_site_access', 'granted')
      setIsUnlocked(true)
      setAccessError('')
      return
    }

    setAccessError('That access code did not work. Please check your invite and try again.')
  }

  const handleBookingSubmit = async (event) => {
    event.preventDefault()

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      console.error('Missing EmailJS environment values.')
      setSubmitStatus('error')
      return
    }

    try {
      setSubmitStatus('sending')

      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        bookingFormRef.current,
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        },
      )

      bookingFormRef.current.reset()
      setSubmitStatus('success')
    } catch (error) {
      console.error('EmailJS booking request failed:', error)
      setSubmitStatus('error')
    }
  }

  if (!isUnlocked) {
    return (
      <main className="access-screen">
        <section className="access-panel">
          <div className="mini-logo">
            <span>R</span>
            <strong>REDLINE</strong>
          </div>

          <p className="kicker">Private website preview</p>
          <h1>Enter your access code.</h1>
          <p>
            This design preview is locked for private viewing. Use the code from your invite
            to open the site.
          </p>

          <form className="access-form" onSubmit={handleAccessSubmit}>
            <label>
              Access code
              <input
                type="password"
                value={accessCode}
                onChange={(event) => setAccessCode(event.target.value)}
                placeholder="Enter code"
                autoComplete="off"
                required
              />
            </label>

            <button type="submit">Unlock Preview</button>

            {accessError && (
              <p className="access-error" role="alert">
                {accessError}
              </p>
            )}
          </form>
        </section>
      </main>
    )
  }

  return (
    <main className="page-shell">
      <header className="site-hero" id="home">
        <nav className="top-nav">
          <a className="logo-lockup" href="#home" aria-label="Redline Home Services home">
            <span className="logo-icon">R</span>
            <span>
              <strong>Redline</strong>
              <small>Home Services</small>
            </span>
          </a>

          <div className="nav-menu" aria-label="Main navigation">
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#work">Work</a>
            <a href="#booking">Book</a>
          </div>

          <a className="quote-nav" href="#booking">
            Get a Quote
          </a>
        </nav>

        <section className="hero-grid">
          <div className="hero-copy-block">
            <p className="kicker">Home repair with edge</p>
            <h1>
              Fixed right.
              <span>Finished clean.</span>
            </h1>
            <p className="hero-lead">
              Repairs, installs, punch lists, and property maintenance with bold communication,
              sharp details, and a clean professional finish.
            </p>

            <div className="hero-actions">
              <a className="btn btn-red" href="#booking">
                Book a Service
              </a>
              <a className="btn btn-dark" href="tel:+14040000000">
                Call Today
              </a>
            </div>

            <div className="proof-strip" aria-label="Service highlights">
              {proofItems.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>

          <div className="hero-visual" aria-label="Home service project image">
            <img src={heroImage} alt="Handyman working on a home repair project" />
            <div className="hero-red-blade" aria-hidden="true"></div>
            <div className="hero-badge">
              <strong>24hr</strong>
              <span>request review</span>
            </div>
          </div>
        </section>
      </header>

      <section className="services-zone" id="services">
        <div className="section-heading slim-heading">
          <p className="kicker">What we handle</p>
          <h2>Services built around real home problems.</h2>
          <p>
            Smaller headers. Tighter cards. More direct information. The layout moves like a
            custom contractor brand instead of a basic template.
          </p>
        </div>

        <div className="service-board">
          {serviceCards.map((service, index) => (
            <article className="service-tile" key={service.title}>
              <div className="tile-image">
                <img src={service.image} alt={service.title} />
              </div>
              <span className="tile-number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href="#booking">Request this</a>
            </article>
          ))}
        </div>
      </section>

      <section className="angle-story" id="process">
        <div className="angle-cut top" aria-hidden="true"></div>

        <div className="story-grid">
          <div className="story-image-card">
            <img src={detailFinishImage} alt="Detailed finishing work" />
            <div className="floating-checklist">
              <strong>Job Standard</strong>
              <span>Clear scope</span>
              <span>Clean work</span>
              <span>Finished right</span>
            </div>
          </div>

          <div className="story-copy">
            <p className="kicker">The Redline method</p>
            <h2>Information is placed where it helps the customer act.</h2>
            <p>
              Instead of long blocks of text, this design uses angled sections, compact proof cards,
              and direct action points so the visitor understands what to do next.
            </p>

            <div className="process-stack">
              <article>
                <span>01</span>
                <div>
                  <h3>Describe the project</h3>
                  <p>Send the issue, room, photos, and urgency.</p>
                </div>
              </article>

              <article>
                <span>02</span>
                <div>
                  <h3>Confirm the scope</h3>
                  <p>Get clear follow-up before the work begins.</p>
                </div>
              </article>

              <article>
                <span>03</span>
                <div>
                  <h3>Finish with confidence</h3>
                  <p>Repairs and installs are handled with clean detail.</p>
                </div>
              </article>
            </div>
          </div>
        </div>

        <div className="angle-cut bottom" aria-hidden="true"></div>
      </section>

      <section className="work-zone" id="work">
        <div className="work-layout">
          <div className="work-copy">
            <p className="kicker">Project-ready layout</p>
            <h2>Creative structure without confusing the visitor.</h2>
            <p>
              The design uses diagonal movement, image weight, red accents, and small focused cards
              to make the page feel custom while keeping the service message simple.
            </p>
          </div>

          <div className="work-gallery">
            <article className="wide-photo">
              <img src={wallRepairImage} alt="Wall repair project" />
              <span>Wall Repair</span>
            </article>
            <article>
              <img src={renovationImage || repairWorkImage} alt="Home improvement project" />
              <span>Property Updates</span>
            </article>
            <article>
              <img src={plumbingImage} alt="Plumbing repair project" />
              <span>Plumbing Help</span>
            </article>
            <article>
              <img src={electricalImage} alt="Electrical repair project" />
              <span>Quick Repairs</span>
            </article>
          </div>
        </div>
      </section>

      <section className="booking-zone" id="booking">
        <div className="booking-panel">
          <div className="booking-copy">
            <p className="kicker">Start the job</p>
            <h2>Send the details. Get the next step.</h2>
            <p>
              Use this form for repair requests, installs, punch lists, maintenance needs,
              and general project questions.
            </p>

            <div className="contact-card">
              <span>Call</span>
              <a href="tel:+14040000000">(404) 000-0000</a>
              <span>Email</span>
              <a href="mailto:hello@example.com">hello@example.com</a>
            </div>
          </div>

          <form ref={bookingFormRef} className="booking-form" onSubmit={handleBookingSubmit}>
            <div className="form-row">
              <label>
                First name
                <input type="text" name="first_name" placeholder="First name" required />
              </label>

              <label>
                Last name
                <input type="text" name="last_name" placeholder="Last name" required />
              </label>
            </div>

            <div className="form-row">
              <label>
                Email
                <input type="email" name="email" placeholder="Email address" required />
              </label>

              <label>
                Phone
                <input type="tel" name="phone" placeholder="Phone number" required />
              </label>
            </div>

            <label>
              Service needed
              <select name="service" required defaultValue="">
                <option value="" disabled>
                  Select a service
                </option>
                <option>Home Repairs</option>
                <option>Drywall & Walls</option>
                <option>Plumbing Help</option>
                <option>Electrical Work</option>
                <option>Kitchen Updates</option>
                <option>Punch Lists</option>
                <option>Other</option>
              </select>
            </label>

            <label>
              Project details
              <textarea
                name="message"
                rows="5"
                placeholder="Tell us what needs to be fixed, installed, repaired, or reviewed."
                required
              ></textarea>
            </label>

            <button type="submit" disabled={submitStatus === 'sending'}>
              {submitStatus === 'sending' ? 'Sending Request...' : 'Send Booking Request'}
            </button>

            {submitStatus === 'success' && (
              <p className="form-status success">
                Your request was sent successfully. We will follow up soon.
              </p>
            )}

            {submitStatus === 'error' && (
              <p className="form-status error">
                Something went wrong. Please call or try again.
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <div className="footer-grid">
          <div>
            <a className="logo-lockup footer-logo" href="#home">
              <span className="logo-icon">R</span>
              <span>
                <strong>Redline</strong>
                <small>Home Services</small>
              </span>
            </a>
            <p>
              A bold one-page service site designed for home repair, handyman,
              and property maintenance businesses.
            </p>
          </div>

          <div>
            <h3>Quick Links</h3>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#work">Work</a>
            <a href="#booking">Booking</a>
          </div>

          <div>
            <h3>Contact</h3>
            <a href="tel:+14040000000">(404) 000-0000</a>
            <a href="mailto:hello@example.com">hello@example.com</a>
            <span>Atlanta area service preview</span>
          </div>
        </div>
      </footer>
    </main>
  )
}

export default App
